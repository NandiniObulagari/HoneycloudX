import React, { useEffect } from 'react';
import { Play, Square, Shield, Smartphone, Globe, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

import { useSimulation } from '../hooks/useSimulation';
import GodModeMap from '../components/GodModeMap';
import AttackFeedPanel from '../components/AttackFeedPanel';
import TerminalLogs from '../components/TerminalLogs';
import ThreatMeter from '../components/ThreatMeter';
import AIThreatExplainer from '../components/AIThreatExplainer';
import ThreatClusters from '../components/ThreatClusters';
import AiAnalyticsDashboard from '../components/AiAnalyticsDashboard';
import IncidentResponsePanel from '../components/IncidentResponsePanel';

export default function Dashboard() {
  const { attacks, clusters, incidents, isSimulating, toggleSimulation, threatLevel } = useSimulation();

  useEffect(() => {
    // Basic Beep Sound
    if (attacks.length > 0 && isSimulating) {
      const isCritical = attacks[0]?.risk === 'Critical';
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      if (isCritical) {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(150, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.5);
      } else {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, ctx.currentTime);
        gain.gain.setValueAtTime(0.05, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.1);
      }
    }
  }, [attacks, isSimulating]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', width: '100vw', background: 'var(--cyber-bg)', padding: '16px', gap: '16px', overflowY: 'auto', overflowX: 'hidden' }}>
      
      {/* Top Navigation Bar */}
      <div className="glass-panel" style={{ padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '80px', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <Shield size={32} color="var(--neon-green)" />
          <div>
            <h1 style={{ fontSize: '1.5rem', color: '#fff', margin: 0 }}>HONEYCLOUD-X</h1>
            <div style={{ fontSize: '0.8rem', color: 'var(--neon-cyan)', fontFamily: 'monospace' }}>GLOBAL THREAT INTELLIGENCE PLATFORM v5.0</div>
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          {/* Expo Go Mock Button */}
          <button 
            style={{ 
              display: 'flex', alignItems: 'center', gap: '8px', 
              background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', 
              color: '#fff', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer', fontFamily: 'Orbitron'
            }}
            onClick={() => alert('EXPO GO PAIRING INITIATED.\nScan the QR code on your mobile device.\n(Mock UI for demonstration)')}
          >
            <Smartphone size={18} color="var(--neon-purple)" /> PAIR MOBILE
          </button>

          <div style={{ height: '30px', width: '1px', background: 'var(--glass-border)' }}></div>

          <motion.div 
            animate={{ opacity: isSimulating ? [1, 0.5, 1] : 1 }}
            transition={{ repeat: Infinity, duration: 2 }}
            style={{ color: isSimulating ? 'var(--neon-red)' : 'var(--neon-green)', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'monospace' }}
          >
            <Activity /> {isSimulating ? 'SYSTEM UNDER ATTACK' : 'ALL SYSTEMS NOMINAL'}
          </motion.div>

          {/* God Mode Toggle */}
          <button 
            onClick={toggleSimulation}
            style={{ 
              display: 'flex', alignItems: 'center', gap: '8px', 
              background: isSimulating ? 'rgba(255,0,0,0.1)' : 'rgba(0,255,0,0.1)',
              border: `1px solid ${isSimulating ? 'var(--neon-red)' : 'var(--neon-green)'}`, 
              color: isSimulating ? 'var(--neon-red)' : 'var(--neon-green)', 
              padding: '10px 20px', borderRadius: '4px', cursor: 'pointer', fontFamily: 'Orbitron', fontWeight: 'bold',
              boxShadow: isSimulating ? '0 0 15px rgba(255,0,0,0.3)' : '0 0 15px rgba(0,255,0,0.3)'
            }}
          >
            {isSimulating ? <Square fill="currentColor" size={16}/> : <Play fill="currentColor" size={16}/>}
            {isSimulating ? 'HALT SIMULATION' : 'INITIATE ATTACK SIMULATION'}
          </button>
        </div>
      </div>

      {/* Main Grid Layout - Live Threat Simulation Area */}
      {/* Set a fixed pixel height so it never grows. minHeight: 0 on children forces them to scroll internally rather than expanding the grid. */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1.2fr) 2fr minmax(350px, 1fr)', gridTemplateRows: '2fr 1fr', gap: '16px', height: '800px', flexShrink: 0 }}>
        
        {/* Left Column: Attack Feed & Threat Clusters */}
        <div style={{ gridRow: '1 / span 2', display: 'grid', gridTemplateRows: '1fr 1fr', gap: '16px', minHeight: 0 }}>
          <div style={{ minHeight: 0, height: '100%' }}>
            <AttackFeedPanel attacks={attacks} />
          </div>
          <div style={{ minHeight: 0, height: '100%' }}>
            <ThreatClusters clusters={clusters} />
          </div>
        </div>

        {/* Center Top: World Map */}
        <div style={{ position: 'relative', minHeight: 0, height: '100%', overflow: 'hidden' }}>
           <div style={{ position: 'absolute', top: 16, left: 16, zIndex: 1000, background: 'rgba(0,0,0,0.7)', padding: '8px 12px', border: '1px solid var(--neon-cyan)', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--neon-cyan)', fontFamily: 'Orbitron', fontSize: '12px' }}>
              <Globe size={14} /> GLOBAL SENSORS
           </div>
           <GodModeMap attacks={attacks} />
        </div>

        {/* Center Bottom: AI Analysis */}
        <div style={{ minHeight: 0, height: '100%' }}>
          <AIThreatExplainer latestAttack={attacks[0]} />
        </div>

        {/* Right Column Top: Threat Meter */}
        <div style={{ minHeight: 0, height: '100%' }}>
           <ThreatMeter threatLevel={threatLevel} />
        </div>

        {/* Right Column Bottom: Terminal Logs */}
        <div style={{ overflow: 'hidden', minHeight: 0, height: '100%' }}>
           <TerminalLogs attacks={attacks} />
        </div>
      </div>

      {/* Break / Divider */}
      <div style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', margin: '16px 0' }}></div>

      {/* Incident Management Engine - newly added */}
      <div style={{ height: '500px', flexShrink: 0, marginBottom: '16px' }}>
         <IncidentResponsePanel incidents={incidents} />
      </div>

      {/* SOC Analyst Insight Dashboard appended below via scroll */}
      <div style={{ paddingBottom: '64px', flexShrink: 0 }}>
        <AiAnalyticsDashboard />
      </div>

    </div>
  );
}