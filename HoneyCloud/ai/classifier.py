def classify_attack(features):
    cmd = features["command"]

    if features["is_failed_login"]:
        return "Brute Force"

    if features["is_success_login"]:
        return "Account Takeover"

    if features["is_command"]:
        if "wget" in cmd or "curl" in cmd:
            return "Malware Download"

        if "sudo" in cmd:
            return "Privilege Escalation"

        if "cat /etc/passwd" in cmd:
            return "Data Exfiltration"

        return "Interactive Intrusion"

    if features["eventid"] == "cowrie.session.connect":
        return "Port Scanning"

    return "Reconnaissance"