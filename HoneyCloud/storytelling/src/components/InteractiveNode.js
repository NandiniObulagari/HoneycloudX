import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Server, Shield, User, Skull, BrainCircuit, Activity, Database, Radar, Wifi } from 'lucide-react';

const TYPE_CONFIG = {
  server:        { Icon: Server,      color: '#3b82f6', bg: 'rgba(59,130,246,0.1)',   border: 'rgba(59,130,246,0.35)' },
  user:          { Icon: User,        color: '#94a3b8', bg: 'rgba(148,163,184,0.08)', border: 'rgba(148,163,184,0.2)' },
  firewall:      { Icon: Shield,      color: '#0ea5e9', bg: 'rgba(14,165,233,0.1)',   border: 'rgba(14,165,233,0.35)' },
  attacker:      { Icon: Skull,       color: '#ef4444', bg: 'rgba(239,68,68,0.1)',    border: 'rgba(239,68,68,0.4)'  },
  'honeypot-ssh':{ Icon: Wifi,        color: '#f59e0b', bg: 'rgba(245,158,11,0.1)',   border: 'rgba(245,158,11,0.4)' },
  'honeypot-db': { Icon: Database,    color: '#f59e0b', bg: 'rgba(245,158,11,0.1)',   border: 'rgba(245,158,11,0.4)' },
  'ai-brain':    { Icon: BrainCircuit,color: '#8b5cf6', bg: 'rgba(139,92,246,0.1)',   border: 'rgba(139,92,246,0.4)' },
  'alert-system':{ Icon: Activity,    color: '#f43f5e', bg: 'rgba(244,63,94,0.1)',    border: 'rgba(244,63,94,0.4)'  },
  dashboard:     { Icon: Radar,       color: '#10b981', bg: 'rgba(16,185,129,0.1)',   border: 'rgba(16,185,129,0.35)'},
};

export default function InteractiveNode({ id, type, label, x, y, isVisible, isAttacker, isHoneypot }) {
  const cfg = TYPE_CONFIG[type] || TYPE_CONFIG.server;
  const { Icon, color, bg, border } = cfg;

  const SIZE = 64;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key={id}
          initial={{ opacity: 0, scale: 0.4 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.3 }}
          transition={{ type: 'spring', damping: 18, stiffness: 120 }}
          style={{
            position: 'absolute',
            left: `calc(50% + ${x}px)`,
            top:  `calc(50% + ${y}px)`,
            transform: `translate(-50%, -50%)`,
            width: SIZE,
            height: SIZE,
            borderRadius: 14,
            backgroundColor: bg,
            border: `1.5px solid ${border}`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color,
            zIndex: isAttacker ? 12 : 8,
            cursor: 'default',
          }}
        >
          {/* Subtle pulse ring for honeypots and attacker nodes */}
          {(isHoneypot || isAttacker) && (
            <motion.div
              animate={{ scale: [1, 1.6, 1], opacity: [0.4, 0, 0.4] }}
              transition={{ repeat: Infinity, duration: isAttacker ? 1.4 : 2.5, ease: 'easeOut' }}
              style={{
                position: 'absolute',
                width: SIZE,
                height: SIZE,
                borderRadius: 14,
                border: `1.5px solid ${color}`,
                pointerEvents: 'none',
              }}
            />
          )}

          <Icon size={26} strokeWidth={1.5} />

          {/* Label tag below node */}
          <div style={{
            position: 'absolute',
            bottom: -30,
            width: 130,
            textAlign: 'center',
            color: '#94a3b8',
            fontSize: '0.72rem',
            fontFamily: 'monospace',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            pointerEvents: 'none',
          }}>
            {label}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
