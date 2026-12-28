import React, { useEffect, useRef } from 'react';
import { useAnalytics } from '../hooks/useAnalytics';

// Dynamically import Leaflet to avoid SSR issues
let L = null;
try { L = require('leaflet'); } catch {}

const SEVERITY_COLORS = ['#22c55e', '#eab308', '#f97316', '#ef4444'];

function getColor(count) {
  if (count > 100) return '#ef4444';
  if (count > 30) return '#f97316';
  if (count > 10) return '#eab308';
  return '#22c55e';
}

export default function MapPage() {
  const { geoPoints, loading } = useAnalytics(30000);
  const mapRef = useRef(null);
  const leafletMap = useRef(null);
  const markersLayer = useRef(null);

  useEffect(() => {
    if (!L || !mapRef.current || leafletMap.current) return;

    // Dark tile layer
    leafletMap.current = L.map(mapRef.current, {
      center: [20, 0],
      zoom: 2,
      zoomControl: true,
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://carto.com/">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 19,
    }).addTo(leafletMap.current);

    markersLayer.current = L.layerGroup().addTo(leafletMap.current);

    return () => {
      if (leafletMap.current) {
        leafletMap.current.remove();
        leafletMap.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!L || !leafletMap.current || !markersLayer.current || !geoPoints?.length) return;

    markersLayer.current.clearLayers();

    geoPoints.forEach(point => {
      if (!point.lat || !point.lon) return;
      const color = getColor(point.count);
      const radius = Math.min(6 + Math.log2(point.count + 1) * 3, 22);

      const circle = L.circleMarker([point.lat, point.lon], {
        radius,
        fillColor: color,
        color: color,
        weight: 1,
        opacity: 0.8,
        fillOpacity: 0.45,
      });

      circle.bindPopup(`
        <div style="color:#0f172a;font-family:monospace;font-size:13px;">
          <strong>${point.country || 'Unknown'}</strong><br/>
          Attacks: <strong>${point.count}</strong><br/>
          Coords: ${point.lat.toFixed(2)}, ${point.lon.toFixed(2)}
        </div>
      `);

      markersLayer.current.addLayer(circle);
    });
  }, [geoPoints]);

  const totalPoints = geoPoints?.length || 0;
  const totalAttacks = geoPoints?.reduce((s, p) => s + p.count, 0) || 0;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: '#f8fafc' }}>◎ Geo Attack Map</h1>
          <p style={{ color: '#64748b', fontSize: 13, marginTop: 4 }}>
            Live heatmap of attack origins worldwide
          </p>
        </div>
        <div style={{ display: 'flex', gap: 16 }}>
          <Stat label="Unique Locations" value={totalPoints} />
          <Stat label="Total Attacks Mapped" value={totalAttacks.toLocaleString()} />
        </div>
      </div>

      {/* Map container */}
      <div style={{ position: 'relative', borderRadius: 12, overflow: 'hidden',
        border: '1px solid #1e293b', height: 520 }}>
        <div ref={mapRef} style={{ height: '100%', width: '100%' }} />

        {loading && (
          <div style={{ position: 'absolute', top: 12, right: 12, zIndex: 1000,
            background: '#0d1117', border: '1px solid #1e293b', borderRadius: 8,
            padding: '8px 14px', fontSize: 12, color: '#64748b' }}>
            Loading geo data...
          </div>
        )}
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', gap: 20, marginTop: 16, padding: '14px 20px',
        background: '#0d1117', border: '1px solid #1e293b', borderRadius: 10, alignItems: 'center' }}>
        <span style={{ fontSize: 12, color: '#64748b' }}>Intensity:</span>
        {[
          { color: '#22c55e', label: '1–10 attacks' },
          { color: '#eab308', label: '11–30 attacks' },
          { color: '#f97316', label: '31–100 attacks' },
          { color: '#ef4444', label: '100+ attacks' },
        ].map(l => (
          <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: l.color }} />
            <span style={{ fontSize: 12, color: '#94a3b8' }}>{l.label}</span>
          </div>
        ))}
      </div>

      {/* Top locations table */}
      <div style={{ marginTop: 16, background: '#0d1117', border: '1px solid #1e293b',
        borderRadius: 12, overflow: 'hidden' }}>
        <div style={{ padding: '14px 20px', borderBottom: '1px solid #1e293b',
          fontSize: 12, color: '#475569', textTransform: 'uppercase', letterSpacing: 0.6 }}>
          Top Attack Origins
        </div>
        {(geoPoints || []).slice(0, 10).map((p, i) => {
          const max = geoPoints[0]?.count || 1;
          return (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14,
              padding: '10px 20px', borderTop: i > 0 ? '1px solid #111827' : 'none' }}>
              <span style={{ fontSize: 12, color: '#475569', width: 20 }}>{i + 1}</span>
              <span style={{ fontSize: 13, color: '#94a3b8', width: 140 }}>{p.country || 'Unknown'}</span>
              <div style={{ flex: 1, background: '#1e293b', borderRadius: 4, height: 6, overflow: 'hidden' }}>
                <div style={{ width: `${(p.count / max) * 100}%`, height: '100%',
                  background: getColor(p.count), borderRadius: 4 }} />
              </div>
              <span style={{ fontSize: 12, color: '#64748b', width: 60, textAlign: 'right' }}>
                {p.count.toLocaleString()}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div style={{ background: '#0d1117', border: '1px solid #1e293b', borderRadius: 10,
      padding: '10px 18px', textAlign: 'center' }}>
      <div style={{ fontSize: 20, fontWeight: 700, color: '#f8fafc' }}>{value}</div>
      <div style={{ fontSize: 11, color: '#64748b', marginTop: 2 }}>{label}</div>
    </div>
  );
}
