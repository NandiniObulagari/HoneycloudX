import React from 'react';
import { Users, ServerCrash, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ThreatClusters({ clusters }) {
  if (!clusters || clusters.length === 0) {
    return (
      <div className="glass-panel" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '16px', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: '1rem', color: 'var(--neon-purple)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Layers size={18} /> THREAT PROFILING
          </h2>
        </div>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#555', fontFamily: 'monospace', fontSize: '0.8rem', textAlign: 'center' }}>
          Awaiting Behavioral Signatures...<br/>Zero Threat Actor IDs assigned.
        </div>
      </div>
    );
  }

  return (
    <div className="glass-panel" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '16px', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ fontSize: '1rem', color: 'var(--neon-purple)', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Layers size={18} /> THREAT PROFILING
        </h2>
        <span style={{ fontSize: '0.8rem', background: 'rgba(176,38,255,0.1)', color: 'var(--neon-purple)', padding: '4px 8px', borderRadius: '4px' }}>
          {clusters.length} ACTIVE CLUSTERS
        </span>
      </div>
      
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <AnimatePresence>
          {clusters.map((cluster) => {
            const isSevere = cluster.risk === 'Critical' || cluster.risk === 'High';
            return (
              <motion.div
                key={cluster.actorId}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                style={{
                  border: `1px solid ${isSevere ? 'rgba(255,0,60,0.3)' : 'rgba(176,38,255,0.3)'}`,
                  background: isSevere ? 'rgba(255,0,60,0.05)' : 'rgba(176,38,255,0.05)',
                  padding: '12px',
                  borderRadius: '6px',
                  position: 'relative'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Users size={16} color={isSevere ? 'var(--neon-red)' : 'var(--neon-purple)'} />
                    <strong style={{ color: '#fff', fontSize: '0.9rem', fontFamily: 'Orbitron' }}>{cluster.actorId}</strong>
                  </div>
                  <span style={{ color: isSevere ? 'var(--neon-red)' : 'var(--neon-orange)', fontSize: '0.75rem', fontFamily: 'monospace' }}>
                    {cluster.behavior} [Port {cluster.port}]
                  </span>
                </div>
                
                <div style={{ fontSize: '0.8rem', color: '#aaa', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: 'var(--neon-cyan)', marginBottom: '4px' }}>
                      <ServerCrash size={12} style={{ display: 'inline', marginRight: '4px' }}/>
                      {cluster.totalIps} Unique IPs detected
                    </div>
                    <div style={{ fontSize: '0.7rem', display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                      {cluster.ipList.map(ip => (
                        <span key={ip} style={{ background: 'rgba(255,255,255,0.1)', padding: '2px 4px', borderRadius: '2px' }}>{ip}</span>
                      ))}
                      {cluster.totalIps > 10 && <span>...</span>}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
