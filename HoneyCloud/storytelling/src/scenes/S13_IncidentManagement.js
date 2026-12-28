import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Lifecycle phases with colors and details
const LIFECYCLE = [
  {
    phase: 'DETECTION',
    icon: '🔍',
    color: '#ef4444',
    glow: 'rgba(239,68,68,0.3)',
    action: 'Attack pattern identified. APT-Gamma fingerprinted.',
    status: 'OPEN',
  },
  {
    phase: 'CONTAINMENT',
    icon: '🔒',
    color: '#f59e0b',
    glow: 'rgba(245,158,11,0.3)',
    action: 'BLOCK_IP applied. Subnet 192.168.7.x isolated.',
    status: 'CONTAINED',
  },
  {
    phase: 'ERADICATION',
    icon: '💣',
    color: '#8b5cf6',
    glow: 'rgba(139,92,246,0.3)',
    action: '7 IPs blacklisted. Malicious sessions terminated.',
    status: 'ERADICATED',
  },
  {
    phase: 'RECOVERY',
    icon: '🔄',
    color: '#06b6d4',
    glow: 'rgba(6,182,212,0.3)',
    action: 'Systems verified clean. Restrictions lifted.',
    status: 'RESOLVED',
  },
  {
    phase: 'REVIEW',
    icon: '🧾',
    color: '#6366f1',
    glow: 'rgba(99,102,241,0.3)',
    action: 'AI post-incident report generated. Root cause logged.',
    status: 'REVIEWED',
  },
  {
    phase: 'PREVENTION',
    icon: '🛡',
    color: '#22c55e',
    glow: 'rgba(34,197,94,0.3)',
    action: 'Repeat-offender rules active. Future risk: LOW.',
    status: 'HARDENED',
  },
];

const LOG_LINES = [
  { t: 0,    msg: '[DETECT]  APT-Gamma detected on TCP/8080 — Zero-Day CVE-2024-3094' },
  { t: 700,  msg: '[DETECT]  Threat Score: 97/100 · Severity: CRITICAL · 7 unique IPs' },
  { t: 1400, msg: '[CONTAIN] BLOCK_IP dispatched to edge firewall for all 7 source IPs' },
  { t: 2100, msg: '[CONTAIN] Subnet 192.168.7.x quarantined. East-West traffic halted.' },
  { t: 2800, msg: '[ERAD]    Malicious sessions killed. Activity records flagged.' },
  { t: 3500, msg: '[ERAD]    IPs added to permanent blacklist across all sensors.' },
  { t: 4200, msg: '[RECOV]   Systems marked SAFE. Temp restrictions lifted.' },
  { t: 4900, msg: '[REVIEW]  AI co-pilot analysis complete. Root-cause logged.' },
  { t: 5600, msg: '[PREVENT] Repeat-offender score escalation rules written.' },
  { t: 6300, msg: '[PREVENT] Future risk downgraded → LOW. Incident closed.' },
];

