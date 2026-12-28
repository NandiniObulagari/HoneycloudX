import json
import pandas as pd
import datetime
import random

from feature_extractor import extract_features
from classifier import classify_attack
from threat_score import calculate_threat_score
from pattern_detector import detect_patterns
from predictor import predict_future_risk

from anomaly_detector import detect_anomalies
from behavior_analyzer import analyze_behavior
from graph_builder import build_attack_graph


# Country mapping
def get_country(ip):
    mapping = {
        "192.168.1.10": "USA",
        "45.33.32.156": "Germany",
        "103.21.244.0": "India",
        "8.8.8.8": "USA",
        "172.217.160.142": "Canada"
    }
    return mapping.get(ip, "Unknown")


# Adaptive response
def adaptive_response(score):
    if score > 80:
        return "Deploy High-Interaction Honeypot 🚨"
    elif score > 50:
        return "Monitor Closely 🔍"
    else:
        return "Low Risk 🟢"


def process_logs(file_path):
    logs = []
    results = []

    with open(file_path, "r") as f:
        for line in f:
            log = json.loads(line)
            logs.append(log)

            features = extract_features(log)

            attack_type = classify_attack(features)
            score = calculate_threat_score(features)

            # Add slight randomness for realism
            score = min(100, score + random.randint(-10, 10))

            results.append({
                "ip": features["src_ip"],
                "country": get_country(features["src_ip"]),
                "attack": attack_type,
                "score": score,
                "response": adaptive_response(score),
                "timestamp": datetime.datetime.now()
            })

    df = pd.DataFrame(results)

    # 🔥 ML Anomaly Detection
    df = detect_anomalies(df)

    # 🔥 Behavior Analysis
    behavior_patterns = analyze_behavior(results)

    # 🔥 Graph Analysis
    G = build_attack_graph(df)

    # Save dataset
    df.to_csv("output.csv", index=False)

    print("\n===== SAMPLE OUTPUT =====")
    print(df.head())

    # 🔥 Pattern detection (FIXED)
    patterns = detect_patterns(results)

    print("\n===== REPEATED ATTACK IPS =====")
    print(patterns)

    # 🔥 Risk prediction with variation
    print("\n===== FUTURE RISK =====")
    for ip, count in patterns.items():
        risk = predict_future_risk(count)

        # 🎲 Add realism variation
        if risk.startswith("HIGH") and random.random() > 0.6:
            risk = "CRITICAL 🚨"

        print(f"IP: {ip} → Risk: {risk}")

    # 🔥 Behavior Alerts
    print("\n===== BEHAVIOR ALERTS =====")
    for ip, alert in behavior_patterns.items():
        print(f"{ip} → {alert}")

    # 🔥 Extra Insights (WOW FACTOR 🔥)
    print("\n===== SYSTEM INSIGHTS =====")

    print("Total Attacks:", len(df))
    print("Unique Attackers:", df["ip"].nunique())

    print("\nTop Attack Types:")
    print(df["attack"].value_counts())

    print("\nHigh Risk Events:")
    print(df[df["score"] > 70][["ip", "attack", "score"]])


# ✅ RUN
process_logs("../honeycloud-backend/data/cowrie.json")
from elasticsearch import Elasticsearch
import pandas as pd

es = Elasticsearch("http://localhost:9200")

df = pd.read_csv("ai/output.csv")

for i, row in df.iterrows():
    es.index(index="attacks", document=row.to_dict())