from metric_extractor import MetricExtractor


def main():

    extractor = MetricExtractor()

    test_queries = [
        "What was my screen time today?",
        "How many steps did I take yesterday?",
        "Track my water intake",
        "I want to monitor my caffeine consumption",
        "Set a target of 3 hours for screen time",
        "Give me my spending summary this month",
        "Create a reminder to call Mom tomorrow"
    ]

    print("\n" + "=" * 70)
    print("METRIC EXTRACTION TEST")
    print("=" * 70)

    for query in test_queries:

        result = extractor.extract_metric(query)

        print(f"\nQUERY: {query}")
        print(f"RESULT: {result}")

    print("\n" + "=" * 70)
    print("TEST COMPLETE")
    print("=" * 70)


if __name__ == "__main__":
    main()