export default function S13_IncidentManagement() {
  const [activePhase, setActivePhase] = useState(0);
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    // Auto-advance lifecycle phases
    const phaseTimers = LIFECYCLE.map((_, i) =>
      setTimeout(() => setActivePhase(i), i * 1200 + 400)
    );

    // Stream log lines
    const logTimers = LOG_LINES.map(({ t, msg }) =>
      setTimeout(() => setLogs(prev => [msg, ...prev]), t + 400)
    );

    return () => {
      phaseTimers.forEach(clearTimeout);
      logTimers.forEach(clearTimeout);
    };
  }, []);

  const current = LIFECYCLE[activePhase];

  return (
    <div style={{
      position: 'absolute', inset: 0,
      background: 'radial-gradient(ellipse at 20% 50%, #050d1a 0%, #000 100%)',
      display: 'flex', flexDirection: 'column',
    }}>
      {/* Ambient glow tied to current phase */}
      <motion.div
        key={activePhase}
        animate={{ background: `radial-gradient(ellipse at 80% 20%, ${current.glow} 0%, transparent 60%)` }}
        transition={{ duration: 1.2 }}
        style={{ position: 'absolute', inset: 0 }}
      />

      {/* Top label */}
      <div style={{ position: 'absolute', top: 20, left: 32, fontFamily: 'JetBrains Mono', fontSize: '0.65rem', color: 'rgba(255,255,255,0.25)', letterSpacing: 4 }}>
        HONEYCLOUD-X · INCIDENT LIFECYCLE ENGINE · APT-Gamma
      </div>

      {/* Main layout */}
      <div style={{ flex: 1, display: 'flex', gap: '24px', padding: '56px 36px 24px', zIndex: 10 }}>

        {/* LEFT: Incident summary card */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          style={{
            width: '320px', flexShrink: 0,
            border: '1px solid rgba(239,68,68,0.3)',
            background: 'rgba(15,23,42,0.85)',
            borderRadius: '10px', padding: '20px',
            display: 'flex', flexDirection: 'column', gap: '14px',
          }}
        >
          {/* Incident Title */}
          <div>
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.62rem', color: '#ef4444', letterSpacing: 3, marginBottom: 6 }}>INCIDENT · INC-2024-0731</div>
            <div style={{ fontFamily: 'Orbitron', fontSize: '1.05rem', color: '#fff', fontWeight: 700 }}>APT-Gamma (SHADOW-7)</div>
          </div>

          {/* Status Badge */}
          <motion.div
            key={current.status}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              border: `1px solid ${current.color}`,
              background: `${current.color}22`,
              color: current.color, borderRadius: '20px',
              padding: '5px 12px', fontFamily: 'Orbitron', fontSize: '0.7rem', fontWeight: 700,
              width: 'fit-content',
            }}
          >
            <motion.span
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ repeat: Infinity, duration: 1.2 }}
            >●</motion.span>
            {current.status}
          </motion.div>

          {/* Incident fields */}
          {[
            ['Attack Type',  'Zero-Day Exploit (Log4j)'],
            ['Severity',     'CRITICAL'],
            ['Threat Score', '97 / 100'],
            ['IP Count',     '7 Unique Attackers'],
            ['Target Port',  'TCP/8080'],
            ['Future Risk',  activePhase >= 5 ? 'LOW ↓' : 'HIGH'],
          ].map(([k, v]) => (
            <div key={k} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: 8 }}>
              <span style={{ fontSize: '0.72rem', color: '#64748b', fontFamily: 'monospace' }}>{k}</span>
              <span style={{ fontSize: '0.78rem', color: k === 'Severity' ? '#ef4444' : k === 'Future Risk' && activePhase >= 5 ? '#22c55e' : '#e2e8f0', fontFamily: 'monospace', fontWeight: 600 }}>{v}</span>
            </div>
          ))}

          {/* AI Insight */}
          <div style={{ background: 'rgba(99,102,241,0.08)', borderLeft: '3px solid #6366f1', padding: '10px 12px', borderRadius: '0 4px 4px 0' }}>
            <div style={{ fontSize: '0.65rem', color: '#818cf8', fontWeight: 700, marginBottom: 4, letterSpacing: 2 }}>AI CO-PILOT</div>
            <div style={{ fontSize: '0.75rem', color: '#cbd5e1', lineHeight: 1.5 }}>
              Critical exploitation on Port 8080 detected. Lateral movement probability: 94%. All 7 IPs blacklisted. Incident now fully contained within honeypot subnet.
            </div>
          </div>
        </motion.div>

        {/* CENTER: Lifecycle Pipeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}
        >
          <div style={{ fontFamily: 'Orbitron', fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)', letterSpacing: 4, marginBottom: 4 }}>AUTOMATED RESPONSE PIPELINE</div>

          {LIFECYCLE.map((phase, i) => {
            const isActive = i === activePhase;
            const isDone = i < activePhase;

            return (
              <motion.div
                key={phase.phase}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: i <= activePhase ? 1 : 0.25, x: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                style={{
                  display: 'flex', alignItems: 'center', gap: '14px',
                  padding: '14px 18px',
                  borderRadius: '8px',
                  border: `1px solid ${isActive ? phase.color : isDone ? `${phase.color}55` : 'rgba(255,255,255,0.05)'}`,
                  background: isActive ? `${phase.color}12` : isDone ? `${phase.color}07` : 'rgba(255,255,255,0.02)',
                  boxShadow: isActive ? `0 0 20px ${phase.glow}` : 'none',
                  transition: 'all 0.6s ease',
                }}
              >
                {/* Phase icon */}
                <div style={{ fontSize: '1.3rem', flexShrink: 0 }}>{phase.icon}</div>

                {/* Phase name + action */}
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: 'Orbitron', fontSize: '0.8rem', color: isActive || isDone ? phase.color : '#444', fontWeight: 700, marginBottom: 3 }}>
                    {phase.phase}
                  </div>
                  <div style={{ fontFamily: 'monospace', fontSize: '0.73rem', color: isDone || isActive ? '#94a3b8' : '#333' }}>
                    {phase.action}
                  </div>
                </div>

                {/* Status pill */}
                <div style={{
                  fontFamily: 'Orbitron', fontSize: '0.6rem', fontWeight: 700,
                  padding: '3px 10px', borderRadius: '12px',
                  border: `1px solid ${isDone ? '#22c55e55' : isActive ? phase.color : 'transparent'}`,
                  color: isDone ? '#22c55e' : isActive ? phase.color : 'transparent',
                  background: isDone ? 'rgba(34,197,94,0.1)' : isActive ? `${phase.color}22` : 'transparent',
                }}>
                  {isDone ? '✓ DONE' : isActive ? '⟳ ACTIVE' : '–'}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* RIGHT: Live Action Log */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          style={{
            width: '290px', flexShrink: 0,
            border: '1px solid rgba(255,255,255,0.07)',
            background: 'rgba(0,0,0,0.6)',
            borderRadius: '10px', padding: '16px',
            display: 'flex', flexDirection: 'column',
          }}
        >
          <div style={{ fontFamily: 'Orbitron', fontSize: '0.65rem', color: '#22c55e', letterSpacing: 3, marginBottom: 12 }}>
            ● ORCHESTRATION LOG
          </div>
          <div style={{ flex: 1, overflowY: 'hidden', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <AnimatePresence>
              {logs.map((log, i) => (
                <motion.div
                  key={log}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  style={{
                    fontFamily: 'JetBrains Mono', fontSize: '0.65rem',
                    color: log.startsWith('[PREVENT') ? '#22c55e'
                          : log.startsWith('[DETECT') ? '#ef4444'
                          : log.startsWith('[CONTAIN') ? '#f59e0b'
                          : log.startsWith('[ERAD') ? '#8b5cf6'
                          : log.startsWith('[RECOV') ? '#06b6d4'
                          : '#94a3b8',
                    lineHeight: 1.5,
                    borderBottom: '1px solid rgba(255,255,255,0.04)',
                    paddingBottom: 4,
                  }}
                >
                  {log}
                </motion.div>
              ))}
            </AnimatePresence>
            {logs.length === 0 && (
              <div style={{ color: '#333', fontFamily: 'monospace', fontSize: '0.7rem' }}>Initializing response engine...</div>
            )}
          </div>
        </motion.div>

      </div>
    </div>
  );
}
