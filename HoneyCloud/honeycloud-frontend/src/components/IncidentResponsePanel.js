import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, Crosshair, ShieldCheck, Zap, Activity, CheckCircle, Target, ShieldBan } from 'lucide-react';
import { INCIDENT_STATUS } from '../utils/IncidentEngine';

export default function IncidentResponsePanel({ incidents }) {
  
  if (!incidents || incidents.length === 0) {
    return (
      <div className="glass-panel" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '16px', borderBottom: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <ShieldCheck size={18} color="var(--neon-green)" />
          <h2 style={{ fontSize: '1rem', color: 'var(--neon-green)', margin: 0 }}>INCIDENT LIFECYCLE MANAGEMENT</h2>
        </div>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#555', fontFamily: 'monospace', fontSize: '0.8rem' }}>
          No Active Incidents Detected.
        </div>
      </div>
    );
  }

  const activeIncidents = incidents.filter(i => i.status !== INCIDENT_STATUS.RESOLVED);
  const resolvedCount = incidents.length - activeIncidents.length;

  const getStatusColor = (status) => {
    switch (status) {
      case INCIDENT_STATUS.OPEN: return 'var(--neon-red)';
      case INCIDENT_STATUS.CONTAINED: return 'var(--neon-orange)';
      case INCIDENT_STATUS.ERADICATED: return 'var(--neon-purple)';
      case INCIDENT_STATUS.RESOLVED: return 'var(--neon-green)';
      default: return '#fff';
    }
  };

  const getStatusIcon = (status) => {
      switch (status) {
        case INCIDENT_STATUS.OPEN: return <Target size={14} color="var(--neon-red)" />;
        case INCIDENT_STATUS.CONTAINED: return <ShieldAlert size={14} color="var(--neon-orange)" />;
        case INCIDENT_STATUS.ERADICATED: return <ShieldBan size={14} color="var(--neon-purple)" />;
        case INCIDENT_STATUS.RESOLVED: return <CheckCircle size={14} color="var(--neon-green)" />;
        default: return <Activity size={14} />;
      }
  };

  return (
    <div className="glass-panel" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '16px', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ fontSize: '1rem', color: '#e2e8f0', display: 'flex', alignItems: 'center', gap: '8px', margin: 0 }}>
          <ShieldAlert size={18} color="var(--neon-red)" /> INCIDENT LIFECYCLE MANAGEMENT
        </h2>
        <div style={{ display: 'flex', gap: '8px' }}>
            <span style={{ fontSize: '0.75rem', background: 'rgba(255,0,0,0.1)', color: 'var(--neon-red)', padding: '4px 8px', borderRadius: '4px', fontFamily: 'Orbitron' }}>
            {activeIncidents.length} IN-PROGRESS
            </span>
            <span style={{ fontSize: '0.75rem', background: 'rgba(0,255,0,0.1)', color: 'var(--neon-green)', padding: '4px 8px', borderRadius: '4px', fontFamily: 'Orbitron' }}>
            {resolvedCount} RESOLVED
            </span>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <AnimatePresence>
          {incidents.slice(0, 5).map((inc) => {
            const isCritical = inc.severity === 'CRITICAL';
            const statusColor = getStatusColor(inc.status);
            
            return (
              <motion.div
                key={inc.incident_name}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                style={{
                  border: `1px solid ${isCritical ? 'rgba(255,0,0,0.4)' : 'rgba(255,165,0,0.3)'}`,
                  background: isCritical ? 'rgba(255,0,0,0.05)' : 'rgba(255,165,0,0.05)',
                  borderRadius: '6px',
                  padding: '16px',
                  display: 'flex', 
                  flexDirection: 'column',
                  gap: '12px'
                }}
              >
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <Crosshair size={16} color={isCritical ? 'var(--neon-red)' : 'var(--neon-orange)'} />
                      <strong style={{ color: '#fff', fontSize: '1rem', fontFamily: 'Orbitron' }}>INCIDENT: {inc.incident_name}</strong>
                      <span style={{ 
                        fontSize: '0.65rem', padding: '2px 6px', borderRadius: '12px', 
                        background: isCritical ? 'var(--neon-red)' : 'var(--neon-orange)', 
                        color: '#000', fontWeight: 'bold' 
                      }}>
                        {inc.severity}
                      </span>
                      <span style={{ 
                        fontSize: '0.65rem', padding: '2px 6px', borderRadius: '12px', 
                        border: `1px solid ${statusColor}`, 
                        color: statusColor, fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '4px'
                      }}>
                        {getStatusIcon(inc.status)} {inc.status}
                      </span>
                    </div>
                    <div style={{ color: '#aaa', fontSize: '0.8rem', fontFamily: 'monospace' }}>
                      Type: {inc.attack_type} • IPs Tracked: {inc.ip_count} • Score: {inc.threat_score}/100 • Future Risk: {inc.future_risk}
                    </div>
                  </div>
                </div>

                {/* Grid Layout for details */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    {/* Actions Taken Log */}
                    <div style={{ background: 'rgba(0,0,0,0.2)', padding: '10px', borderRadius: '4px', minHeight: '80px', maxHeight: '120px', overflowY: 'auto' }}>
                        <div style={{ fontSize: '0.7rem', color: '#888', marginBottom: '4px', fontFamily: 'monospace' }}>LIFECYCLE ORCHESTRATION LOG</div>
                        {inc.actions_taken.length === 0 ? (
                            <div style={{ color: '#555', fontSize: '0.75rem', fontFamily: 'monospace' }}>Awaiting initial triage...</div>
                        ) : (
                            inc.actions_taken.map((log, idx) => (
                                <motion.div 
                                    key={idx}
                                    initial={{ opacity: 0, x: -5 }} animate={{ opacity: 1, x: 0 }}
                                    style={{ fontSize: '0.75rem', fontFamily: 'monospace', color: '#ccc', marginBottom: '4px' }}
                                >
                                    {log}
                                </motion.div>
                            ))
                        )}
                    </div>

                    {/* AI Insight */}
                    <div style={{ 
                    background: 'rgba(99, 102, 241, 0.1)', borderLeft: '3px solid #6366f1', 
                    padding: '10px 14px', borderRadius: '0 4px 4px 0', fontSize: '0.85rem' 
                    }}>
                    <div style={{ color: '#818cf8', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                        <Zap size={14} /> AI CO-PILOT ANALYSIS
                    </div>
                    <div style={{ color: '#e2e8f0', lineHeight: 1.4, fontSize: '0.8rem' }}>{inc.analysis}</div>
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
