import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

// Floating binary rain particles
function BinaryRain() {
  const cols = Array.from({ length: 20 }, (_, i) => i);
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', opacity: 0.12 }}>
      {cols.map(i => (
        <div key={i} style={{
          position: 'absolute',
          left: `${(i / 20) * 100}%`,
          top: 0,
          fontFamily: 'JetBrains Mono',
          fontSize: '0.7rem',
          color: '#fff',
          writingMode: 'vertical-rl',
          animation: `float-up ${4 + (i % 4)}s linear infinite`,
          animationDelay: `${(i * 0.3) % 3}s`,
          whiteSpace: 'nowrap',
          letterSpacing: 8,
        }}>
          {Array.from({ length: 25 }, () => Math.random() > 0.5 ? '1' : '0').join('')}
        </div>
      ))}
    </div>
  );
}

export default function S01_OpeningTitle() {
  const [show, setShow] = useState(false);
  useEffect(() => { const t = setTimeout(() => setShow(true), 200); return () => clearTimeout(t); }, []);

  return (
    <div style={{
      position: 'absolute', inset: 0,
      background: 'radial-gradient(ellipse at center, #050d1a 0%, #000 100%)',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
    }}>
      <BinaryRain />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: show ? 1 : 0, y: show ? 0 : 30 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        style={{ textAlign: 'center', zIndex: 10 }}
      >
        {/* Glowing shield icon in SVG */}
        <svg width="72" height="72" viewBox="0 0 72 72" fill="none" style={{ marginBottom: 28 }}>
          <motion.path
            d="M36 8 L60 18 L60 38 C60 52 48 62 36 66 C24 62 12 52 12 38 L12 18 Z"
            stroke="rgba(59,130,246,0.6)" strokeWidth="2" fill="rgba(59,130,246,0.08)"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 0.5 }}
          />
          <motion.path
            d="M28 36 L33 41 L44 30"
            stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
            fill="none"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
            transition={{ duration: 0.8, delay: 2.2 }}
          />
        </svg>

        <div style={{
          fontFamily: 'JetBrains Mono', fontSize: '0.72rem',
          letterSpacing: '6px', color: 'rgba(255,255,255,0.3)',
          marginBottom: 16, textTransform: 'uppercase',
        }}>
          A CYBERSECURITY SYSTEM STORY
        </div>

        <h1 style={{
          fontFamily: 'Orbitron', fontWeight: 700,
          fontSize: '3.5rem', letterSpacing: '6px',
          background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #06b6d4 100%)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          marginBottom: 16,
        }}>
          HONEYCLOUD-X
        </h1>

        <div style={{
          fontFamily: 'Inter', fontSize: '1.1rem',
          color: 'rgba(255,255,255,0.45)', fontStyle: 'italic',
          letterSpacing: '2px',
        }}>
          from reactive defense to proactive intelligence
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 1 }}
          style={{ marginTop: 60, color: 'rgba(255,255,255,0.15)', fontSize: '0.8rem', letterSpacing: 2 }}
        >
          — TAP ANYWHERE TO BEGIN —
        </motion.div>
      </motion.div>
    </div>
  );
}
