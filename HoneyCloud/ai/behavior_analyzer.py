def analyze_behavior(results):
    ip_sequences = {}

    for row in results:
        ip = row["ip"]
        attack = row["attack"]

        if ip not in ip_sequences:
            ip_sequences[ip] = []

        ip_sequences[ip].append(attack)

    suspicious = {}

    for ip, seq in ip_sequences.items():

        if "Brute Force" in seq and "Account Takeover" in seq:
            suspicious[ip] = "Credential Compromise Attack"

        elif "Port Scanning" in seq and "Malware Download" in seq:
            suspicious[ip] = "Recon → Exploit Chain"

        elif seq.count("Port Scanning") > 5:
            suspicious[ip] = "Aggressive Scanning"

        elif "Privilege Escalation" in seq:
            suspicious[ip] = "System Takeover Attempt"

        else:
            suspicious[ip] = "Low-Level Suspicious Activity"

    return suspicious