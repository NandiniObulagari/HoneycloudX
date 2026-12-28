import React from 'react';
import { motion } from 'framer-motion';

const OUTCOMES = [
  { icon: '🛡', label: 'NexaCorp Production DB', status: 'UNTOUCHED', color: '#34d399' },
  { icon: '👥', label: '50,218 Customer Records', status: 'SECURE', color: '#34d399' },
  { icon: '💰', label: 'Financial Transactions', status: 'UNAFFECTED', color: '#34d399' },
  { icon: '📋', label: 'SHADOW-7 Profile', status: 'FULLY CAPTURED', color: '#a78bfa' },
  { icon: '🔬', label: 'Zero-Day CVE-2024-3094', status: 'DOCUMENTED', color: '#a78bfa' },
  { icon: '💀', label: 'Attacker Resources', status: 'EXHAUSTED ON FAKE DATA', color: '#f87171' },
];

export default function S12_Resolution() {
  return (
    <div style={{
      position: 'absolute', inset: 0,
      background: 'radial-gradient(ellipse at center, #020c18 0%, #000 100%)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
    }}>
      {/* Subtle green glow — victory */}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, rgba(34,197,94,0.06) 0%, transparent 60%)' }} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        style={{ textAlign: 'center', zIndex: 10, width: '80%', maxWidth: 820 }}
      >
        {/* Shield success */}
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
          style={{ marginBottom: 28 }}
        >
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
            <path d="M40 8 L66 18 L66 42 C66 57 52 68 40 72 C28 68 14 57 14 42 L14 18 Z"
              stroke="#22c55e" strokeWidth="2" fill="rgba(34,197,94,0.1)"/>
            <path d="M28 40 L36 48 L52 32" stroke="#22c55e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
          </svg>
        </motion.div>

        <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.7rem', letterSpacing: 4, color: '#22c55e', marginBottom: 12 }}>
          INCIDENT RESOLVED · 02:57:08
        </div>

        <h2 style={{
          fontFamily: 'Orbitron', fontWeight: 700, fontSize: '2.2rem',
          background: 'linear-gradient(135deg, #22c55e, #3b82f6)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          marginBottom: 12,
        }}>
          Threat Neutralized.
        </h2>
        <p style={{ color: '#64748b', fontSize: '1rem', marginBottom: 36 }}>
          NexaCorp's real infrastructure remained completely safe throughout the entire attack.
        </p>

        {/* Outcome grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 36 }}>
          {OUTCOMES.map((o, i) => (
            <motion.div
              key={o.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.12 }}
              style={{
                padding: '14px 16px',
                background: `rgba(${o.color === '#34d399' ? '34,197,94' : o.color === '#a78bfa' ? '139,92,246' : '239,68,68'},0.06)`,
                border: `1px solid ${o.color}22`,
                borderRadius: 8, textAlign: 'left',
              }}
            >
              <div style={{ fontSize: '1.2rem', marginBottom: 6 }}>{o.icon}</div>
              <div style={{ fontFamily: 'Inter', fontWeight: 600, fontSize: '0.8rem', color: '#e2e8f0', marginBottom: 4 }}>{o.label}</div>
              <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.65rem', color: o.color, letterSpacing: 1 }}>{o.status}</div>
            </motion.div>
          ))}
        </div>

        {/* Final tagline */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
          style={{ borderTop: '1px solid rgba(255,255,255,0.07)', paddingTop: 24 }}>
          <p style={{ fontFamily: 'Inter', fontSize: '1rem', color: '#94a3b8', fontStyle: 'italic' }}>
            "HoneyCloud-X transforms security from <strong style={{ color: '#e2e8f0' }}>reactive defense</strong> to <strong style={{ color: '#22c55e' }}>proactive intelligence</strong>."
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
