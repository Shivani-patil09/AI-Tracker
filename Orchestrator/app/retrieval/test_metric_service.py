
from app.retrieval.metric_service import MetricService


service = MetricService(threshold=0.50)

queries = [
    "How long was I on my phone?",
    "How many steps did I take yesterday?",
    "How much water did I drink?",
    "What was my caffeine consumption?",
    "What was my mood today?",
    "How much did I spend on groceries this month?",
    "How much did I exercise this week?",
    "Did I overspend today?"
]

for query in queries:
    print("\n" + "=" * 60)
    print("Query:", query)

    result = service.process_query(query)

    print("Matched:", result["matched"])
    print("Metric:", result["metric"])
    print("Source:", result["source"])
    print("LLM called:", result["llm_called"])
    print("Similarity:", round(result["similarity"], 4))
    print("Schema:", result["schema"])
