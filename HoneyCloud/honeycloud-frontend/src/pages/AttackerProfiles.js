import React, { useState } from 'react';
import { useAnalytics } from '../hooks/useAnalytics';
import SeverityBadge from '../components/SeverityBadge';
import { format, formatDistanceToNow } from 'date-fns';

export default function AttackerProfiles() {
  const { attackerProfiles, loading } = useAnalytics(30000);
  const [selected, setSelected] = useState(null);
  const [sort, setSort] = useState('total_attempts');

  const sorted = [...(attackerProfiles || [])].sort((a, b) => {
    if (sort === 'total_attempts') return b.total_attempts - a.total_attempts;
    if (sort === 'last_seen') return new Date(b.last_seen) - new Date(a.last_seen);
    return 0;
  });

  const profile = selected ? sorted.find(p => p.src_ip === selected) : null;

  const threatLevel = (p) => {
    const count = p.total_attempts || 0;
    const types = p.attack_types?.length || 0;
    if (count > 100 || types >= 3) return 'critical';
    if (count > 30 || types >= 2) return 'high';
    if (count > 10) return 'medium';
    return 'low';
  };

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: '#f8fafc' }}>◈ Attacker Profiles</h1>
        <p style={{ color: '#64748b', fontSize: 13, marginTop: 4 }}>
          Behavioral profiles of top attackers — sorted by activity
        </p>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {['total_attempts', 'last_seen'].map(s => (
          <button key={s} onClick={() => setSort(s)} style={{
            padding: '6px 14px', borderRadius: 8, cursor: 'pointer', fontSize: 12,
            background: sort === s ? 'rgba(239,68,68,0.15)' : '#0d1117',
            color: sort === s ? '#ef4444' : '#64748b',
            border: `1px solid ${sort === s ? '#ef4444' : '#1e293b'}`,
          }}>
            Sort: {s.replace(/_/g, ' ')}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: selected ? '420px 1fr' : '1fr', gap: 16 }}>
        {/* Profile list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {loading && <div style={{ color: '#64748b' }}>Loading profiles...</div>}
          {sorted.map((p, i) => {
            const level = threatLevel(p);
            return (
              <div key={p.src_ip} onClick={() => setSelected(p.src_ip === selected ? null : p.src_ip)}
                style={{
                  padding: '14px 16px', background: '#0d1117', borderRadius: 10,
                  border: `1px solid ${selected === p.src_ip ? '#ef4444' : '#1e293b'}`,
                  cursor: 'pointer', transition: 'border-color 0.15s',
                  display: 'flex', gap: 14, alignItems: 'center',
                }}>
                {/* Rank */}
                <div style={{ fontSize: 20, fontWeight: 700, color: i < 3 ? '#f97316' : '#334155',
                  minWidth: 28, textAlign: 'center' }}>
                  {i + 1}
                </div>
                {/* Info */}
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <span style={{ fontFamily: 'monospace', fontSize: 14, color: '#7dd3fc', fontWeight: 600 }}>
                      {p.src_ip}
                    </span>
                    <SeverityBadge severity={level} />
                  </div>
                  <div style={{ fontSize: 12, color: '#64748b' }}>
                    {p.country || 'Unknown'} · {p.total_attempts} attempts ·{' '}
                    {p.attack_types?.map(t => t.replace(/_/g, ' ')).join(', ')}
                  </div>
                </div>
                {/* Last seen */}
                <div style={{ fontSize: 11, color: '#475569', textAlign: 'right', flexShrink: 0 }}>
                  {p.last_seen ? formatDistanceToNow(new Date(p.last_seen), { addSuffix: true }) : '—'}
                </div>
              </div>
            );
          })}
        </div>

        {/* Detail panel */}
        {profile && (
          <div style={{ background: '#0d1117', border: '1px solid #1e293b', borderRadius: 12, padding: 24 }}>
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 11, color: '#64748b', marginBottom: 6 }}>ATTACKER PROFILE</div>
              <div style={{ fontFamily: 'monospace', fontSize: 20, color: '#7dd3fc', fontWeight: 700 }}>
                {profile.src_ip}
              </div>
              <div style={{ fontSize: 13, color: '#64748b', marginTop: 4 }}>
                {profile.country || 'Unknown country'} · Threat level:{' '}
                <SeverityBadge severity={threatLevel(profile)} />
              </div>
            </div>

            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 20 }}>
              {[
                { label: 'Total Attempts', value: profile.total_attempts },
                { label: 'Ports Targeted', value: profile.ports_targeted?.length || 0 },
                { label: 'Attack Types', value: profile.attack_types?.length || 0 },
                { label: 'First Seen', value: profile.first_seen ? format(new Date(profile.first_seen), 'MMM d HH:mm') : '—' },
              ].map(s => (
                <div key={s.label} style={{ background: '#111827', borderRadius: 8, padding: '12px 14px' }}>
                  <div style={{ fontSize: 11, color: '#475569', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4 }}>
                    {s.label}
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: '#f8fafc' }}>{s.value}</div>
                </div>
              ))}
            </div>

            {/* Attack types breakdown */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 11, color: '#475569', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 10 }}>
                Attack Vectors
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {profile.attack_types?.map(t => (
                  <span key={t} style={{ padding: '4px 10px', background: 'rgba(239,68,68,0.12)',
                    color: '#ef4444', borderRadius: 6, fontSize: 12, border: '1px solid rgba(239,68,68,0.25)' }}>
                    {t.replace(/_/g, ' ')}
                  </span>
                ))}
              </div>
            </div>

            {/* Ports targeted */}
            <div>
              <div style={{ fontSize: 11, color: '#475569', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 10 }}>
                Ports Targeted
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {profile.ports_targeted?.slice(0, 20).map(p => (
                  <span key={p} style={{ padding: '3px 8px', background: '#111827',
                    color: '#94a3b8', borderRadius: 5, fontSize: 12, fontFamily: 'monospace' }}>
                    :{p}
                  </span>
                ))}
              </div>
            </div>

            {/* APT warning */}
            {(profile.attack_types?.length >= 3 || profile.total_attempts > 100) && (
              <div style={{ marginTop: 20, padding: 14, background: 'rgba(239,68,68,0.08)',
                border: '1px solid rgba(239,68,68,0.3)', borderRadius: 10 }}>
                <div style={{ fontSize: 12, color: '#ef4444', fontWeight: 600, marginBottom: 4 }}>
                  ⚠ APT PATTERN DETECTED
                </div>
                <div style={{ fontSize: 12, color: '#fca5a5', lineHeight: 1.6 }}>
                  This attacker exhibits multi-vector behavior consistent with Advanced Persistent Threat activity.
                  Cross-reference with threat intelligence feeds and consider proactive IP block.
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
