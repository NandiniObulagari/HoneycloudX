import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function S05_FirewallFails() {
  const [blocked, setBlocked] = useState(0);
  useEffect(() => {
    const iv = setInterval(() => setBlocked(b => (b < 12 ? b + 1 : b)), 300);
    return () => clearInterval(iv);
  }, []);

  const logLines = [
    { t: 'info', text: '[02:49:11] BLOCK src=91.108.4.233 port=22 (rate-limit)' },
    { t: 'info', text: '[02:49:12] BLOCK src=91.108.4.233 port=22 (rate-limit)' },
    { t: 'warn', text: '[02:49:14] ALERT payload anomaly detected on port 22' },
    { t: 'info', text: '[02:49:15] BLOCK src=91.108.4.233 port=22 (sig-match)' },
    { t: 'err',  text: '[02:49:18] UNKNOWN CVE-2024-3094 payload — NO RULE MATCH' },
    { t: 'err',  text: '[02:49:19] Connection PASSED to internal host (no rule)' },
    { t: 'err',  text: '[02:49:19] ** BREACH DETECTED — UNKNOWN ZERO-DAY **' },
  ];

  const colorMap = { info: '#94a3b8', warn: '#fbbf24', err: '#f87171' };

  return (
    <div style={{
      position: 'absolute', inset: 0,
      background: 'linear-gradient(160deg, #0a0008 0%, #000 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, rgba(220,38,38,0.07) 0%, transparent 70%)' }} />

      <div style={{ display: 'flex', alignItems: 'center', gap: 48, width: '88%', maxWidth: 1000 }}>

        {/* Firewall visual */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}
          style={{ flex: 0.8, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>

          {/* Firewall icon */}
          <motion.div
            animate={{ boxShadow: ['0 0 20px rgba(220,38,38,0.3)', '0 0 50px rgba(220,38,38,0.6)', '0 0 20px rgba(220,38,38,0.3)'] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            style={{ width: 90, height: 90, borderRadius: 16, background: 'rgba(220,38,38,0.1)', border: '2px solid rgba(220,38,38,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <path d="M20 4 L33 9 L33 22 C33 30 26 36 20 38 C14 36 7 30 7 22 L7 9 Z" stroke="#ef4444" strokeWidth="1.5" fill="rgba(239,68,68,0.15)"/>
              <line x1="12" y1="20" x2="28" y2="20" stroke="#ef4444" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </motion.div>

          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.8rem', color: '#ef4444', letterSpacing: 2 }}>FIREWALL</div>
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.65rem', color: 'rgba(255,255,255,0.3)', marginTop: 4 }}>Traditional IDS/IPS</div>
          </div>

          {/* Blocked counter */}
          <div style={{ textAlign: 'center', marginTop: 8 }}>
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: '2rem', color: '#34d399', fontWeight: 700 }}>{blocked}</div>
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.65rem', color: 'rgba(255,255,255,0.3)', letterSpacing: 2 }}>REQUESTS BLOCKED</div>
          </div>

          <div style={{ marginTop: 8 }}>
            <span className="alert-badge critical">1 BYPASSED</span>
          </div>
        </motion.div>

        {/* Firewall log */}
        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, duration: 0.7 }} style={{ flex: 1.4 }}>
          <div className="terminal-window">
            <div className="terminal-titlebar">
              <div className="t-dot red"/><div className="t-dot yellow"/><div className="t-dot green"/>
              <span className="t-label">firewall.log — nexacorp.io — live</span>
            </div>
            <div className="terminal-body" style={{ color: '#94a3b8' }}>
              {logLines.map((ln, i) => (
                <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.35 }}
                  style={{ color: colorMap[ln.t] }}>
                  {ln.text}
                </motion.div>
              ))}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: logLines.length * 0.35 }}>
                <span className="t-cursor"/>
              </motion.div>
            </div>
          </div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5 }}
            style={{ marginTop: 16, padding: '14px 16px', background: 'rgba(220,38,38,0.08)', border: '1px solid rgba(220,38,38,0.3)', borderRadius: 6 }}>
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.75rem', color: '#f87171', letterSpacing: 1 }}>
              ⚠ ZERO-DAY BYPASS — Firewall has no signature for CVE-2024-3094. Traditional perimeter defense is insufficient.
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
