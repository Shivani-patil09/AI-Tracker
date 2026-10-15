from pathlib import Path

import joblib


BASE_DIR = Path(__file__).resolve().parent
MODEL_PATH = BASE_DIR / "svm_task_classifier.joblib"


class SVMTaskClassifier:
    def __init__(self):
        if not MODEL_PATH.exists():
            raise FileNotFoundError(
                f"SVM model not found at {MODEL_PATH}. "
                "Run train_svm_classifier.py first."
            )

        self.model = joblib.load(MODEL_PATH)
        self.classes = self.model.named_steps["classifier"].classes_

    def identify_task(self, query: str) -> dict:
        if not query or not query.strip():
            raise ValueError("Query cannot be empty.")

        query = query.strip()

        task_id = self.model.predict([query])[0]

        # LinearSVC decision scores are margins, not probabilities.
        scores = self.model.decision_function([query])[0]

        # Binary classification returns a single decision score.
        # Your current setup has 13 classes, but handle both cases.
        if len(self.classes) == 2 and scores.ndim == 0:
            scores = [-float(scores), float(scores)]

        ranked_indices = sorted(
            range(len(self.classes)),
            key=lambda i: float(scores[i]),
            reverse=True,
        )

        best_index = ranked_indices[0]
        best_score = float(scores[best_index])

        second_score = (
            float(scores[ranked_indices[1]])
            if len(ranked_indices) > 1
            else best_score
        )

        return {
            "task_id": str(task_id),
            "score": best_score,
            "score_gap": best_score - second_score,
            "ranked_tasks": [
                {
                    "task_id": str(self.classes[i]),
                    "score": float(scores[i]),
                }
                for i in ranked_indices
            ],
        }