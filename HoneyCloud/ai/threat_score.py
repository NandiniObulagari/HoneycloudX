def calculate_threat_score(features):
    score = 0
    cmd = features["command"]

    if features["is_failed_login"]:
        score += 30

    if features["is_success_login"]:
        score += 70

    if features["is_command"]:
        score += 40

    if "sudo" in cmd:
        score += 30

    if "wget" in cmd or "curl" in cmd:
        score += 25

    if "cat /etc/passwd" in cmd:
        score += 40

    return min(score, 100)