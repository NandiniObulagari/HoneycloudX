import React, { useEffect, useRef } from 'react';
import { Terminal } from 'lucide-react';

export default function TerminalLogs({ attacks }) {
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [attacks]);

  return (
    <div className="glass-panel" style={{ height: '100%', display: 'flex', flexDirection: 'column', background: 'rgba(0,0,0,0.95)' }}>
      <div style={{ padding: '8px 16px', borderBottom: '1px solid #333', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Terminal size={14} color="var(--neon-green)" />
        <span style={{ fontSize: '0.8rem', color: '#555', fontFamily: 'monospace' }}>bash - pcap session 0x9f32</span>
      </div>

      <div ref={scrollRef} style={{ padding: '16px', flex: 1, overflowY: 'auto', fontFamily: 'monospace', fontSize: '0.8rem', lineHeight: '1.4' }}>
        <div>[SYSTEM] Initializing Honeypot Listeners... OK</div>
        <div>[SYSTEM] Binding TCP/22... OK</div>
        <div>[SYSTEM] Binding TCP/80... OK</div>
        <div>[SYSTEM] Binding TCP/443... OK</div>
        <div style={{ color: 'var(--neon-green)' }}>[DAEMON] Waiting for connections...</div>
        
        {attacks.map((attack, i) => {
          let color = '#ccc';
          if (attack.risk === 'Critical') color = 'var(--neon-red)';
          else if (attack.risk === 'High') color = 'var(--neon-orange)';
          else if (attack.type === 'Port Scan') color = '#555';

          return (
            <div key={i} style={{ marginTop: '4px',wordBreak: 'break-all' }}>
              <span style={{ color: '#555' }}>{new Date(attack.timestamp).toISOString().split('T')[1].replace('Z','')}</span>
              {' '}
              <span style={{ color }}>
                [WARN] INTRUSION DETECTED: {attack.type} from {attack.sourceIp} to port {attack.prot}. Signature match: {attack.risk} risk.
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
