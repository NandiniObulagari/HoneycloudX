import React from 'react';
import { motion } from 'framer-motion';

const SEQUENCE = [
  { step: 'Reconnaissance', detail: 'Port scan — 65535 ports', score: 15 },
  { step: 'Initial Access', detail: 'CVE-2024-3094 exploit', score: 55 },
  { step: 'Privilege Escalation', detail: 'root shell obtained', score: 72 },
  { step: 'Discovery', detail: 'ls /var/lib/mysql → 3 databases', score: 79 },
  { step: 'Exfiltration', detail: 'mysqldump → SSH tunnel → 91.108.4.10', score: 97 },
];

const FINGERPRINT = [
  { key: 'Attack Vector', val: 'SSH zero-day (CVE-2024-3094)' },
  { key: 'TTPs',          val: 'Recon → Access → Escalate → Exfil' },
  { key: 'Behavior Hash', val: '7f3a9c2b-d4e1-48f2' },
  { key: 'Risk Score',    val: '97 / 100' },
  { key: 'MITRE ATT&CK',  val: 'T1078, T1190, T1048' },
];

export default function S09_IntelCapture() {
  return (
    <div style={{
      position: 'absolute', inset: 0,
      background: 'linear-gradient(135deg, #020010 0%, #000 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, rgba(139,92,246,0.1) 0%, transparent 65%)' }} />

      <div style={{ position: 'absolute', top: 24, left: 36, fontFamily: 'JetBrains Mono', fontSize: '0.68rem', color: 'rgba(139,92,246,0.6)', letterSpacing: 3 }}>
        AI ANALYSIS ENGINE · BEHAVIORAL FINGERPRINTING
      </div>

      <div style={{ display: 'flex', gap: 40, width: '88%', maxWidth: 1050, alignItems: 'flex-start' }}>

        {/* Attack chain timeline */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} style={{ flex: 1 }}>
          <h3 style={{ fontFamily: 'Inter', fontWeight: 700, fontSize: '1.1rem', color: '#e2e8f0', marginBottom: 20 }}>
            Attack Sequence Timeline
          </h3>
          <div style={{ position: 'relative', paddingLeft: 24 }}>
            {/* Vertical line */}
            <div style={{ position: 'absolute', left: 8, top: 0, bottom: 0, width: 2, background: 'linear-gradient(to bottom, #8b5cf6, rgba(139,92,246,0.1))' }} />

            {SEQUENCE.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.25 }}
                style={{ marginBottom: 22, position: 'relative' }}
              >
                {/* Timeline dot */}
                <div style={{
                  position: 'absolute', left: -20, top: 4,
                  width: 10, height: 10, borderRadius: '50%',
                  background: '#8b5cf6', boxShadow: '0 0 8px #8b5cf6',
                }}/>

                <div style={{ fontFamily: 'Inter', fontWeight: 600, fontSize: '0.9rem', color: '#c4b5fd' }}>{s.step}</div>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.72rem', color: '#64748b', marginTop: 2 }}>{s.detail}</div>

                {/* Score progress */}
                <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ flex: 1, height: 4, background: 'rgba(255,255,255,0.07)', borderRadius: 2, overflow: 'hidden' }}>
                    <motion.div initial={{ width: 0 }} animate={{ width: `${s.score}%` }} transition={{ delay: i * 0.25 + 0.2, duration: 0.8 }}
                      style={{ height: '100%', borderRadius: 2, background: s.score > 80 ? '#ef4444' : s.score > 50 ? '#f59e0b' : '#8b5cf6' }}
                    />
                  </div>
                  <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.65rem', color: s.score > 80 ? '#f87171' : '#a78bfa', width: 28 }}>{s.score}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Fingerprint card */}
        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5, duration: 0.7 }} style={{ flex: 0.9 }}>
          <div style={{
            background: 'rgba(139,92,246,0.06)', border: '1px solid rgba(139,92,246,0.25)',
            borderRadius: 10, padding: 24,
          }}>
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.68rem', letterSpacing: 3, color: '#8b5cf6', marginBottom: 16 }}>
              THREAT FINGERPRINT GENERATED
            </div>

            {FINGERPRINT.map((f, i) => (
              <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 + i * 0.2 }}
                style={{ padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', gap: 12, justifyContent: 'space-between' }}>
                <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.72rem', color: '#64748b', flexShrink: 0 }}>{f.key}</span>
                <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.72rem', color: f.key === 'Risk Score' ? '#f87171' : '#a78bfa', textAlign: 'right' }}>{f.val}</span>
              </motion.div>
            ))}

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}
              style={{ marginTop: 20 }}>
              <span className="alert-badge critical">RISK SCORE: 97 · CRITICAL</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
