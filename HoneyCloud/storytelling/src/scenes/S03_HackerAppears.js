import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const LINES = [
  { t: 'prompt', text: 'root@shadow-7:~# ' },
  { t: 'cmd',    text: 'nmap -sS -Pn -p 1-65535 app.nexacorp.io' },
  { t: 'out',    text: '' },
  { t: 'out',    text: 'Starting Nmap 7.94 ( https://nmap.org )' },
  { t: 'out',    text: 'Nmap scan report for app.nexacorp.io (18.212.44.17)' },
  { t: 'out',    text: 'Host is up (0.032s latency).' },
  { t: 'out',    text: '' },
  { t: 'out',    text: 'PORT      STATE    SERVICE     VERSION' },
  { t: 'warn',   text: '22/tcp    open     ssh         OpenSSH 8.4p1' },
  { t: 'warn',   text: '80/tcp    open     http        nginx 1.21.0' },
  { t: 'warn',   text: '443/tcp   open     https       nginx 1.21.0' },
  { t: 'warn',   text: '3306/tcp  open     mysql       MySQL 8.0.28' },
  { t: 'out',    text: '8443/tcp  filtered https-alt' },
  { t: 'out',    text: '' },
  { t: 'good',   text: '[+] Interesting services found: SSH, HTTP, MySQL' },
  { t: 'good',   text: '[+] Target identified. Proceeding with reconnaissance...' },
];

function TypingTerminal({ lines }) {
  const [shown, setShown] = useState([]);
  useEffect(() => {
    let i = 0;
    const iv = setInterval(() => {
      if (i < lines.length) { setShown(l => [...l, lines[i]]); i++; }
      else clearInterval(iv);
    }, 280);
    return () => clearInterval(iv);
  }, []);

  const colorMap = { prompt: '#00ff41', cmd: '#fff', out: '#6ee7b7', warn: '#fbbf24', good: '#34d399', err: '#f87171' };

  return (
    <div className="terminal-body" style={{ overflowY: 'auto', maxHeight: 340 }}>
      {shown.map((ln, i) => (
        <div key={i}>
          <span style={{ color: colorMap[ln.t] || '#fff' }}>
            {ln.t === 'prompt' ? ln.text : (ln.t === 'cmd' ? ln.text : ln.text)}
          </span>
        </div>
      ))}
      {shown.length < lines.length && <span className="t-cursor" />}
    </div>
  );
}

export default function S03_HackerAppears() {
  return (
    <div style={{
      position: 'absolute', inset: 0,
      background: 'radial-gradient(ellipse at 20% 50%, #0a0f0a 0%, #000 100%)',
      display: 'flex',
    }}>
      {/* Left: Attacker "room" atmosphere */}
      <div style={{ width: '38%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', borderRight: '1px solid rgba(0,255,65,0.08)' }}>
        {/* Atmospheric glow */}
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, rgba(0,255,65,0.06) 0%, transparent 70%)' }} />

        {/* Monitor glow silhouette */}
        <motion.div
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ repeat: Infinity, duration: 3 }}
          style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}
        >
          {/* Monitor */}
          <svg width="160" height="130" viewBox="0 0 160 130">
            <rect x="20" y="10" width="120" height="80" rx="6" fill="#0d1117" stroke="rgba(0,255,65,0.4)" strokeWidth="1.5"/>
            {/* Green scan lines on monitor */}
            {[20,30,40,50,60,70,80].map(y => (
              <line key={y} x1="28" x2="132" y1={y} y2={y} stroke="rgba(0,255,65,0.1)" strokeWidth="1"/>
            ))}
            <text x="80" y="55" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="10" fill="#00ff41">SCANNING...</text>
            {/* Stand */}
            <rect x="72" y="90" width="16" height="20" fill="#1a1a1a"/>
            <rect x="55" y="108" width="50" height="6" rx="3" fill="#1a1a1a"/>
          </svg>

          {/* Person silhouette */}
          <svg width="80" height="90" viewBox="0 0 80 90" style={{ display: 'block', margin: '0 auto' }}>
            {/* Head */}
            <circle cx="40" cy="18" r="14" fill="#111"/>
            {/* Body */}
            <path d="M20 40 Q20 30 40 30 Q60 30 60 40 L65 80 L15 80 Z" fill="#0d0d0d"/>
            {/* Hood outline */}
            <path d="M16 32 Q40 10 64 32" stroke="rgba(0,255,65,0.2)" strokeWidth="1" fill="none"/>
          </svg>

          <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.75rem', color: 'rgba(0,255,65,0.6)', letterSpacing: 3, marginTop: 12 }}>
            SHADOW-7
          </div>
          <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.65rem', color: 'rgba(255,255,255,0.2)', letterSpacing: 2, marginTop: 4 }}>
            UNKNOWN LOCATION
          </div>
        </motion.div>
      </div>

      {/* Right: Terminal output */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 40 }}>
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          style={{ width: '100%', maxWidth: 560 }}
        >
          <div className="terminal-window">
            <div className="terminal-titlebar">
              <div className="t-dot red"/><div className="t-dot yellow"/><div className="t-dot green"/>
              <span className="t-label">shadow7-kali — bash — 80×24</span>
            </div>
            <TypingTerminal lines={LINES} />
          </div>

          {/* Location tag */}
          <div style={{ marginTop: 16, display: 'flex', gap: 10, alignItems: 'center' }}>
            <span className="alert-badge critical">● THREAT ACTOR DETECTED</span>
            <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.7rem', color: 'rgba(255,255,255,0.2)' }}>TOR EXIT NODE · 91.108.4.x</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
