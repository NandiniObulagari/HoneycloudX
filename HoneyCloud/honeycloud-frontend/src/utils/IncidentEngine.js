// IncidentEngine.js

// Valid Incident Statuses
export const INCIDENT_STATUS = {
  OPEN: 'OPEN',
  CONTAINED: 'CONTAINED',
  ERADICATED: 'ERADICATED',
  RESOLVED: 'RESOLVED',
};

class IncidentEngine {
  constructor() {
    this.incidents = {}; // Map of actorId -> Incident payload
    this.bannedIps = new Set();
    this.ipHistory = {}; // IP -> { count, status }
  }

  getAIAnalysis(cluster) {
    if (cluster.risk === 'Critical') {
      return `Critical vulnerability exploitation pattern detected on Port ${cluster.port}. High probability of lateral movement. Pattern matches APT behavior. Mitigation rules initialized.`;
    } else if (cluster.risk === 'High') {
      return `Targeted ${cluster.behavior} attack focusing on specific infrastructure nodes. Recommended immediate subnet isolation to prevent propagation.`;
    } else {
      return `Automated scanning or brute-force behavior detected from ${cluster.totalIps} IPs. Low immediate risk. Standard rate limiting applies.`;
    }
  }

  getFutureRisk(cluster) {
    return cluster.risk === 'Critical' ? 'HIGH' : (cluster.risk === 'High' ? 'HIGH' : 'LOW');
  }

  processCluster(cluster) {
    const actorId = cluster.actorId;
    
    // Prevention Mechanism: Track IPs, auto-block repeat offenders
    cluster.ipList.forEach(ip => {
      if (!this.ipHistory[ip]) {
        this.ipHistory[ip] = { count: 0, status: 'UNKNOWN' };
      }
      this.ipHistory[ip].count++;
      if (this.ipHistory[ip].count > 5) {
        this.bannedIps.add(ip);
        this.ipHistory[ip].status = 'BANNED';
      }
    });

    // Create Incident if it doesn't exist
    if (!this.incidents[actorId]) {
      this.incidents[actorId] = {
        incident_name: actorId,
        attack_type: cluster.behavior,
        severity: cluster.risk.toUpperCase(),
        threat_score: cluster.risk === 'Critical' ? 95 : (cluster.risk === 'High' ? 75 : 40),
        ip_count: cluster.totalIps,
        attacker_ips: [...cluster.ipList],
        actions_taken: [],
        status: INCIDENT_STATUS.OPEN,
        analysis: this.getAIAnalysis(cluster),
        future_risk: this.getFutureRisk(cluster),
        createdAt: Date.now(),
        lastUpdate: Date.now()
      };
      
      this.addAction(actorId, `[SYS] Incident detected. Risk level: ${this.incidents[actorId].severity}`);
    } else {
      // Update existing incident tracking values
      const incident = this.incidents[actorId];
      incident.ip_count = cluster.totalIps;
      incident.attacker_ips = [...cluster.ipList];
      if (cluster.risk === 'Critical' && incident.threat_score < 99) {
        incident.threat_score += 1; // Prevention: Escalating score
      }
    }

    return this.incidents[actorId];
  }

  addAction(actorId, actionMsg) {
    if (this.incidents[actorId]) {
      const timeStr = new Date().toLocaleTimeString();
      this.incidents[actorId].actions_taken.unshift(`[${timeStr}] ${actionMsg}`);
    }
  }

  tick() {
    const now = Date.now();
    let updated = false;

    // Automate the State Machine Progression
    Object.values(this.incidents).forEach(inc => {
      const elapsed = now - inc.lastUpdate;

      // 1. OPEN -> CONTAINED (Containment Phase)
      if (inc.status === INCIDENT_STATUS.OPEN && elapsed > 2000) {
        if (inc.severity === 'CRITICAL') {
          this.addAction(inc.incident_name, "CONTAINMENT: Action=BLOCK_IP across edge firewall.");
        } else if (inc.severity === 'HIGH') {
          this.addAction(inc.incident_name, "CONTAINMENT: Action=ISOLATE_SUBNET for affected node.");
        } else {
          this.addAction(inc.incident_name, "CONTAINMENT: Rate limiting applied.");
        }
        inc.status = INCIDENT_STATUS.CONTAINED;
        inc.lastUpdate = now;
        updated = true;
      }
      
      // 2. CONTAINED -> ERADICATED (Eradication Phase)
      else if (inc.status === INCIDENT_STATUS.CONTAINED && elapsed > 3000) {
        this.addAction(inc.incident_name, "ERADICATION: Malicious sessions terminated. IPs added to permanent blacklist.");
        // Add all incident IPs to permanent blocklist
        inc.attacker_ips.forEach(ip => this.bannedIps.add(ip));
        
        inc.status = INCIDENT_STATUS.ERADICATED;
        inc.lastUpdate = now;
        updated = true;
      }

      // 3. ERADICATED -> RESOLVED (Recovery Phase)
      else if (inc.status === INCIDENT_STATUS.ERADICATED && elapsed > 4000) {
        this.addAction(inc.incident_name, "RECOVERY: Systems marked safe. Restrictions lifted. Status -> RESOLVED.");
        inc.status = INCIDENT_STATUS.RESOLVED;
        inc.lastUpdate = now;
        updated = true;
      }
    });

    return updated; // Tell caller if state changed
  }

  getIncidents() {
    return Object.values(this.incidents).sort((a, b) => b.createdAt - a.createdAt);
  }

  getBannedIps() {
    return Array.from(this.bannedIps);
  }

  clear() {
    this.incidents = {};
    this.bannedIps = new Set();
    this.ipHistory = {};
  }
}

export const globalIncidentEngine = new IncidentEngine();
