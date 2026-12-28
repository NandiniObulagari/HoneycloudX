import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const BRUTE_LINES = [
  { t: 'prompt', text: 'root@shadow-7:~# ' },
  { t: 'cmd',    text: 'hydra -L users.txt -P rockyou.txt ssh://app.nexacorp.io' },
  { t: 'out',    text: '[DATA] attacking ssh://18.212.44.17:22/' },
  { t: 'out',    text: '[ATTEMPT] admin:password123 ... FAILED' },
  { t: 'out',    text: '[ATTEMPT] admin:nexacorp2024 ... FAILED' },
  { t: 'out',    text: '[ATTEMPT] root:toor ... FAILED' },
  { t: 'out',    text: '[ATTEMPT] alex.chen:Summer2024! ... FAILED' },
  { t: 'warn',   text: '[WARNING] Connection throttled. Rotating proxy...' },
  { t: 'out',    text: '[ATTEMPT] dbadmin:P@ssw0rd ... FAILED' },
  { t: 'out',    text: '[ATTEMPT] sysadmin:nexacorp123 ... FAILED' },
  { t: 'err',    text: '[BLOCKED] 429 — Rate limit exceeded. Trying zero-day...' },
  { t: 'warn',   text: '[*] Loading exploit: CVE-2024-3094 (OpenSSH backdoor)' },
  { t: 'good',   text: '[+] Payload injected. Waiting for response...' },
];

function TypingTerminal({ lines }) {
  const [shown, setShown] = useState([]);
  useEffect(() => {
    let i = 0;
    const iv = setInterval(() => {
      if (i < lines.length) { setShown(l => [...l, lines[i]]); i++; }
      else clearInterval(iv);
    }, 250);
    return () => clearInterval(iv);
  }, []);
  const colorMap = { prompt: '#00ff41', cmd: '#fff', out: '#94a3b8', warn: '#fbbf24', good: '#34d399', err: '#f87171' };
  return (
    <div className="terminal-body" style={{ maxHeight: 300, overflowY: 'auto' }}>
      {shown.map((ln, i) => <div key={i} style={{ color: colorMap[ln.t] }}>{ln.text}</div>)}
      {shown.length < lines.length && <span className="t-cursor" />}
    </div>
  );
}

export default function S04_PortScan() {
  return (
    <div style={{
      position: 'absolute', inset: 0,
      background: '#000',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      {/* Red ambient for danger */}
      <div style={{ position: 'absolute', top: '30%', left: '50%', transform: 'translate(-50%,-50%)', width: 600, height: 400, borderRadius: '50%', background: 'rgba(220,38,38,0.04)', filter: 'blur(100px)' }} />

      <div style={{ position: 'absolute', top: 24, left: 36, fontFamily: 'JetBrains Mono', fontSize: '0.68rem', color: 'rgba(255,255,255,0.2)', letterSpacing: 3 }}>
        ATTACK VECTOR: SSH BRUTE FORCE + ZERO-DAY EXPLOIT
      </div>

      <div style={{ display: 'flex', gap: 32, alignItems: 'flex-start', width: '86%', maxWidth: 1000 }}>

        {/* Terminal */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} style={{ flex: 1.4 }}>
          <div className="terminal-window">
            <div className="terminal-titlebar">
              <div className="t-dot red"/><div className="t-dot yellow"/><div className="t-dot green"/>
              <span className="t-label">hydra — credential attack · nexacorp.io</span>
            </div>
            <TypingTerminal lines={BRUTE_LINES} />
          </div>
        </motion.div>

        {/* Attack timeline sidebar */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, duration: 0.7 }}
          style={{ flex: 0.9, display: 'flex', flexDirection: 'column', gap: 14 }}
        >
          <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)', letterSpacing: 3, marginBottom: 8 }}>ATTACK PROGRESS</div>
          {[
            { label: 'Reconnaissance', done: true },
            { label: 'Port Scanning', done: true },
            { label: 'Credential Attack', active: true },
            { label: 'Zero-Day Exploit', pending: true },
            { label: 'Privilege Escalation', pending: true },
            { label: 'Data Exfiltration', pending: true },
          ].map((s, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{
                width: 10, height: 10, borderRadius: '50%', flexShrink: 0,
                background: s.done ? '#34d399' : s.active ? '#fbbf24' : 'rgba(255,255,255,0.12)',
                boxShadow: s.active ? '0 0 8px #fbbf24' : 'none',
              }} />
              <span style={{
                fontFamily: 'JetBrains Mono', fontSize: '0.78rem',
                color: s.done ? '#34d399' : s.active ? '#fbbf24' : 'rgba(255,255,255,0.25)',
              }}>{s.label}</span>
              {s.active && (
                <motion.span animate={{ opacity: [1, 0.3, 1] }} transition={{ repeat: Infinity, duration: 1 }}
                  style={{ fontSize: '0.65rem', color: '#fbbf24', fontFamily: 'JetBrains Mono' }}>IN PROGRESS</motion.span>
              )}
            </div>
          ))}

          <div style={{ marginTop: 20 }}>
            <span className="alert-badge critical">⚠ HIGH-RISK ACTIVITY</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
