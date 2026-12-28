import React from 'react';
import { motion } from 'framer-motion';

const IPS = [
  { ip: '91.108.4.233', country: 'RU', x: 120, y: 80  },
  { ip: '185.220.101.4', country: 'DE', x: 220, y: 55  },
  { ip: '162.247.72.8',  country: 'US', x: 60,  y: 150 },
  { ip: '45.142.212.10', country: 'NL', x: 200, y: 140 },
  { ip: '104.244.74.55', country: 'SE', x: 290, y: 90  },
  { ip: '89.234.157.254',country: 'FR', x: 150, y: 180 },
  { ip: '176.10.104.240',country: 'CH', x: 250, y: 170 },
];
const CENTER = { x: 180, y: 280 }; // APT-Gamma cluster center

export default function S10_MultiIP() {
  return (
    <div style={{
      position: 'absolute', inset: 0,
      background: '#000',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 40% 50%, rgba(239,68,68,0.06) 0%, transparent 60%)' }} />

      <div style={{ display: 'flex', gap: 50, alignItems: 'center', width: '90%', maxWidth: 1050 }}>

        {/* SVG world map abstraction with IP nodes */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7 }} style={{ flex: 0.8 }}>
          <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.68rem', color: 'rgba(255,255,255,0.2)', letterSpacing: 3, marginBottom: 12 }}>
            GLOBAL SOURCE IP DISTRIBUTION
          </div>
          <svg width="100%" viewBox="0 0 360 320" style={{ overflow: 'visible' }}>
            {/* World silhouette abstraction (simplified) */}
            <rect x="0" y="0" width="360" height="320" rx="8" fill="rgba(15,23,42,0.6)" stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>

            {/* Grid lines */}
            {[60,120,180,240,300].map(x => <line key={x} x1={x} y1={0} x2={x} y2={310} stroke="rgba(255,255,255,0.03)" strokeWidth="1"/>)}
            {[60,120,180,240].map(y => <line key={y} x1={0} y1={y} x2={360} y2={y} stroke="rgba(255,255,255,0.03)" strokeWidth="1"/>)}

            {/* Lines from each IP to cluster center */}
            {IPS.map((ip, i) => (
              <motion.line key={ip.ip}
                x1={ip.x} y1={ip.y} x2={CENTER.x} y2={CENTER.y}
                stroke="rgba(239,68,68,0.35)" strokeWidth="1.5" strokeDasharray="4 5"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.2 + 0.5 }}
              />
            ))}

            {/* IP nodes */}
            {IPS.map((ip, i) => (
              <motion.g key={ip.ip} initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.2, type: 'spring' }}>
                <circle cx={ip.x} cy={ip.y} r="14" fill="rgba(239,68,68,0.12)" stroke="rgba(239,68,68,0.5)" strokeWidth="1.5"/>
                <text x={ip.x} y={ip.y - 2} textAnchor="middle" fontFamily="JetBrains Mono" fontSize="7" fill="#ef4444" fontWeight="700">{ip.country}</text>
                <text x={ip.x} y={ip.y + 8} textAnchor="middle" fontFamily="JetBrains Mono" fontSize="5" fill="rgba(239,68,68,0.6)">{ip.ip.split('.').slice(0,2).join('.')}.*</text>
              </motion.g>
            ))}

            {/* APT Cluster node */}
            <motion.g initial={{ opacity: 0, scale: 0.3 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.8, type: 'spring' }}>
              <motion.circle cx={CENTER.x} cy={CENTER.y} r="35"
                fill="rgba(139,92,246,0.1)" stroke="#8b5cf6" strokeWidth="2"
                animate={{ r: [34, 37, 34] }} transition={{ repeat: Infinity, duration: 2 }}
              />
              <text x={CENTER.x} y={CENTER.y - 8} textAnchor="middle" fontFamily="JetBrains Mono" fontSize="7.5" fill="#8b5cf6" fontWeight="700">APT-Gamma</text>
              <text x={CENTER.x} y={CENTER.y + 6} textAnchor="middle" fontFamily="JetBrains Mono" fontSize="6" fill="rgba(139,92,246,0.7)">7 IPs · 1 actor</text>
            </motion.g>
          </svg>
        </motion.div>

        {/* Right: explanation */}
        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, duration: 0.8 }} style={{ flex: 1 }}>
          <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.7rem', letterSpacing: 3, color: '#8b5cf6', marginBottom: 14 }}>MULTI-IP BEHAVIOR CLUSTERING</div>
          <h3 style={{ fontFamily: 'Inter', fontWeight: 700, fontSize: '1.3rem', color: '#f1f5f9', marginBottom: 16, lineHeight: 1.4 }}>
            7 unique IPs.<br/>One attacker.
          </h3>
          <p style={{ color: '#64748b', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: 24 }}>
            SHADOW-7 distributed the attack across 7 different global exit nodes to evade IP-based detection. Traditional security would see 7 separate, unrelated incidents.
          </p>
          <p style={{ color: '#64748b', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: 24 }}>
            HoneyCloud-X matched the <strong style={{ color: '#a78bfa' }}>behavioral fingerprint</strong> — identical TTPs, same zero-day payload, same exfiltration pattern — and clustered all 7 IPs into a single threat actor profile.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {IPS.map((ip, i) => (
              <motion.div key={ip.ip} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8 + i * 0.15 }}
                style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 14px', background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.15)', borderRadius: 5 }}>
                <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.72rem', color: '#ef4444' }}>{ip.ip}</span>
                <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.72rem', color: '#64748b' }}>{ip.country} · Behavior hash: 7f3a9c2b ✓</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
