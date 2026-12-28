from sklearn.ensemble import IsolationForest

def detect_anomalies(df):
    model = IsolationForest(contamination=0.1, random_state=42)

    X = df[["score"]]
    df["anomaly"] = model.fit_predict(X)

    return df