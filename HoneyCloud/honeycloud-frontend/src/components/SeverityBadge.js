import React from 'react';

const COLORS = {
  critical: { bg: 'rgba(239,68,68,0.15)', text: '#ef4444', border: '#ef4444' },
  high:     { bg: 'rgba(249,115,22,0.15)', text: '#f97316', border: '#f97316' },
  medium:   { bg: 'rgba(234,179,8,0.15)',  text: '#eab308', border: '#eab308' },
  low:      { bg: 'rgba(34,197,94,0.15)',  text: '#22c55e', border: '#22c55e' },
};

export default function SeverityBadge({ severity }) {
  const c = COLORS[severity] || COLORS.low;
  return (
    <span style={{
      background: c.bg, color: c.text, border: `1px solid ${c.border}`,
      borderRadius: 6, padding: '2px 8px', fontSize: 11, fontWeight: 600,
      textTransform: 'uppercase', letterSpacing: 0.5,
    }}>
      {severity}
    </span>
  );
}
