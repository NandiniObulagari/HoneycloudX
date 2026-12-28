import React from 'react';
import { motion } from 'framer-motion';

function NexaCorpApp() {
  return (
    <div style={{ background: '#fff', height: '100%', fontFamily: 'Inter, sans-serif', overflow: 'hidden' }}>
      {/* Nav */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 40px', height: 64,
        borderBottom: '1px solid #e5e7eb', background: '#fff',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg, #1d4ed8, #7c3aed)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ color: '#fff', fontWeight: 700, fontSize: 14 }}>N</span>
          </div>
          <span style={{ fontWeight: 700, fontSize: '1.1rem', color: '#111827', letterSpacing: '-0.5px' }}>NexaCorp</span>
          <span style={{ fontSize: '0.75rem', color: '#6b7280', borderLeft: '1px solid #e5e7eb', paddingLeft: 10, marginLeft: 4 }}>Financial Services</span>
        </div>
        <div style={{ display: 'flex', gap: 28, color: '#374151', fontSize: '0.9rem' }}>
          <span>Dashboard</span><span>Transactions</span><span>Reports</span><span>Settings</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 6px #22c55e' }} />
          <span style={{ fontSize: '0.8rem', color: '#374151' }}>All systems operational</span>
          <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg, #1d4ed8, #7c3aed)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 14 }}>AC</div>
        </div>
      </div>

      {/* Dashboard body */}
      <div style={{ padding: '32px 40px', background: '#f9fafb', height: 'calc(100% - 64px)', overflow: 'hidden' }}>
        <div style={{ marginBottom: 24 }}>
          <h2 style={{ margin: 0, fontWeight: 700, fontSize: '1.4rem', color: '#111827' }}>Good morning, Alex 👋</h2>
          <p style={{ margin: '4px 0 0', color: '#6b7280', fontSize: '0.9rem' }}>Tuesday, March 31, 2026 — 02:47 AM</p>
        </div>

        {/* Stat cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
          {[
            { label: 'Active Users', val: '50,218', up: '+2.4%', color: '#1d4ed8' },
            { label: 'Daily Transactions', val: '$812M', up: '+1.1%', color: '#059669' },
            { label: 'Uptime', val: '99.98%', up: 'SLA MET', color: '#7c3aed' },
            { label: 'Security Score', val: '94/100', up: '↑ GOOD', color: '#d97706' },
          ].map(c => (
            <div key={c.label} style={{ background: '#fff', borderRadius: 10, padding: '20px', border: '1px solid #e5e7eb' }}>
              <div style={{ color: '#6b7280', fontSize: '0.8rem', marginBottom: 8 }}>{c.label}</div>
              <div style={{ fontWeight: 700, fontSize: '1.5rem', color: c.color }}>{c.val}</div>
              <div style={{ fontSize: '0.75rem', color: '#22c55e', marginTop: 4 }}>{c.up}</div>
            </div>
          ))}
        </div>

        {/* Fake chart area */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16 }}>
          <div style={{ background: '#fff', borderRadius: 10, padding: 24, border: '1px solid #e5e7eb' }}>
            <div style={{ fontWeight: 600, color: '#374151', marginBottom: 16 }}>Transaction Volume — Last 7 Days</div>
            <svg width="100%" height="120" viewBox="0 0 400 120">
              <defs>
                <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1d4ed8" stopOpacity="0.3"/>
                  <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0"/>
                </linearGradient>
              </defs>
              <path d="M0,80 C50,60 80,90 120,50 C160,20 200,70 240,40 C280,10 310,55 350,30 L350,120 L0,120Z" fill="url(#area)" />
              <path d="M0,80 C50,60 80,90 120,50 C160,20 200,70 240,40 C280,10 310,55 350,30" stroke="#1d4ed8" strokeWidth="2" fill="none" />
              {[0,50,100,150,200,250,300,350].map((x, i) => (
                <line key={i} x1={x} y1={0} x2={x} y2={120} stroke="#f3f4f6" strokeWidth="1"/>
              ))}
            </svg>
          </div>
          <div style={{ background: '#fff', borderRadius: 10, padding: 24, border: '1px solid #e5e7eb' }}>
            <div style={{ fontWeight: 600, color: '#374151', marginBottom: 16 }}>System Status</div>
            {[
              { s: 'Database Cluster', ok: true },
              { s: 'API Gateway', ok: true },
              { s: 'Auth Service', ok: true },
              { s: 'Payment Gateway', ok: true },
            ].map(r => (
              <div key={r.s} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid #f3f4f6' }}>
                <span style={{ fontSize: '0.85rem', color: '#374151' }}>{r.s}</span>
                <span style={{ fontSize: '0.75rem', color: '#22c55e', fontWeight: 600 }}>● HEALTHY</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function S02_NexaCorpSite() {
  return (
    <div style={{
      position: 'absolute', inset: 0,
      background: '#0a0f1e',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      {/* Ambient glows */}
      <div style={{ position: 'absolute', top: '20%', left: '15%', width: 300, height: 300, borderRadius: '50%', background: 'rgba(29,78,216,0.08)', filter: 'blur(80px)' }} />

      <div style={{ position: 'absolute', top: 24, left: 36, fontFamily: 'JetBrains Mono', fontSize: '0.68rem', color: 'rgba(255,255,255,0.25)', letterSpacing: 3 }}>
        NEXACORP — INTERNAL NETWORK · 02:47 AM
      </div>

      {/* Browser wrapper */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        style={{ width: '82%', height: '78%', maxWidth: 960 }}
      >
        <div className="browser-window" style={{ width: '100%', height: '100%' }}>
          <div className="browser-chrome">
            <div className="b-dot red"/><div className="b-dot yellow"/><div className="b-dot green"/>
            <div className="b-url">
              <span className="b-lock">🔒</span>
              <span>app.nexacorp.io/dashboard</span>
            </div>
          </div>
          <div style={{ height: 'calc(100% - 42px)' }}>
            <NexaCorpApp />
          </div>
        </div>
      </motion.div>

      {/* Status badge */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        style={{ position: 'absolute', bottom: 32, right: 40 }}
      >
        <span className="alert-badge success">● ALL SYSTEMS NOMINAL</span>
      </motion.div>
    </div>
  );
}
