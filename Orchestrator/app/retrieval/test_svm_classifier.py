from app.retrieval.svm_task_classifier import SVMTaskClassifier


def main():
    classifier = SVMTaskClassifier()

    test_queries = [
        "Schedule a meeting with Rahul tomorrow at 3 PM",
        "Add a dentist appointment on Friday",

        # UPDATE_EVENT
        "Move my meeting to Friday",
        "Reschedule my doctor's appointment to 5 PM",

        # DELETE_EVENT
        "Cancel my meeting tomorrow",
        "Remove my dentist appointment",

        # CREATE_REMINDER
        "Remind me to call Mom at 7 PM",
        "Set a reminder for my assignment tomorrow",

        # UPDATE_REMINDER
        "Change my reminder to 8 PM",
        "Move my medicine reminder to tomorrow morning",

        # DELETE_REMINDER
        "Delete my reminder to call Mom",
        "Cancel the reminder for my assignment",

        # CREATE_TRACKER
        "Start tracking my caffeine intake",
        "I want to monitor how much water I drink",

        # STOP_TRACKER
        "Stop tracking my caffeine intake",
        "Don't monitor my water consumption anymore",

        # CREATE_TARGET
        "Keep my screen time below 3 hours every day",
        "I want to walk at least 10000 steps daily",

        # UPDATE_TARGET
        "Change my screen time target to 2 hours",
        "Update my daily step goal to 12000 steps",

        # DELETE_TARGET
        "Delete my screen time target",
        "Remove my step goal",

        # GET_METRIC_VALUE
        "What was my screen time today?",
        "How many steps did I take yesterday?",

        # GET_METRIC_SUMMARY
        "Give me a summary of my screen time this week",
        "What is my average step count this month?"
    ]

    for query in test_queries:
        result = classifier.identify_task(query)

        print("\n" + "=" * 60)
        print("QUERY:", query)
        print("PREDICTED TASK:", result["task_id"])
        print("DECISION SCORE:", round(result["score"], 4))
        print("SCORE GAP:", round(result["score_gap"], 4))
        print("TOP 3 CANDIDATES:")

        for candidate in result["ranked_tasks"][:3]:
            print(
                f"  {candidate['task_id']}: "
                f"{candidate['score']:.4f}"
            )


if __name__ == "__main__":
    main()