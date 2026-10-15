from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from app.routes.calendar import router as calendar_router
from app.routes.life_data import router as life_data_router
from app.database import connect_to_mongo

from app.retrieval.svm_task_classifier import SVMTaskClassifier
from app.retrieval.metric_service import MetricService
from app.llm.llm_client import LLMClient


app = FastAPI(title="AI Life Companion Orchestrator")


@app.on_event("startup")
def startup():
    connect_to_mongo()


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Tighten this later
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(calendar_router)
app.include_router(life_data_router)


# Initialize services
svm_classifier = SVMTaskClassifier()
metric_service = MetricService(threshold=0.50)
llm_client = LLMClient()


class ChatRequest(BaseModel):
    message: str


@app.get("/")
def root():
    return {"message": "Orchestrator running"}


@app.post("/chat")
async def chat(request: ChatRequest):
    query = request.message.strip()

    if not query:
        return {"reply": "Please enter a message.", "intent": None, "metric": None}

    print("\n==============================")
    print("USER MESSAGE:", query)
    print("==============================\n")

    # 1. Identify the task
    task_result = svm_classifier.identify_task(query)
    task_id = task_result["task_id"]

    print("TASK:", task_id)
    print("TASK DECISION SCORE:", task_result["score"])
    print("TASK SCORE GAP:", task_result["score_gap"])
    print("TOP TASK CANDIDATES:", task_result["ranked_tasks"][:3])

    # 2. Retrieve the metric from the registry first.
    #    The metric-extraction LLM is used only if retrieval falls
    #    below the configured threshold.
    metric_result = metric_service.process_query(query)

    metric = metric_result.get("metric")

    print("METRIC:", metric)
    print("METRIC ID:", metric_result.get("metric_id"))
    print("METRIC SOURCE:", metric_result.get("source"))
    print("METRIC SIMILARITY:", metric_result.get("similarity"))
    print("METRIC LLM CALLED:", metric_result.get("llm_called"))
    print("METRIC SCHEMA:", metric_result.get("schema"))

    # 3. Format the response.
    #    This currently makes a separate LLM call.
    formatting_prompt = f"""
You are the response formatter for an AI Life Companion.

User query:
{query}

Identified task:
{task_id}

Extracted metric:
{metric}

Instructions:
- Respond concisely and naturally.
- Understand whether the user wants to retrieve information,
  create something, update something, or delete something.
- Do not claim an action has been performed.
- Do not invent measurements, spending totals, or other user data.
- If the user asks for existing information, explain what information
  they want to retrieve rather than suggesting that they create a tracker.
- If the identified task appears inconsistent with the user's query,
  do not blindly follow the task label. Respond to the user's actual
  question without claiming an action will be performed.
- For now, no action is actually executed.

Return only the response text.
"""

    final_response = llm_client.generate(formatting_prompt)

    print("FINAL RESPONSE:", final_response)

    return {
        "reply": final_response,
        "intent": task_id,
        "metric": metric,
        "retrieval": {
            "task_similarity": task_result["similarity"],
            "score_gap": task_result.get("score_gap"),
            "metric_similarity": metric_result.get("similarity"),
            "metric_source": metric_result.get("source"),
            "metric_llm_called": metric_result.get("llm_called"),
        },
    }


@app.get("/health")
def health():
    return {"status": "healthy"}