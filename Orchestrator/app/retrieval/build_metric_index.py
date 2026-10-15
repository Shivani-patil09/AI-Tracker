import json
from pathlib import Path

import faiss
import numpy as np

from embedding_service import EmbeddingService


BASE_DIR = Path(__file__).resolve().parent
REGISTRY_PATH = BASE_DIR / "metric_registry.json"
INDEX_PATH = BASE_DIR / "metric.index"
MAPPING_PATH = BASE_DIR / "metric_mapping.json"


def build_metric_index():
    if not REGISTRY_PATH.exists():
        raise FileNotFoundError(
            f"Metric registry not found: {REGISTRY_PATH}"
        )

    with REGISTRY_PATH.open("r", encoding="utf-8") as file:
        registry = json.load(file)

    metrics = registry.get("metrics", [])

    if not metrics:
        raise ValueError(
            "Metric registry is empty. Add metrics before building the index."
        )

    embedding_service = EmbeddingService()

    embeddings = []
    mapping = []

    for metric in metrics:
        name = metric["name"]
        description = metric.get("description", "")

        # Embed the metric's meaning, not its schema field definitions.
        text = f"Metric: {name}. Description: {description}"

        embedding = embedding_service.embed(text)
        embeddings.append(embedding)

        mapping.append({
            "metric_id": metric["metric_id"],
            "name": name
        })

    embeddings = np.asarray(embeddings, dtype=np.float32)

    dimension = embeddings.shape[1]

    # Embeddings are normalized, so inner product gives cosine similarity.
    index = faiss.IndexFlatIP(dimension)
    index.add(embeddings)

    faiss.write_index(index, str(INDEX_PATH))

    with MAPPING_PATH.open("w", encoding="utf-8") as file:
        json.dump(mapping, file, indent=4, ensure_ascii=False)

    print(f"Indexed {len(metrics)} metrics.")
    print(f"Index saved to: {INDEX_PATH}")
    print(f"Mapping saved to: {MAPPING_PATH}")


if __name__ == "__main__":
    build_metric_index()
