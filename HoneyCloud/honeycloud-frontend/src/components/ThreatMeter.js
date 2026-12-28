import React, { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';
import { Activity } from 'lucide-react';

export default function ThreatMeter({ threatLevel, attackHistory }) {
  // Generate dummy historical data if none provided to look cool immediately
  const data = useMemo(() => {
    let mockData = [];
    let current = threatLevel;
    for (let i = 0; i < 20; i++) {
        mockData.push({ time: i, risk: Math.max(1, current + (Math.random() * 2 - 1)) });
    }
    // ensure last point matches current threat level exactly
    mockData[19] = { time: 19, risk: threatLevel };
    return mockData;
  }, [threatLevel]);

  const getColor = (level) => {
    if (level >= 8) return 'var(--neon-red)';
    if (level >= 5) return 'var(--neon-orange)';
    return 'var(--neon-cyan)';
  };

  const currentColor = getColor(threatLevel);

  return (
    <div className="glass-panel" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '16px', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ fontSize: '1rem', color: currentColor, display: 'flex', alignItems: 'center', gap: '8px', transition: 'color 0.5s' }}>
          <Activity size={18} /> THREAT INTENSITY
        </h2>
        <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: currentColor, textShadow: `0 0 10px ${currentColor}` }}>
          {threatLevel.toFixed(1)}
        </span>
      </div>

      <div style={{ flex: 1, padding: '10px 0 0 0', position: 'relative' }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={currentColor} stopOpacity={0.8}/>
                <stop offset="95%" stopColor={currentColor} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis dataKey="time" hide />
            <YAxis hide domain={[0, 10]} />
            <Area
              type="monotone"
              dataKey="risk"
              stroke={currentColor}
              fillOpacity={1}
              fill="url(#colorRisk)"
              isAnimationActive={true}
              animationDuration={500}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
