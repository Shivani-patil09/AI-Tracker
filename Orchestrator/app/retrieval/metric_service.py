
import json
import subprocess
import sys
from pathlib import Path

from app.llm.metric_extractor import MetricExtractor
from app.retrieval.metric_retrieval import MetricRetriever


BASE_DIR = Path(__file__).resolve().parent
REGISTRY_PATH = BASE_DIR / "metric_registry" / "metric_registry.json"
INDEX_BUILDER_PATH = BASE_DIR / "build_metric_index.py"


class MetricService:
    def __init__(self, threshold: float = 0.50):
        self.threshold = threshold
        self.extractor = MetricExtractor()
        self.retriever = MetricRetriever(threshold=threshold)

    def _load_registry(self) -> dict:
        with REGISTRY_PATH.open("r", encoding="utf-8") as file:
            return json.load(file)

    def _get_metric_ids(self) -> set:
        registry = self._load_registry()
        return {
            metric["metric_id"]
            for metric in registry.get("metrics", [])
            if isinstance(metric, dict) and metric.get("metric_id")
        }

    def _find_registry_metric(self, name: str) -> dict | None:
        registry = self._load_registry()

        for metric in registry.get("metrics", []):
            if (
                isinstance(metric, dict)
                and metric.get("name", "").strip().casefold()
                == name.strip().casefold()
            ):
                return metric

        return None

    def _rebuild_index(self) -> None:
        if not INDEX_BUILDER_PATH.exists():
            raise FileNotFoundError(
                f"Index builder not found: {INDEX_BUILDER_PATH}"
            )

        # Run the existing index-building script from the project root.
        project_root = BASE_DIR.parent.parent

        subprocess.run(
            [sys.executable, str(INDEX_BUILDER_PATH)],
            cwd=str(project_root),
            check=True,
        )

        # Reload the index, mapping, and registry after rebuilding.
        self.retriever = MetricRetriever(threshold=self.threshold)

    def process_query(self, query: str) -> dict:
        if not query or not query.strip():
            raise ValueError("Query cannot be empty.")

        # 1. Search existing metrics first.
        retrieved = self.retriever.retrieve_metric(query)

        if retrieved["matched"]:
            return {
                "matched": True,
                "metric_id": retrieved.get("metric_id"),
                "metric": retrieved["metric"],
                "description": retrieved.get("description"),
                "similarity": retrieved["similarity"],
                "schema": retrieved["schema"],
                "source": "registry",
                "llm_called": False,
            }

        # 2. Retrieval was not confident. Call the LLM once.
        previous_ids = self._get_metric_ids()
        extracted = self.extractor.extract_metric(query)

        # 3. The LLM could not identify a metric.
        if not extracted.get("metric"):
            return {
                "matched": False,
                "metric_id": None,
                "metric": None,
                "description": None,
                "similarity": retrieved["similarity"],
                "schema": {},
                "source": "llm_fallback",
                "llm_called": True,
            }

        # 4. Check whether the extractor added a new registry entry.
        current_ids = self._get_metric_ids()
        new_ids = current_ids - previous_ids

        if new_ids:
            self._rebuild_index()

        # Prefer the canonical entry saved in the registry, if present.
        registry_metric = self._find_registry_metric(
            extracted["metric"]
        )

        metric = registry_metric or extracted

        return {
            "matched": True,
            "metric_id": metric.get("metric_id"),
            "metric": metric["name"] if registry_metric else extracted["metric"],
            "description": metric.get("description"),
            "similarity": retrieved["similarity"],
            "schema": metric.get("schema", {}),
            "source": "llm_fallback",
            "llm_called": True,
        }
