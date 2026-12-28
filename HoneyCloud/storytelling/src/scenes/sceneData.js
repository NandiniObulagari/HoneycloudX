export const SCENES = [
  {
    id: 1,
    title: "Normal Company Environment",
    description: "This is a standard hybrid cloud topology. Notice the array of legitimate production servers handling active user traffic. The environment is calm and stable, but utterly exposed if the perimeter fails.",
    nodes: ['real-servers', 'users', 'firewall'],
    activeLinks: ['users-firewall', 'firewall-real-servers'],
    cameraStyle: { x: 0, scale: 1 }
  },
  {
    id: 2,
    title: "Attacker Appears",
    description: "An external anomaly enters the perimeter. A high-risk Threat Actor appears, scanning the infrastructure for vulnerabilities and initiating silent probe attempts against the exposed public ports.",
    nodes: ['real-servers', 'users', 'firewall', 'attacker-1'],
    activeLinks: ['users-firewall', 'firewall-real-servers', 'attacker-1-firewall-probing'],
    cameraStyle: { x: -200, scale: 1.1 }
  },
  {
    id: 3,
    title: "Traditional Security Limitation",
    description: "The firewall reacts and attempts to block known signatures. However, the attacker leverages a zero-day exploit, bypassing the traditional IDS/IPS entirely. Real servers are now in direct danger.",
    nodes: ['real-servers', 'users', 'firewall', 'attacker-1'],
    activeLinks: ['users-firewall', 'firewall-real-servers', 'attacker-1-real-servers-breach'],
    cameraStyle: { x: 0, scale: 1.2 }
  },
  {
    id: 4,
    title: "HoneyCloud-X Deployment",
    description: "HoneyCloud-X activates its adaptive defense layer. High-interaction honeypots (mimicking SSH, HTTP, and Database nodes) materialise globally. Visually and technically, they are indistinguishable from production servers.",
    nodes: ['real-servers', 'users', 'firewall', 'attacker-1', 'honeypot-ssh', 'honeypot-db'],
    activeLinks: ['users-firewall', 'firewall-real-servers', 'attacker-1-real-servers-breach'],
    cameraStyle: { x: 100, scale: 1 }
  },
  {
    id: 5,
    title: "Trap Activation",
    description: "HoneyCloud-X automatically bends the traffic. Instead of dropping the connection, the attacker’s breach vector is transparently redirected into the waiting Honeypots. Production remains untouched.",
    nodes: ['real-servers', 'users', 'firewall', 'attacker-1', 'honeypot-ssh', 'honeypot-db'],
    activeLinks: ['users-firewall', 'firewall-real-servers', 'attacker-1-honeypot-redirect'],
    cameraStyle: { x: 150, scale: 1.2 }
  },
  {
    id: 6,
    title: "Attacker Engagement",
    description: "Thinking they have successfully compromised the corporate database, the attacker initiates brute-force logic and payload drops. HoneyCloud records every single keystroke and binary injected.",
    nodes: ['real-servers', 'users', 'firewall', 'attacker-1', 'honeypot-ssh', 'honeypot-db'],
    activeLinks: ['users-firewall', 'firewall-real-servers', 'attacker-1-honeypot-active'],
    cameraStyle: { x: 200, scale: 1.4 }
  },
  {
    id: 7,
    title: "Intelligence Layer",
    description: "The behavior is captured by the HoneyCloud-X AI Brain. Instead of just IP routing logs, the system builds a behavioral fingerprint: Reconnaissance → Privilege Escalation → Database Exfiltration.",
    nodes: ['real-servers', 'users', 'firewall', 'attacker-1', 'honeypot-ssh', 'honeypot-db', 'ai-brain'],
    activeLinks: ['users-firewall', 'firewall-real-servers', 'attacker-1-honeypot-active', 'honeypots-ai'],
    cameraStyle: { x: 0, scale: 0.9 }
  },
  {
    id: 8,
    title: "Multi-IP Grouping",
    description: "The attacker attempts to evade detection by distributing the attack across a massive Botnet swarm of different global IPs. However, the AI Brain recognizes identical behavioral signatures and clusters them instantly into a single APT Profile.",
    nodes: ['real-servers', 'users', 'firewall', 'attacker-1', 'attacker-2', 'attacker-3', 'honeypot-ssh', 'honeypot-db', 'ai-brain'],
    activeLinks: ['users-firewall', 'firewall-real-servers', 'swarm-honeypots', 'honeypots-ai', 'ai-clustering'],
    cameraStyle: { x: -100, scale: 0.8 }
  },
  {
    id: 9,
    title: "Incident Management",
    description: "The aggregated behavior triggers a Critical Threat Response. The AI categorizes the swarm as an Advanced Persistent Threat (APT) and begins prioritizing indicators of compromise (IoC) extraction.",
    nodes: ['real-servers', 'users', 'firewall', 'attacker-1', 'attacker-2', 'attacker-3', 'honeypot-ssh', 'honeypot-db', 'ai-brain', 'alert-system'],
    activeLinks: ['users-firewall', 'firewall-real-servers', 'swarm-honeypots', 'honeypots-ai', 'ai-alert'],
    cameraStyle: { x: 0, scale: 1 }
  },
  {
    id: 10,
    title: "Dashboard Visualization",
    description: "The raw telemetry is processed into an enterprise dashboard for SOC Analysts. Scatter plots, risk heatmaps, and pattern distribution charts isolate the threat origin and vector with pinpoint accuracy.",
    nodes: ['real-servers', 'users', 'firewall', 'attacker-1', 'attacker-2', 'attacker-3', 'honeypot-ssh', 'honeypot-db', 'ai-brain', 'alert-system', 'dashboard'],
    activeLinks: ['users-firewall', 'firewall-real-servers', 'swarm-honeypots', 'honeypots-ai', 'ai-dashboard'],
    cameraStyle: { x: 0, scale: 0.85 }
  },
  {
    id: 11,
    title: "Final Outcome",
    description: "Threat neutralized. The Botnet is exhausted on an isolated subnet, wasting zero-day resources on fake data. Your real corporate assets remain perfectly safe, and your intelligence library is now inoculated against the new attack vector.",
    nodes: ['real-servers', 'users', 'firewall', 'attacker-1', 'attacker-2', 'attacker-3', 'honeypot-ssh', 'honeypot-db', 'ai-brain', 'dashboard'],
    activeLinks: ['users-firewall', 'firewall-real-servers'], // Attacks disconnected
    cameraStyle: { x: 0, scale: 1 }
  }
];
