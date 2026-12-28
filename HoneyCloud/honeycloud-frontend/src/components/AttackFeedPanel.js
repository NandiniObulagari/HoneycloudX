import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, AlertTriangle, Info, Terminal, Users } from 'lucide-react';

export default function AttackFeedPanel({ attacks }) {
  const getIcon = (risk) => {
    switch(risk) {
      case 'Critical': return <ShieldAlert className="w-5 h-5 text-red-500" color="var(--neon-red)" />;
      case 'High': return <AlertTriangle className="w-5 h-5 text-orange-500" color="var(--neon-orange)" />;
      case 'Medium': return <Terminal className="w-5 h-5 text-yellow-500" color="var(--neon-purple)" />;
      default: return <Info className="w-5 h-5 text-blue-500" color="var(--neon-cyan)" />;
    }
  };

  const getStyle = (risk) => {
    if (risk === 'Critical') return { borderLeft: '4px solid var(--neon-red)', background: 'rgba(255,0,60,0.05)' };
    if (risk === 'High') return { borderLeft: '4px solid var(--neon-orange)', background: 'rgba(255,170,0,0.05)' };
    return { borderLeft: '4px solid var(--neon-cyan)' };
  };

  return (
    <div className="glass-panel" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '16px', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ fontSize: '1rem', color: 'var(--neon-cyan)', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Terminal size={18} /> INTRUSION LOG
        </h2>
        <span style={{ fontSize: '0.8rem', background: 'rgba(0,240,255,0.1)', padding: '4px 8px', borderRadius: '4px' }}>
          LIVE FEED
        </span>
      </div>
      
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <AnimatePresence>
          {attacks.map((attack) => (
            <motion.div
              key={attack.id}
              initial={{ opacity: 0, x: -20, height: 0 }}
              animate={{ opacity: 1, x: 0, height: 'auto' }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              style={{
                ...getStyle(attack.risk),
                padding: '12px',
                borderRadius: '4px',
                display: 'flex',
                gap: '12px',
                alignItems: 'center',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
              }}
            >
              <div>{getIcon(attack.risk)}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <strong style={{ fontSize: '0.85rem', color: '#fff' }}>{attack.type}</strong>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.7rem', color: '#aaa' }}>{new Date(attack.timestamp).toLocaleTimeString()}</div>
                  </div>
                </div>
                <div style={{ fontSize: '0.75rem', color: '#888', marginTop: '4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span><span style={{ color: 'var(--neon-cyan)' }}>{attack.sourceIp}</span> {'->'} {attack.targetIp} [{attack.prot}]</span>
                  
                  {/* Show Actor ID if clustered */}
                  {attack.actorId && (
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px', background: attack.isCoordinated ? 'rgba(176,38,255,0.2)' : 'transparent', color: attack.isCoordinated ? 'var(--neon-purple)' : '#666', padding: '2px 6px', borderRadius: '4px', fontSize: '0.7rem'}}>
                          {attack.isCoordinated && <Users size={10} />}
                          {attack.actorId}
                      </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {attacks.length === 0 && (
          <div style={{ textAlign: 'center', color: '#555', marginTop: '20px', fontFamily: 'monospace' }}>
            Listening on Honeypot Interfaces...
          </div>
        )}
      </div>
    </div>
  );
}
