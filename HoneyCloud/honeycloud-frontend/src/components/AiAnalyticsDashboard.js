import React, { useEffect, useState } from 'react';
import Papa from 'papaparse';
import { 
  ScatterChart, Scatter, 
  PieChart, Pie, Cell, 
  BarChart, Bar, 
  XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer 
} from 'recharts';
import { BrainCircuit, AlertOctagon, TrendingUp, Map } from 'lucide-react';

export default function AiAnalyticsDashboard() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Derived state
  const [attackDist, setAttackDist] = useState([]);
  const [countryRisk, setCountryRisk] = useState([]);
  const [scatterData, setScatterData] = useState([]);
  const [insights, setInsights] = useState(null);

  useEffect(() => {
    // Fetch and parse the CSV from the public folder
    fetch('/output.csv')
      .then(response => response.text())
      .then(csvText => {
        Papa.parse(csvText, {
          header: true,
          skipEmptyLines: true,
          complete: (results) => {
            const parsedData = results.data.map(row => ({
              ...row,
              score: parseInt(row.score) || 0,
              anomaly: parseInt(row.anomaly) || 1,
              // Convert timestamp string to a sortable/chartable number if needed
              timeMs: new Date(row.timestamp).getTime()
            }));
            
            setData(parsedData);
            processAnalytics(parsedData);
            setLoading(false);
          }
        });
      })
      .catch(err => {
        console.error('Failed to load CSV:', err);
        setLoading(false);
      });
  }, []);

  const processAnalytics = (dataset) => {
    if (!dataset || dataset.length === 0) return;

    // 1. Attack Type Distribution (Pie Chart)
    const attackCounts = {};
    dataset.forEach(row => {
      attackCounts[row.attack] = (attackCounts[row.attack] || 0) + 1;
    });
    const pieData = Object.keys(attackCounts).map(key => ({
      name: key,
      value: attackCounts[key]
    })).sort((a,b) => b.value - a.value);
    setAttackDist(pieData);

    // 2. Country Risk (Bar Chart) 
    // Aggregate total risk scores by country
    const countryScores = {};
    dataset.forEach(row => {
      if (!countryScores[row.country]) countryScores[row.country] = { count: 0, totalScore: 0 };
      countryScores[row.country].count++;
      // Give more weight to anomalous/high score events
      countryScores[row.country].totalScore += row.score;
    });
    const barData = Object.keys(countryScores).map(key => ({
      country: key,
      totalRiskScore: countryScores[key].totalScore,
      incidents: countryScores[key].count
    })).sort((a,b) => b.totalRiskScore - a.totalRiskScore).slice(0, 8); // Top 8
    setCountryRisk(barData);

    // 3. Scatter Plot Data (Timeline vs Score)
    // Simplify large datasets by sorting and taking recent ones if needed, or mapping all
    let timeOrdered = [...dataset].sort((a, b) => a.timeMs - b.timeMs);
    // Normalize time to represent "minutes ago" or simple indices for chart readability
    const scatter = timeOrdered.map((row, index) => ({
      index, // Using sequence index as X axis for cleaner spread
      score: row.score,
      anomaly: row.anomaly,
      attack: row.attack,
      ip: row.ip
    }));
    setScatterData(scatter);

    // 4. Generate AI Insights
    const totalAnomalies = dataset.filter(d => d.anomaly === -1).length;
    const topAttack = pieData.length > 0 ? pieData[0].name : 'Unknown';
    const topCountry = barData.length > 0 ? barData[0].country : 'Unknown';

    setInsights({
      totalAnalyzed: dataset.length,
      anomaliesDetected: totalAnomalies,
      topVector: topAttack,
      primaryOrigin: topCountry,
      intelSummary: `Engine processed ${dataset.length} logs. Anomalous behavior detected ${totalAnomalies} times. The primary attack vector is '${topAttack}' originating largely from ${topCountry}. Mitigation rules should prioritize isolating ${topCountry} subnets targeting associated structural vulnerabilities.`
    });
  };

  // Professional, subdued cyber-cool color palette
  const COLORS = ['#3b82f6', '#8b5cf6', '#0ea5e9', '#6366f1', '#64748b', '#475569'];

  if (loading) {
    return <div style={{ color: '#888', padding: '20px', textAlign: 'center' }}>Loading AI Analytics Data...</div>;
  }
  if (!data || data.length === 0) {
    return <div style={{ color: '#888', padding: '20px', textAlign: 'center' }}>No AI Output Data Found. (Requires output.csv)</div>;
  }

  return (
    <div style={{ marginTop: '32px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
      
      {/* Analytics Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', paddingBottom: '8px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <BrainCircuit size={28} color="#8b5cf6" />
        <div>
          <h2 style={{ fontSize: '1.4rem', margin: 0, color: '#e2e8f0', fontFamily: 'Orbitron' }}>SOC ANALYST INTELLIGENCE</h2>
          <div style={{ fontSize: '0.8rem', color: '#94a3b8', fontFamily: 'monospace' }}>POST-INCIDENT BEHAVIORAL ANALYSIS & CLUSTERING</div>
        </div>
      </div>

      {/* Top Banner: Insight Summary */}
      <div className="glass-panel" style={{ padding: '20px', background: 'rgba(15, 23, 42, 0.7)', border: '1px solid rgba(139, 92, 246, 0.3)' }}>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
          <div style={{ background: 'rgba(139, 92, 246, 0.1)', padding: '16px', borderRadius: '8px', flexShrink: 0 }}>
             <AlertOctagon size={40} color="#8b5cf6" />
          </div>
          <div>
            <h3 style={{ color: '#cbd5e1', fontSize: '1.1rem', marginBottom: '8px' }}>Executive AI Threat Summary</h3>
            <p style={{ color: '#94a3b8', lineHeight: '1.6', fontSize: '0.95rem' }}>
              {insights?.intelSummary}
            </p>
            <div style={{ display: 'flex', gap: '24px', marginTop: '16px' }}>
              <div>
                <span style={{ display: 'block', fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase' }}>Total Logs</span>
                <strong style={{ color: '#e2e8f0', fontSize: '1.1rem' }}>{insights?.totalAnalyzed}</strong>
              </div>
              <div>
                <span style={{ display: 'block', fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase' }}>Structural Anomalies</span>
                <strong style={{ color: '#8b5cf6', fontSize: '1.1rem' }}>{insights?.anomaliesDetected}</strong>
              </div>
              <div>
                <span style={{ display: 'block', fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase' }}>Primary Threat Actor Origin</span>
                <strong style={{ color: '#e2e8f0', fontSize: '1.1rem' }}>{insights?.primaryOrigin}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Graphs Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        
        {/* Scatter Plot: Behavior Timeline */}
        <div className="glass-panel" style={{ padding: '16px', height: '350px', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <TrendingUp size={16} /> BEHAVIOR TIMELINE (ANOMALY RISK VS SEQUENCE)
          </h3>
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="index" type="number" name="Sequence" stroke="#64748b" tick={{ fill: '#64748b' }} />
              <YAxis dataKey="score" type="number" name="Risk Score" stroke="#64748b" tick={{ fill: '#64748b' }} />
              <RechartsTooltip 
                cursor={{ strokeDasharray: '3 3' }} 
                contentStyle={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '4px' }}
                itemStyle={{ color: '#e2e8f0' }}
              />
              <Legend wrapperStyle={{ fontSize: '0.8rem', color: '#94a3b8' }}/>
              <Scatter name="Standard Profile (1)" data={scatterData.filter(d => d.anomaly === 1)} fill="#3b82f6" shape="circle" />
              <Scatter name="Anomalous Profile (-1)" data={scatterData.filter(d => d.anomaly === -1)} fill="#8b5cf6" shape="triangle" />
            </ScatterChart>
          </ResponsiveContainer>
        </div>

        <div style={{ display: 'grid', gridTemplateRows: '1fr 1fr', gap: '16px' }}>
          
          {/* Bar Chart: Country Risk Map */}
          <div className="glass-panel" style={{ padding: '16px', display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Map size={16} /> AGGREGATED COUNTRY RISK
            </h3>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={countryRisk} layout="vertical" margin={{ top: 5, right: 20, bottom: 5, left: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
                <XAxis type="number" hide />
                <YAxis dataKey="country" type="category" width={80} stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <RechartsTooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  contentStyle={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '4px' }}
                />
                <Bar dataKey="totalRiskScore" fill="#6366f1" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Pie Chart: Attack Clusters */}
          <div className="glass-panel" style={{ padding: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <h3 style={{ color: '#94a3b8', fontSize: '0.9rem', width: '100%', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <BrainCircuit size={16} /> ATTACK PATTERN DISTRIBUTIONS
            </h3>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={attackDist}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {attackDist.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip 
                   contentStyle={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '4px' }}
                   itemStyle={{ color: '#e2e8f0' }}
                />
                <Legend verticalAlign="middle" align="right" layout="vertical" wrapperStyle={{ fontSize: '0.75rem', color: '#cbd5e1' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
        </div>

      </div>
    </div>
  );
}
