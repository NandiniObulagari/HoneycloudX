import React from 'react';
import { motion } from 'framer-motion';

function IncidentReport() {
  return (
    <div style={{ fontFamily: 'Inter, sans-serif', height: '100%', overflow: 'hidden' }}>
      {/* Header */}
      <div style={{ background: '#1e1b4b', padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 28, height: 28, borderRadius: 6, background: 'linear-gradient(135deg, #4f46e5, #7c3aed)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ color: '#fff', fontWeight: 700, fontSize: 12 }}>H</span>
          </div>
          <span style={{ color: '#e0e7ff', fontWeight: 700, fontSize: '0.95rem' }}>HoneyCloud-X · Incident Report</span>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <div style={{ background: '#ef4444', color: '#fff', padding: '4px 10px', borderRadius: 4, fontSize: '0.72rem', fontWeight: 700 }}>CRITICAL</div>
          <div style={{ background: 'rgba(255,255,255,0.1)', color: '#a5b4fc', padding: '4px 10px', borderRadius: 4, fontSize: '0.72rem' }}>INC-2026-0331-089</div>
        </div>
      </div>

      {/* Body */}
      <div style={{ background: '#0f0f23', padding: '20px 24px', height: 'calc(100% - 60px)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
          <tbody>
            {[
              ['Threat Actor',     'APT-Gamma (SHADOW-7)',                '#c4b5fd'],
              ['Risk Score',       '97 / 100 · CRITICAL',                '#f87171'],
              ['Attack Vector',    'CVE-2024-3094 · SSH Zero-Day',        '#fbbf24'],
              ['Source IPs',       '7 nodes · 5 countries (TOR exit)',    '#94a3b8'],
              ['TTPs',             'T1078, T1190, T1048 (MITRE ATT&CK)', '#94a3b8'],
              ['Data Accessed',    'Honeypot /var/lib/mysql/ (synthetic)','#34d399'],
              ['Production Data',  'NO EXPOSURE — zero records leaked',  '#34d399'],
              ['Session Duration', '00:11:24',                            '#94a3b8'],
              ['Recommendation',   'Block ASN / submit IoCs to FS-ISAC',  '#f59e0b'],
            ].map(([k, v, c]) => (
              <tr key={k} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                <td style={{ padding: '9px 0', color: '#64748b', width: '38%', fontFamily: 'JetBrains Mono', fontSize: '0.72rem' }}>{k}</td>
                <td style={{ padding: '9px 0', color: c, fontFamily: 'JetBrains Mono', fontSize: '0.72rem' }}>{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function S11_AlertDefender() {
  return (
    <div style={{
      position: 'absolute', inset: 0,
      background: 'linear-gradient(135deg, #020814 0%, #000 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 60% 50%, rgba(59,130,246,0.07) 0%, transparent 60%)' }} />

      <div style={{ display: 'flex', gap: 50, width: '90%', maxWidth: 1060, alignItems: 'center' }}>

        {/* Defender getting the alert */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}
          style={{ flex: 0.65, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>

          {/* Alex avatar */}
          <div style={{ position: 'relative' }}>
            <svg width="100" height="110" viewBox="0 0 100 110">
              {/* Glow behind */}
              <circle cx="50" cy="45" r="35" fill="rgba(59,130,246,0.08)"/>
              {/* Head */}
              <circle cx="50" cy="28" r="16" fill="#1e3a5f"/>
              {/* Body */}
              <path d="M22 55 Q22 45 50 45 Q78 45 78 55 L82 100 L18 100 Z" fill="#1e3a5f"/>
              {/* Security badge */}
              <rect x="36" y="62" width="14" height="10" rx="2" fill="#3b82f6" opacity="0.9"/>
              <text x="43" y="70" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="5" fill="#fff">NOC</text>
            </svg>

            {/* Alert notification bubble */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.7, type: 'spring' }}
              style={{
                position: 'absolute', top: -10, right: -20,
                background: '#ef4444', color: '#fff', borderRadius: '50%',
                width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'JetBrains Mono', fontSize: '0.65rem', fontWeight: 700,
                boxShadow: '0 0 12px #ef4444',
              }}>
              1
            </motion.div>
          </div>

          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.78rem', color: '#3b82f6', letterSpacing: 2 }}>ALEX CHEN</div>
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.62rem', color: 'rgba(255,255,255,0.25)', letterSpacing: 2, marginTop: 3 }}>SECURITY ENGINEER</div>
          </div>

          {/* Push notification */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            style={{ width: '100%', padding: '14px 16px', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.35)', borderRadius: 8 }}
          >
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.68rem', color: '#f87171', marginBottom: 6, letterSpacing: 1 }}>
              ⚡ CRITICAL ALERT · 02:51:24
            </div>
            <div style={{ fontFamily: 'Inter', fontSize: '0.82rem', color: '#e2e8f0', lineHeight: 1.5 }}>
              APT-Gamma contained in honeypot subnet.<br/>
              Risk Score: 97/100. Zero production exposure.<br/>
              <strong style={{ color: '#34d399' }}>Real infrastructure: SECURE ✓</strong>
            </div>
          </motion.div>
        </motion.div>

        {/* Incident report mock app */}
        <motion.div
          initial={{ opacity: 0, x: 30, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          style={{ flex: 1.2, borderRadius: 10, overflow: 'hidden', height: 360, boxShadow: '0 30px 80px rgba(0,0,0,0.7)', border: '1px solid rgba(79,70,229,0.3)' }}
        >
          <IncidentReport />
        </motion.div>
      </div>
    </div>
  );
}
