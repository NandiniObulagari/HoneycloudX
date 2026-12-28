import React from 'react';
import { motion } from 'framer-motion';

export default function S07_TrapSet() {
  const NODES = [
    { id: 'real-db',     x: 180, y: 80,  label: 'Real DB', color: '#3b82f6',  real: true  },
    { id: 'real-ssh',    x: 180, y: 200, label: 'Real SSH', color: '#3b82f6', real: true  },
    { id: 'honey-db',    x: 400, y: 80,  label: 'Decoy DB', color: '#d97706', real: false },
    { id: 'honey-ssh',   x: 400, y: 200, label: 'Decoy SSH', color:'#d97706', real: false },
  ];

  // Arrow positions
  const CX = 600; // canvas width
  const CY = 300;

  return (
    <div style={{
      position: 'absolute', inset: 0,
      background: '#000814',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <div style={{ position: 'absolute', top: 24, left: 36, fontFamily: 'JetBrains Mono', fontSize: '0.68rem', color: 'rgba(255,255,255,0.2)', letterSpacing: 3 }}>
        HONEYCLOUDX · TRANSPARENT REDIRECT LAYER
      </div>

      <div style={{ display: 'flex', gap: 60, alignItems: 'center', width: '90%', maxWidth: 1050 }}>

        {/* Left: attacker */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7 }}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 70, height: 70, borderRadius: 12,
            background: 'rgba(239,68,68,0.12)', border: '1.5px solid rgba(239,68,68,0.4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem',
          }}>💀</div>
          <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.72rem', color: '#ef4444', letterSpacing: 2, textAlign: 'center' }}>SHADOW-7</div>
          <span className="alert-badge critical" style={{ fontSize: '0.62rem' }}>ACTIVE</span>
        </motion.div>

        {/* Network schematic SVG */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.8 }} style={{ flex: 1 }}>
          <svg width="100%" viewBox="0 0 520 310" style={{ overflow: 'visible' }}>
            {/* Real server cluster label */}
            <text x="155" y="25" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="rgba(59,130,246,0.5)" letterSpacing="2">REAL INFRA</text>

            {/* Honeypot cluster label */}
            <text x="375" y="25" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="rgba(217,119,6,0.7)" letterSpacing="2">HONEYPOTS</text>

            {/* Redirect arrow — from midpoint (130,200) to honeypot-ssh (370,220) */}
            <defs>
              <marker id="arrow-r" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#d97706"/>
              </marker>
              <marker id="arrow-b" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="rgba(59,130,246,0.4)"/>
              </marker>
            </defs>

            {/* Dotted "expected" path to real servers (faded - this is blocked) */}
            <line x1="60" y1="155" x2="130" y2="95" stroke="rgba(239,68,68,0.2)" strokeWidth="1.5" strokeDasharray="4 6"/>
            <line x1="60" y1="155" x2="130" y2="215" stroke="rgba(239,68,68,0.2)" strokeWidth="1.5" strokeDasharray="4 6"/>
            <text x="85" y="120" fontFamily="JetBrains Mono" fontSize="7" fill="rgba(239,68,68,0.3)">blocked</text>

            {/* Redirect path — curves to honeypots */}
            <motion.path
              d="M 60 155 C 130 155, 200 280, 320 90"
              stroke="#d97706" strokeWidth="2" fill="none" strokeDasharray="6 8"
              markerEnd="url(#arrow-r)"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
              transition={{ delay: 0.8, duration: 1.5 }}
            />
            <motion.path
              d="M 60 155 C 130 200, 220 300, 320 220"
              stroke="#d97706" strokeWidth="2" fill="none" strokeDasharray="6 8"
              markerEnd="url(#arrow-r)"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
              transition={{ delay: 1.2, duration: 1.5 }}
            />

            {/* Real server nodes */}
            {[{ x: 130, y: 75, label: 'Real DB' }, { x: 130, y: 195, label: 'Real SSH' }].map(n => (
              <g key={n.label}>
                <rect x={n.x - 30} y={n.y - 22} width={60} height={44} rx="6" fill="rgba(59,130,246,0.08)" stroke="rgba(59,130,246,0.3)" strokeWidth="1"/>
                <text x={n.x} y={n.y - 4} textAnchor="middle" fontFamily="JetBrains Mono" fontSize="7.5" fill="#3b82f6">{n.label}</text>
                <text x={n.x} y={n.y + 10} textAnchor="middle" fontFamily="JetBrains Mono" fontSize="6" fill="rgba(59,130,246,0.5)">PROTECTED</text>
              </g>
            ))}

            {/* Honeypot nodes */}
            {[{ x: 360, y: 75, label: 'Decoy DB' }, { x: 360, y: 215, label: 'Decoy SSH' }].map(n => (
              <motion.g key={n.label} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                <rect x={n.x - 32} y={n.y - 22} width={64} height={44} rx="6"
                  fill="rgba(217,119,6,0.1)" stroke="rgba(217,119,6,0.5)" strokeWidth="1.5"/>
                <text x={n.x} y={n.y - 4} textAnchor="middle" fontFamily="JetBrains Mono" fontSize="7.5" fill="#d97706">{n.label}</text>
                <text x={n.x} y={n.y + 10} textAnchor="middle" fontFamily="JetBrains Mono" fontSize="6" fill="rgba(217,119,6,0.6)">HONEYPOT</text>
              </motion.g>
            ))}

            {/* Attacker node */}
            <rect x="20" y="133" width="40" height="44" rx="6" fill="rgba(239,68,68,0.1)" stroke="rgba(239,68,68,0.4)" strokeWidth="1.5"/>
            <text x="40" y="151" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="7" fill="#ef4444">SHADOW</text>
            <text x="40" y="163" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="7" fill="#ef4444">-7</text>

            {/* Redirect label */}
            <motion.text x="210" y="280" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="8" fill="#d97706"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}>
              ← TRANSPARENT REDIRECT — attacker unaware →
            </motion.text>
          </svg>
        </motion.div>
      </div>
    </div>
  );
}
