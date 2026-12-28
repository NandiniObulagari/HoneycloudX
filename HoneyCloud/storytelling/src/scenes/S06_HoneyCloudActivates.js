import React from 'react';
import { motion } from 'framer-motion';

// Alex Chen's SOC workstation
function DefenderWorkstation() {
  return (
    <div style={{ textAlign: 'center', position: 'relative' }}>
      {/* Monitor glow */}
      <div style={{ position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)', width: 200, height: 120, background: 'rgba(59,130,246,0.2)', filter: 'blur(40px)', borderRadius: '50%' }} />

      {/* Monitor */}
      <svg width="200" height="160" viewBox="0 0 200 160" style={{ position: 'relative', zIndex: 2 }}>
        <rect x="20" y="10" width="160" height="100" rx="6" fill="#0d1117" stroke="rgba(59,130,246,0.5)" strokeWidth="1.5"/>
        {/* Screen content */}
        <rect x="28" y="18" width="144" height="84" rx="2" fill="#060f1e"/>
        <text x="100" y="45" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="7" fill="#3b82f6">HONEYCLOUDX v4.0</text>
        <text x="100" y="58" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="6" fill="#6ee7b7">DEPLOYING HONEYPOTS...</text>
        <rect x="40" y="65" width="40" height="4" rx="2" fill="rgba(59,130,246,0.4)"/>
        <rect x="40" y="65" width="28" height="4" rx="2" fill="#3b82f6"/>
        <text x="100" y="82" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="5.5" fill="rgba(255,255,255,0.3)">3 honeypots active</text>
        {/* Stand */}
        <rect x="92" y="110" width="16" height="20" fill="#1a1a2e"/>
        <rect x="75" y="128" width="50" height="6" rx="3" fill="#1a1a2e"/>
      </svg>

      {/* Alex figure */}
      <svg width="70" height="80" viewBox="0 0 70 80" style={{ display: 'block', margin: '-10px auto 0' }}>
        <circle cx="35" cy="18" r="12" fill="#1e3a5f"/>
        <path d="M15 38 Q15 28 35 28 Q55 28 55 38 L58 72 L12 72 Z" fill="#1e3a5f"/>
        {/* Badge */}
        <rect x="22" y="42" width="10" height="7" rx="1" fill="#3b82f6" opacity="0.8"/>
      </svg>

      <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.75rem', color: '#3b82f6', letterSpacing: 2, marginTop: 8 }}>ALEX CHEN</div>
      <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.62rem', color: 'rgba(255,255,255,0.3)', letterSpacing: 2, marginTop: 3 }}>SECURITY ENGINEER · NOC</div>
    </div>
  );
}

const HONEYPOTS = [
  { name: 'SSH Decoy', port: '22/tcp', icon: '🖥', status: 'DEPLOYED' },
  { name: 'HTTP Decoy', port: '443/tcp', icon: '🌐', status: 'DEPLOYED' },
  { name: 'MySQL Decoy', port: '3306/tcp', icon: '🗄', status: 'DEPLOYED' },
];

export default function S06_HoneyCloudActivates() {
  return (
    <div style={{
      position: 'absolute', inset: 0,
      background: 'linear-gradient(135deg, #020b18 0%, #000d1f 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 70% 50%, rgba(59,130,246,0.08) 0%, transparent 60%)' }} />

      <div style={{ position: 'absolute', top: 24, left: 36, fontFamily: 'JetBrains Mono', fontSize: '0.68rem', color: '#3b82f6', letterSpacing: 3, opacity: 0.6 }}>
        HONEYCLOUDX v4.0 · ADAPTIVE DEFENSE ACTIVATED
      </div>

      <div style={{ display: 'flex', gap: 60, alignItems: 'center', width: '86%', maxWidth: 980 }}>

        {/* Defender character */}
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
          <DefenderWorkstation />
        </motion.div>

        {/* Divider */}
        <div style={{ width: 1, height: 300, background: 'linear-gradient(to bottom, transparent, rgba(59,130,246,0.3), transparent)' }} />

        {/* Honeypot deployment panel */}
        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, duration: 0.8 }} style={{ flex: 1 }}>
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.7rem', letterSpacing: 3, color: '#3b82f6', marginBottom: 8 }}>HONEYCLOUDX CONSOLE</div>
            <h3 style={{ fontFamily: 'Inter', fontWeight: 700, fontSize: '1.4rem', color: '#f1f5f9', margin: 0 }}>
              Deploying High-Interaction Honeypots
            </h3>
            <p style={{ color: '#64748b', fontSize: '0.85rem', marginTop: 8 }}>
              Decoys are indistinguishable from real production services. Each mirrors the exact service version and configuration of NexaCorp's stack.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {HONEYPOTS.map((hp, i) => (
              <motion.div
                key={hp.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.3 }}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '14px 18px',
                  background: 'rgba(59,130,246,0.06)',
                  border: '1px solid rgba(59,130,246,0.2)',
                  borderRadius: 8,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontSize: '1.2rem' }}>{hp.icon}</span>
                  <div>
                    <div style={{ fontFamily: 'Inter', fontWeight: 600, color: '#e2e8f0', fontSize: '0.9rem' }}>{hp.name}</div>
                    <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.7rem', color: '#64748b' }}>{hp.port}</div>
                  </div>
                </div>
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.7 + i * 0.3 }}
                >
                  <span className="alert-badge success" style={{ fontSize: '0.65rem' }}>● {hp.status}</span>
                </motion.div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8 }}
            style={{ marginTop: 20, padding: '12px 16px', background: 'rgba(245,158,11,0.07)', border: '1px solid rgba(245,158,11,0.25)', borderRadius: 6 }}
          >
            <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.75rem', color: '#fbbf24' }}>
              ⚡ Attacker will be transparently redirected — no blocking, no alerts to SHADOW-7.
            </span>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
