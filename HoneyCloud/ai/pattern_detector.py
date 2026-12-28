from collections import Counter

def detect_patterns(data):
    ip_counter = Counter()

    for row in data:
        ip = row["ip"]   # ✅ use processed IP
        ip_counter[ip] += 1

    suspicious_ips = {
        ip: count
        for ip, count in ip_counter.items()
        if count >= 3
    }

    return suspicious_ips