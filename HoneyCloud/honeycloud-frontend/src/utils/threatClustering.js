// threatClustering.js

// Predefined Actor IDs for clusters
const ACTOR_IDS = [
  'APT-Gamma', 'Botnet-Echo', 'APT-Omega', 'Botnet-Charlie', 
  'APT-Sigma', 'Ransom-Syndicate', 'Script-Kiddie-Swarm'
];

let actorIndex = 0;

export class ThreatEngine {
  constructor() {
    this.clusters = {}; // map of behaviorHash -> Cluster Object
  }

  // Generate a hash representing the behavior (Action + Port + General Risk)
  generateBehaviorHash(attack) {
    return `${attack.type}-${attack.prot}-${attack.risk}`;
  }

  analyzeAttack(attack) {
    const hash = this.generateBehaviorHash(attack);
    
    if (!this.clusters[hash]) {
      this.clusters[hash] = {
        actorId: ACTOR_IDS[actorIndex % ACTOR_IDS.length],
        behavior: attack.type,
        port: attack.prot,
        risk: attack.risk,
        ips: new Set(),
        attackCount: 0,
        firstSeen: attack.timestamp,
        lastSeen: attack.timestamp
      };
      actorIndex++;
    }

    const cluster = this.clusters[hash];
    cluster.ips.add(attack.sourceIp);
    cluster.attackCount++;
    cluster.lastSeen = attack.timestamp;

    // Return the analyzed context back to the attack object
    return {
      ...attack,
      actorId: cluster.actorId,
      isCoordinated: cluster.ips.size > 1,
      clusterSize: cluster.ips.size
    };
  }

  // Get active clusters formatted for UI
  getActiveClusters() {
    return Object.values(this.clusters).map(c => ({
      ...c,
      ipList: Array.from(c.ips).slice(0, 10), // Limit IP display
      totalIps: c.ips.size
    })).sort((a, b) => b.attackCount - a.attackCount);
  }

  clear() {
    this.clusters = {};
  }
}

// Singleton instance for the hook to use
export const globalThreatEngine = new ThreatEngine();
