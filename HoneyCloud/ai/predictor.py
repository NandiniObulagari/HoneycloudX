def predict_future_risk(ip_attack_count):
    if ip_attack_count >= 20:
        return "CRITICAL 🚨"

    elif ip_attack_count >= 10:
        return "HIGH 🔴"

    elif ip_attack_count >= 5:
        return "MEDIUM 🟠"

    else:
        return "LOW 🟢"