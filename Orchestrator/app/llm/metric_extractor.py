import json
import re
from pathlib import Path

from app.llm.llm_client import LLMClient


class MetricExtractor:

    def __init__(self):
        self.llm = LLMClient()
        self.registry_path = (
            Path(__file__).resolve().parent.parent
            / "retrieval"
            / "metric_registry.json"
        )

        # Create the registry file if it doesn't exist.
        self.registry_path.parent.mkdir(parents=True, exist_ok=True)

        if not self.registry_path.exists():
            self.registry_path.write_text(
                json.dumps({"metrics": []}, indent=4),
                encoding="utf-8"
            )

    def extract_metric(self, query: str) -> dict:
        prompt = f"""
Analyze the user's query and identify the metric they want
to track, retrieve, update, or analyze.

Return ONLY valid JSON in this format:

{{
    "metric": "canonical metric name or null",
    "description": "what the metric represents or null",
    "schema": {{
        "field_name": {{
            "type": "string, number, boolean, datetime, or array",
            "description": "purpose of this field",
            "required": true
        }}
    }}
}}

Rules:
1. Extract the metric, not the requested action.
2. Normalize the metric name.
3. Generate a schema specific to the metric.
4. Include the measured value, units when applicable,
   and relevant timestamps or time intervals.
5. Include only relevant fields.
6. Do not invent measurements or user-specific values.
7. Do not classify the metric into a separate metric type.
8. If no metric can be identified, return:
   {{
       "metric": null,
       "description": null,
       "schema": {{}}
   }}
9. Return valid JSON only. Do not use Markdown.

User query:
{query}
"""

        response = self.llm.generate(prompt)

        if not response:
            raise ValueError("LLM returned an empty response.")

        response = response.strip()

        if response.startswith("```"):
            lines = response.splitlines()
            response = "\n".join(
                line for line in lines
                if not line.strip().startswith("```")
            )

        try:
            result = json.loads(response)
        except json.JSONDecodeError as exc:
            raise ValueError(
                f"LLM returned invalid JSON: {response}"
            ) from exc

        if not isinstance(result, dict):
            raise ValueError("LLM response must be a JSON object.")

        metric = result.get("metric")
        description = result.get("description")
        schema = result.get("schema")

        if metric is None:
            return {
                "metric": None,
                "description": None,
                "schema": {}
            }

        if not isinstance(metric, str) or not metric.strip():
            raise ValueError("Metric name is invalid.")

        if not isinstance(description, str) or not description.strip():
            raise ValueError("Metric description is missing or invalid.")

        if not isinstance(schema, dict) or not schema:
            raise ValueError("Metric schema is missing or invalid.")

        # Save the metric and schema to the registry.
        self._save_to_registry(result)

        return result

    def _save_to_registry(self, result: dict) -> None:
        with self.registry_path.open("r", encoding="utf-8") as file:
            registry = json.load(file)

        if not isinstance(registry, dict):
            raise ValueError("Registry must be a JSON object.")

        if not isinstance(registry.get("metrics"), list):
            raise ValueError("Registry must contain a metrics list.")

        metric_name = result["metric"].strip()

        # Prevent duplicate entries by canonical metric name.
        for existing in registry["metrics"]:
            if (
                isinstance(existing, dict)
                and existing.get("name", "").strip().casefold()
                == metric_name.casefold()
            ):
                print(f"Metric already exists: {metric_name}")
                return

        metric_id = re.sub(
            r"[^a-z0-9]+",
            "_",
            metric_name.casefold()
        ).strip("_")

        registry["metrics"].append({
            "metric_id": metric_id,
            "name": metric_name,
            "description": result["description"],
            "schema": result["schema"]
        })

        with self.registry_path.open("w", encoding="utf-8") as file:
            json.dump(registry, file, indent=4, ensure_ascii=False)

        print(f"Saved metric to registry: {metric_name}")