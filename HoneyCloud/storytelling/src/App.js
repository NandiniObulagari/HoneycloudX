import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

// ─── Scene imports ───────────────────────────────────────────────────
import S01 from './scenes/S01_OpeningTitle';
import S02 from './scenes/S02_NexaCorpSite';
import S03 from './scenes/S03_HackerAppears';
import S04 from './scenes/S04_PortScan';
import S05 from './scenes/S05_FirewallFails';
import S06 from './scenes/S06_HoneyCloudActivates';
import S07 from './scenes/S07_TrapSet';
import S08 from './scenes/S08_AttackerInside';
import S09 from './scenes/S09_IntelCapture';
import S10 from './scenes/S10_MultiIP';
import S11 from './scenes/S11_AlertDefender';
import S12 from './scenes/S12_Resolution';
import S13 from './scenes/S13_IncidentManagement';

const SCENES = [
  {
    component: S01,
    subtitle: '"Every successful company has one thing attackers want most — data."',
    char: null,
  },
  {
    component: S02,
    subtitle: 'NexaCorp Financial Services. 50,000 active users. $800M in daily transactions. A prime target.',
    char: 'SYSTEM: NEXACORP INTERNAL NETWORK',
  },
  {
    component: S03,
    subtitle: 'Unknown threat actor — codename SHADOW-7. Scanning for open ports and weak entry points.',
    char: 'ATTACKER: SHADOW-7',
  },
  {
    component: S04,
    subtitle: 'SSH port 22 open. HTTP/S exposed. Attempting credential stuffing...',
    char: 'ATTACKER: SHADOW-7',
  },
  {
    component: S05,
    subtitle: 'Firewall detects anomaly — blocks standard signatures. But SHADOW-7 pivots to a zero-day exploit. Traditional defense is not enough.',
    char: 'SYSTEM: FIREWALL LOG',
  },
  {
    component: S06,
    subtitle: 'Security Engineer Alex Chen activates HoneyCloud-X. Adaptive honeypots are deployed across the perimeter — SSH, HTTP, and DB decoys.',
    char: 'DEFENDER: ALEX CHEN — NOC STATION',
  },
  {
    component: S07,
    subtitle: 'HoneyCloud-X silently bends the attacker\'s traffic. SHADOW-7 is redirected into a perfect clone of the production environment.',
    char: 'SYSTEM: HONEYCLOUDX v4.0',
  },
  {
    component: S08,
    subtitle: 'SHADOW-7 believes the breach is complete. They begin exfiltrating data — completely unaware every action is being logged.',
    char: 'ATTACKER: SHADOW-7',
  },
  {
    component: S09,
    subtitle: 'Every command, every probe, every injected payload is captured. The AI engine builds a full behavioral fingerprint in real time.',
    char: 'AI ENGINE: BEHAVIOURAL ANALYSIS',
  },
  {
    component: S10,
    subtitle: 'Seven unique IPs. Same attack sequences. Same zero-day signature. HoneyCloud-X clusters them into a single APT profile — APT-Gamma.',
    char: 'AI ENGINE: MULTI-IP CLUSTERING',
  },
  {
    component: S11,
    subtitle: '"Alex — Critical incident. APT-Gamma contained in honeypot subnet. Risk Score: 97/100. Zero production data exposed."',
    char: 'DEFENDER: ALEX CHEN — NOC STATION',
  },
  {
    component: S12,
    subtitle: 'Threat neutralized. NexaCorp\'s real infrastructure: untouched. SHADOW-7 exhausted a zero-day exploit on synthetic data.',
    char: 'OUTCOME',
  },
  {
    component: S13,
    subtitle: 'With the new Incident Management & Response Engine, SOC Analysts get real-time AI context and one-click mitigation directly in the unified platform.',
    char: 'DEFENDER: PLATFORM CAPABILITIES',
  },
];

export default function App() {
  const [step, setStep] = useState(0);
  const [fading, setFading] = useState(false);
  const timeoutRef = useRef(null);

  const advance = () => {
    if (fading) return;
    
    // Configurable delay to let users (and judges) read after clicking
    setTimeout(() => {
      setFading(true);
      timeoutRef.current = setTimeout(() => {
        setStep(p => (p >= SCENES.length - 1 ? 0 : p + 1));
        setFading(false);
      }, 550);
    }, 1500); // 1.5 seconds delay before fading starts
  };

  const goBack = (e) => {
    e.stopPropagation();
    if (fading || step === 0) return;
    setFading(true);
    timeoutRef.current = setTimeout(() => {
      setStep(p => p - 1);
      setFading(false);
    }, 550);
  };

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  const scene = SCENES[step];
  const SceneComp = scene.component;

  return (
    <div className="cinema-root" onClick={advance}>

      {/* ── TOP BAR ── */}
      <div className="bar-top">
        <span className="film-brand">HONEYCLOUD-X</span>
        <span className="scene-counter">
          {String(step + 1).padStart(2, '0')} / {String(SCENES.length).padStart(2, '0')}
        </span>

        {/* Progress pips */}
        <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
          {SCENES.map((_, i) => (
            <div
              key={i}
              className={`p-dot ${i === step ? 'active' : ''}`}
              onClick={(e) => { e.stopPropagation(); if (!fading) { setFading(true); setTimeout(() => { setStep(i); setFading(false); }, 550); } }}
            />
          ))}
        </div>
      </div>

      {/* ── MAIN CINEMA VIEWPORT ── */}
      <div className="cinema-viewport">
        {/* Black fade overlay */}
        <AnimatePresence>
          {fading && (
            <motion.div
              key="fade"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              style={{ position: 'absolute', inset: 0, background: '#000', zIndex: 999 }}
            />
          )}
        </AnimatePresence>

        {/* Scene */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            className="scene-fill"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <SceneComp key={step} />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── BOTTOM BAR ── */}
      <div className="bar-bottom" style={{ position: 'relative' }}>
        {scene.char && <span className="char-name">{scene.char}</span>}
        <span className="subtitle-text">{scene.subtitle}</span>

        <span className="hint-tap">
          {step === SCENES.length - 1 ? '↺ REPLAY' : 'TAP TO CONTINUE →'}
        </span>

        {/* Back arrow */}
        {step > 0 && (
          <button
            onClick={goBack}
            style={{
              position: 'absolute', left: 28, bottom: 14,
              background: 'none', border: 'none', color: 'rgba(255,255,255,0.2)',
              cursor: 'pointer', fontFamily: 'JetBrains Mono', fontSize: '0.7rem',
              letterSpacing: 2,
            }}
          >
            ← BACK
          </button>
        )}
      </div>
    </div>
  );
}
