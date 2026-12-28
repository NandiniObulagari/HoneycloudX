import React, { useState, useEffect } from 'react';
import { Network, Search, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AIThreatExplainer({ latestAttack }) {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [currentAnalysis, setCurrentAnalysis] = useState(null);

  useEffect(() => {
    if (!latestAttack) return;
    
    setIsTyping(true);
    setCurrentAnalysis(null);
    setDisplayedText('');
    
    // Simulate AI "Thinking" delay
    const thinkTimeout = setTimeout(() => {
      let analysisText = '';
      
      const actorTag = latestAttack.actorId ? `Associated Threat Actor: [${latestAttack.actorId}]. ` : '';
      
      if (latestAttack.isCoordinated) {
          analysisText = `WARNING: Coordinated campaign detected (${latestAttack.type}). ${actorTag} ${latestAttack.clusterSize} distinct IP addresses are participating in a coordinated attack on port ${latestAttack.prot}. Behavior signature matched. Recommending network-wide IP blocklist update...`;
      } else if (latestAttack.type === 'Brute Force SSH') {
        analysisText = `Alert: Automated credential stuffing detected targeting SSH Interface ${latestAttack.targetIp}. Source IP ${latestAttack.sourceIp} is attempting common dict passwords via port 22. AI recommends immediate temporary IP ban and moving SSH to a non-standard port.`;
      } else if (latestAttack.risk === 'Critical') {
        analysisText = `CRITICAL: Severe Exploit attempt detected (${latestAttack.type}). Payload matches known zero-day signatures targeting internal network. Immediate intervention required on port ${latestAttack.prot}. Generating incident report and feeding into SIEM...`;
      } else {
        analysisText = `Scanning behavior detected from ${latestAttack.sourceIp}. Attacker is mapping honeypot surfaces on port ${latestAttack.prot}. Capturing signatures for Threat Fingerprinting database.`;
      }

      setCurrentAnalysis(analysisText);
    }, 1500);

    return () => clearTimeout(thinkTimeout);
  }, [latestAttack]);

  useEffect(() => {
    if (!currentAnalysis) return;
    
    let i = 0;
    setDisplayedText('');
    
    // Typewriter effect
    const typingInterval = setInterval(() => {
      setDisplayedText((prev) => prev + currentAnalysis.charAt(i));
      i++;
      if (i >= currentAnalysis.length) {
        clearInterval(typingInterval);
        setIsTyping(false);
      }
    }, 25);

    return () => clearInterval(typingInterval);
  }, [currentAnalysis]);

  return (
    <div className="glass-panel" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '16px', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ fontSize: '1rem', color: 'var(--neon-green)', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Network size={18} /> HONEYCLOUD-X AI ENGINE
        </h2>
        {isTyping ? (
          <motion.div
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            style={{ fontSize: '0.8rem', color: 'var(--neon-green)', display: 'flex', alignItems: 'center', gap: '4px' }}
          >
            <Search size={14} /> Analyzing...
          </motion.div>
        ) : (
          <span style={{ fontSize: '0.8rem', color: 'var(--neon-cyan)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Zap size={14} /> Idle
          </span>
        )}
      </div>

      <div style={{ padding: '20px', flex: 1, position: 'relative' }}>
        <div style={{ position: 'absolute', top: '10px', right: '10px', opacity: 0.1 }}>
          <Network size={100} color="var(--neon-green)" />
        </div>
        
        {latestAttack ? (
          <div className="terminal-text" style={{ color: 'var(--neon-green)', lineHeight: '1.6', fontSize: '0.9rem', zIndex: 10 }}>
            {displayedText}
            {isTyping && <span style={{ borderRight: '2px solid var(--neon-green)', animation: 'blink 1s step-end infinite' }}>&nbsp;</span>}
          </div>
        ) : (
          <div className="terminal-text" style={{ color: '#555', textAlign: 'center', marginTop: '40px' }}>
            Awaiting Threat Data...
          </div>
        )}
      </div>
      <style>{`
        @keyframes blink { 50% { border-color: transparent; } }
      `}</style>
    </div>
  );
}
