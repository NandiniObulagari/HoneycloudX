import { useState, useEffect, useCallback } from 'react';
import { globalThreatEngine } from '../utils/threatClustering';
import { globalIncidentEngine } from '../utils/IncidentEngine';

// Common attack vectors for the simulation
const ATTACK_TYPES = [
  { type: 'Brute Force SSH', prot: 'TCP/22', risk: 'Medium' },
  { type: 'SQL Injection', prot: 'TCP/80', risk: 'High' },
  { type: 'Log4j Exploit', prot: 'TCP/8080', risk: 'Critical' },
  { type: 'DDoS SYN Flood', prot: 'TCP/443', risk: 'Critical' },
  { type: 'Port Scan', prot: 'Multi', risk: 'Low' },
];

const getRandomCoords = () => {
  const isUS = Math.random() > 0.5;
  if (isUS) return [37.77 + (Math.random() - 0.5) * 10, -122.41 + (Math.random() - 0.5) * 20];
  const isEU = Math.random() > 0.5;
  if (isEU) return [51.5 + (Math.random() - 0.5) * 10, -0.12 + (Math.random() - 0.5) * 20];
  return [35.6 + (Math.random() - 0.5) * 10, 139.6 + (Math.random() - 0.5) * 20];
};

const getRandomIP = () => `${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}`;

export function useSimulation() {
  const [attacks, setAttacks] = useState([]);
  const [clusters, setClusters] = useState([]);
  const [incidents, setIncidents] = useState([]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [threatLevel, setThreatLevel] = useState(1);

  const generateAttack = useCallback((overrideProto = null) => {
    const attackProto = overrideProto || ATTACK_TYPES[Math.floor(Math.random() * ATTACK_TYPES.length)];
    const id = Date.now().toString(36) + Math.random().toString(36).substring(2);
    
    // Raw cowrie-style hit
    const rawAttack = {
      id,
      timestamp: new Date().toISOString(),
      sourceIp: getRandomIP(), // different IP
      targetIp: `192.168.1.${Math.floor(Math.random() * 255)}`,
      coords: getRandomCoords(),
      ...attackProto
    };

    // Pass through clustering engine
    const clusteredAttack = globalThreatEngine.analyzeAttack(rawAttack);

    setAttacks(prev => {
      const next = [clusteredAttack, ...prev].slice(0, 50); // keep last 50
      return next;
    });
    
    const currentClusters = globalThreatEngine.getActiveClusters();
    setClusters(currentClusters);
    
    currentClusters.forEach(cluster => globalIncidentEngine.processCluster(cluster));
    setIncidents(globalIncidentEngine.getIncidents());

    setThreatLevel(prev => {
      let nextLevel = prev;
      if (attackProto.risk === 'Critical') nextLevel = Math.min(10, prev + 2);
      else if (attackProto.risk === 'High') nextLevel = Math.min(10, prev + 1);
      else if (prev > 1) nextLevel = prev - 0.5;
      return Math.max(1, nextLevel);
    });

    return clusteredAttack;
  }, []);

  const triggerCampaign = useCallback(() => {
    // A campaign is multiple IPs executing the exact same attack vector
    const campaignProto = ATTACK_TYPES[Math.floor(Math.random() * ATTACK_TYPES.length)];
    const campaignSize = Math.floor(Math.random() * 8) + 3; // 3 to 10 bots
    
    for (let i = 0; i < campaignSize; i++) {
        setTimeout(() => {
            generateAttack(campaignProto);
        }, i * 400 + (Math.random() * 200)); 
    }
  }, [generateAttack]);

  useEffect(() => {
    let interval;
    if (isSimulating) {
      const tick = () => {
        // 30% chance to spawn a coordinated campaign instead of a single isolated attack
        if (Math.random() > 0.70) {
            triggerCampaign();
        } else {
            generateAttack();
        }
        const nextTickDelay = Math.max(500, 3500 - (threatLevel * 200));
        interval = setTimeout(tick, nextTickDelay);
      };
      tick();

      const decayInterval = setInterval(() => {
        setThreatLevel(prev => Math.max(1, prev - 0.5));
      }, 3000);

      const incidentTickInterval = setInterval(() => {
        if (globalIncidentEngine.tick()) {
          setIncidents([...globalIncidentEngine.getIncidents()]);
        }
      }, 1000);

      return () => {
        clearTimeout(interval);
        clearInterval(decayInterval);
        clearInterval(incidentTickInterval);
      };
    }
  }, [isSimulating, generateAttack, triggerCampaign, threatLevel]);

  const toggleSimulation = () => {
      if (!isSimulating) {
          globalThreatEngine.clear();
          globalIncidentEngine.clear();
          setAttacks([]);
          setClusters([]);
          setIncidents([]);
      }
      setIsSimulating(!isSimulating);
  };
  
  const clearAttacks = () => setAttacks([]);

  return { attacks, clusters, incidents, isSimulating, toggleSimulation, clearAttacks, threatLevel };
}
