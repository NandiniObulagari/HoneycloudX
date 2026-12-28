import React from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, Polyline } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

export default function GodModeMap({ attacks }) {
  // Center roughly in Atlantic to see US and EU generally, but users can pan
  const center = [30, -40];
  const zoom = 2;

  const targetCoords = [38.9072, -77.0369]; // Target always pointing to a mock DC data center

  const getColor = (risk) => {
    switch (risk) {
      case 'Critical': return '#ff003c';
      case 'High': return '#ffaa00';
      default: return '#00f0ff';
    }
  };

  return (
    <div className="glass-panel" style={{ height: '100%', position: 'relative' }}>
      {/* Decorative overlaid scan line */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', pointerEvents: 'none', height: '100%', zIndex: 1000, boxShadow: 'inset 0 0 50px rgba(0,0,0,0.8)' }}></div>
      
      <MapContainer 
        center={center} 
        zoom={zoom} 
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
        attributionControl={false}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          subdomains="abcd"
          maxZoom={19}
        />
        
        {/* Destination Honeypot Datacenter Node */}
        <CircleMarker 
          center={targetCoords} 
          radius={8} 
          pathOptions={{ color: 'var(--neon-green)', fillColor: 'var(--neon-green)', fillOpacity: 0.8 }}
        >
          <Popup className="cyber-popup">
            <strong>PRIMARY HONEYPOT</strong>
            <br />Status: ACTIVE
          </Popup>
        </CircleMarker>

        {attacks.map((attack) => {
          const color = getColor(attack.risk);
          return (
            <React.Fragment key={attack.id}>
              {/* Attack Origin */}
              <CircleMarker 
                center={attack.coords} 
                radius={5}
                color={color}
              >
                <Popup>
                  {attack.sourceIp}<br/>{attack.type}
                </Popup>
              </CircleMarker>

              {/* Laser line to target */}
              <Polyline 
                positions={[attack.coords, targetCoords]} 
                color={color} 
                weight={2} 
                opacity={0.6}
                dashArray="4 4"
                className="laser-line"
              />
            </React.Fragment>
          );
        })}
      </MapContainer>

      <style>{`
        .laser-line { animation: dash 20s linear infinite; }
        @keyframes dash { to { stroke-dashoffset: 1000; } }
        .cyber-popup .leaflet-popup-content-wrapper { background: var(--cyber-surface); color: var(--neon-cyan); border: 1px solid var(--neon-cyan); }
        .cyber-popup .leaflet-popup-tip { background: var(--cyber-surface); }
      `}</style>
    </div>
  );
}
