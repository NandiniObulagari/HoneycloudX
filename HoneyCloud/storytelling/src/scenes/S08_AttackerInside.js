import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const HACKER_LINES = [
  { t: 'good', text: '[+] Login successful — root@db.nexacorp.io' },
  { t: 'out',  text: 'Welcome to Ubuntu 22.04.3 LTS' },
  { t: 'out',  text: 'Last login: Mon Mar 30 18:22:01 2026 from 10.0.0.5' },
  { t: 'out',  text: '' },
  { t: 'prompt', text: 'root@db-prod:~# ' },
  { t: 'cmd',   text: 'ls /var/lib/mysql/' },
  { t: 'out',   text: 'nexacorp_users.db  transactions.db  accounts.db' },
  { t: 'prompt', text: 'root@db-prod:~# ' },
  { t: 'cmd',   text: 'mysqldump -u root nexacorp_users > /tmp/dump.sql' },
  { t: 'out',   text: 'Dumping table: users (50218 rows)...' },
  { t: 'out',   text: '[=========>] 100% complete' },
  { t: 'good',  text: '[+] 50,218 user records exfiltrated!' },
];

const HON_LOG = [
  '[REC] 02:51:12 — LOGIN: root · src 91.108.4.233',
  '[REC] 02:51:13 — CMD: ls /var/lib/mysql/',
  '[REC] 02:51:15 — CMD: mysqldump nexacorp_users',
  '[REC] 02:51:18 — FILE: /tmp/dump.sql created (2.1MB)',
  '[REC] 02:51:20 — NET: outbound to 91.108.4.10:4444',
  '[REC] 02:51:22 — TPT: data exfiltration via SSH tunnel',
  '[ENGINE] Behavioral hash: 7f3a9c2b · recording...',
];

function TypingLines({ lines, delay = 300 }) {
  const [shown, setShown] = useState([]);
  useEffect(() => {
    let i = 0;
    const iv = setInterval(() => {
      if (i < lines.length) { setShown(l => [...l, lines[i]]); i++; }
      else clearInterval(iv);
    }, delay);
    return () => clearInterval(iv);
  }, []);
  const cm = { prompt: '#00ff41', cmd: '#fff', out: '#94a3b8', good: '#34d399', err: '#f87171', warn: '#fbbf24' };
  return (
    <div className="terminal-body" style={{ maxHeight: 240, overflowY: 'auto' }}>
      {shown.map((ln, i) => {
        const text = typeof ln === 'object' ? (ln.text ?? '') : ln;
        const color = typeof ln === 'object' ? (cm[ln.t] || '#fff') : '#94a3b8';
        return <div key={i} style={{ color }}>{text}</div>;
      })}
      {shown.length < lines.length && <span className="t-cursor" />}
    </div>
  );
}

export default function S08_AttackerInside() {
  return (
    <div style={{
      position: 'absolute', inset: 0,
      background: '#000',
      display: 'grid', gridTemplateColumns: '1fr 1fr',
    }}>
      {/* Left half — hacker terminal */}
      <div style={{
        background: 'radial-gradient(ellipse at center, #050f05 0%, #000 100%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        padding: 40, borderRight: '1px solid rgba(0,255,65,0.08)',
      }}>
        <div style={{ width: '100%' }}>
          <div style={{ marginBottom: 12 }}>
            <span className="alert-badge warning" style={{ fontSize: '0.65rem' }}>⚠ SHADOW-7 BELIEVES BREACH IS COMPLETE</span>
          </div>
          <div className="terminal-window">
            <div className="terminal-titlebar">
              <div className="t-dot red"/><div className="t-dot yellow"/><div className="t-dot green"/>
              <span className="t-label">shadow7-kali — ssh root@db.nexacorp.io</span>
            </div>
            <TypingLines lines={HACKER_LINES} delay={320} />
          </div>
          <div style={{ marginTop: 14, fontFamily: 'JetBrains Mono', fontSize: '0.7rem', color: 'rgba(0,255,65,0.4)', letterSpacing: 1 }}>
            — Attacker's perspective —
          </div>
        </div>
      </div>

      {/* Right half — HoneyCloud capturing everything */}
      <div style={{
        background: 'radial-gradient(ellipse at center, #020814 0%, #000 100%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        padding: 40,
      }}>
        <div style={{ width: '100%' }}>
          <div style={{ marginBottom: 12, display: 'flex', gap: 10, alignItems: 'center' }}>
            <span className="alert-badge info" style={{ fontSize: '0.65rem' }}>● HONEYCLOUDX RECORDING</span>
          </div>

          {/* HoneyCloud log */}
          <div className="terminal-window" style={{ borderColor: 'rgba(59,130,246,0.2)' }}>
            <div className="terminal-titlebar">
              <div className="t-dot red"/><div className="t-dot yellow"/><div className="t-dot green"/>
              <span className="t-label">honeycloudx.log — session capture · LIVE</span>
            </div>
            <div className="terminal-body" style={{ maxHeight: 240 }}>
              {HON_LOG.map((ln, i) => (
                <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.4 }}
                  style={{ color: ln.startsWith('[ENGINE]') ? '#8b5cf6' : '#3b82f6', marginBottom: 2 }}>
                  {ln}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Key metric */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3 }}
            style={{ marginTop: 16, padding: '14px 18px', background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.25)', borderRadius: 8 }}>
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.72rem', color: '#a78bfa', lineHeight: 1.7 }}>
              All data in this session is <strong style={{ color: '#c4b5fd' }}>synthetic</strong>.<br />
              The "50,218 user records" are <strong style={{ color: '#c4b5fd' }}>fabricated data</strong>.<br />
              Real production DB: <strong style={{ color: '#34d399' }}>completely untouched ✓</strong>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
