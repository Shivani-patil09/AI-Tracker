import json
from pathlib import Path

import faiss
import numpy as np

from app.retrieval.embedding_service import EmbeddingService


BASE_DIR = Path(__file__).resolve().parent

INDEX_PATH = BASE_DIR / "metric.index"
MAPPING_PATH = BASE_DIR / "metric_mapping.json"
REGISTRY_PATH = BASE_DIR / "metric_registry.json"


class MetricRetriever:
    def __init__(self, threshold: float = 0.00):
        self.threshold = threshold

        # Reuse the existing embedding model
        self.embedding_service = EmbeddingService()

        # Load the FAISS index
        self.index = faiss.read_index(str(INDEX_PATH))

        # Load the mapping between FAISS positions and metric IDs
        with open(MAPPING_PATH, "r", encoding="utf-8") as f:
            self.mapping = json.load(f)

        # Load complete metric definitions, including schemas
        with open(REGISTRY_PATH, "r", encoding="utf-8") as f:
            registry_data = json.load(f)

        self.metrics = registry_data.get("metrics", [])

        # Fast lookup by canonical metric ID
        self.metrics_by_id = {
            metric["metric_id"]: metric
            for metric in self.metrics
        }

    def retrieve_metric(self, query: str) -> dict:
        """
        Find the closest existing metric for a user query.

        Returns the metric and its schema if similarity meets
        the threshold. Otherwise, reports no confident match.
        """

        if not query or not query.strip():
            return {
                "matched": False,
                "metric": None,
                "similarity": 0.0,
                "schema": None,
            }

        if self.index.ntotal == 0:
            return {
                "matched": False,
                "metric": None,
                "similarity": 0.0,
                "schema": None,
            }

        # Embed the user's query
        query_embedding = self.embedding_service.embed(query)

        # FAISS expects a 2D float32 array
        query_embedding = np.asarray(
            [query_embedding],
            dtype=np.float32,
        )

        # Retrieve the closest metric
        scores, indices = self.index.search(query_embedding, 1)

        similarity = float(scores[0][0])
        result_index = int(indices[0][0])

        # No result or similarity below threshold
        if result_index < 0 or similarity < self.threshold:
            return {
                "matched": False,
                "metric": None,
                "similarity": similarity,
                "schema": None,
            }

        # Resolve the FAISS position to its metric ID
        mapping_entry = self.mapping[result_index]
        metric_id = mapping_entry["metric_id"]

        # Fetch the full definition from the registry
        metric = self.metrics_by_id.get(metric_id)

        if metric is None:
            return {
                "matched": False,
                "metric": None,
                "similarity": similarity,
                "schema": None,
                "error": f"Metric ID '{metric_id}' not found in registry",
            }

        return {
            "matched": True,
            "metric_id": metric["metric_id"],
            "metric": metric["name"],
            "description": metric.get("description"),
            "similarity": similarity,
            "schema": metric.get("schema", {}),
        }