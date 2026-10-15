import json
from pathlib import Path

import joblib
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics import accuracy_score, classification_report
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.svm import LinearSVC


BASE_DIR = Path(__file__).resolve().parent
REGISTRY_DIR = BASE_DIR / "capability_registry"
MODEL_PATH = BASE_DIR / "svm_task_classifier.joblib"


def load_training_data():
    texts = []
    labels = []

    for file_path in sorted(REGISTRY_DIR.glob("*.json")):
        with file_path.open("r", encoding="utf-8") as file:
            data = json.load(file)

        task_id = data.get("task")
        examples = data.get("examples", [])

        if not task_id:
            print(f"Skipping {file_path.name}: missing task")
            continue

        if not isinstance(examples, list):
            print(f"Skipping {file_path.name}: examples is not a list")
            continue

        for example in examples:
            if isinstance(example, str) and example.strip():
                texts.append(example.strip())
                labels.append(task_id)

    if not texts:
        raise ValueError(
            f"No training examples found in {REGISTRY_DIR}"
        )

    if len(set(labels)) < 2:
        raise ValueError("At least two task classes are required.")

    return texts, labels


def build_model():
    return Pipeline([
        (
            "tfidf",
            TfidfVectorizer(
                lowercase=True,
                strip_accents="unicode",
                ngram_range=(1, 2),
                sublinear_tf=True,
                min_df=1,
            ),
        ),
        (
            "classifier",
            LinearSVC(C=1.0, class_weight="balanced"),
        ),
    ])


def main():
    texts, labels = load_training_data()

    print(f"Training examples: {len(texts)}")
    print(f"Task classes: {len(set(labels))}")

    # Evaluate before training the final model on all examples.
    X_train, X_test, y_train, y_test = train_test_split(
        texts,
        labels,
        test_size=0.20,
        random_state=42,
        stratify=labels,
    )

    evaluation_model = build_model()
    evaluation_model.fit(X_train, y_train)

    predictions = evaluation_model.predict(X_test)

    print("\n========== EVALUATION ==========")
    print(f"Accuracy: {accuracy_score(y_test, predictions):.4f}")
    print(
        classification_report(
            y_test,
            predictions,
            zero_division=0,
        )
    )

    # Train the deployed model using all available examples.
    final_model = build_model()
    final_model.fit(texts, labels)

    joblib.dump(final_model, MODEL_PATH)

    print(f"\nSaved model to: {MODEL_PATH}")
    print("Training complete.")


if __name__ == "__main__":
    main()
