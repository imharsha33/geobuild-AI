import { useEffect, useRef, useState, Component } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { getSuitabilityColor } from '../data/analysisEngine.js';

// Fix default icon paths
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const MAP_STYLES = {
  streets_light: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
  streets_dark: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
  satellite: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
  terrain: 'https://tile.opentopomap.org/{z}/{x}/{y}.png',
};
const ATTRIBUTION = '&copy; <a href="https://carto.com/">CARTO</a> &copy; <a href="https://openstreetmap.org">OpenStreetMap</a>';

function createZoneIcon(zone, isSelected) {
  const color = getSuitabilityColor(zone.suitability);
  const size = isSelected ? 52 : 44;
  return L.divIcon({
    html: `<div style="
      width:${size}px;height:${size}px;border-radius:50%;
      background:${color};border:3px solid white;
      box-shadow:0 2px 14px rgba(0,0,0,0.28),0 0 0 ${isSelected ? '4px' : '0px'} ${color}55;
      display:flex;flex-direction:column;align-items:center;justify-content:center;
      color:white;font-weight:800;font-family:'Inter',sans-serif;
      transition:all 0.2s;cursor:pointer;font-size:${isSelected ? 14 : 12}px;line-height:1.1;
    ">
      <span>${zone.score}</span>
      <span style="font-size:9px;opacity:0.85;">#${zone.rank}</span>
    </div>`,
    className: '',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -(size / 2) - 8],
  });
}

function MapView({ zones, location, baseLayer, showHeatmap }) {
  const mapContainer = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef([]);
  const circlesRef = useRef([]);
  const tileRef = useRef(null);
  const [selectedZone, setSelectedZone] = useState(null);
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

  // Initialize map once
  useEffect(() => {
    if (mapRef.current) return;
    const center = [location?.lat || 13.0827, location?.lng || 80.2707];
    const map = L.map(mapContainer.current, { center, zoom: 13, zoomControl: true });
    mapRef.current = map;

    // Initial tile layer
    const url = baseLayer === 'satellite' ? MAP_STYLES.satellite
      : baseLayer === 'terrain' ? MAP_STYLES.terrain
        : isDark ? MAP_STYLES.streets_dark : MAP_STYLES.streets_light;
    tileRef.current = L.tileLayer(url, { attribution: ATTRIBUTION, maxZoom: 19 }).addTo(map);

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Update tile layer when layer changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const url = baseLayer === 'satellite' ? MAP_STYLES.satellite
      : baseLayer === 'terrain' ? MAP_STYLES.terrain
        : isDark ? MAP_STYLES.streets_dark : MAP_STYLES.streets_light;
    if (tileRef.current) { map.removeLayer(tileRef.current); }
    tileRef.current = L.tileLayer(url, { attribution: ATTRIBUTION, maxZoom: 19 }).addTo(map);
  }, [baseLayer, isDark]);

  // Update markers & circles when zones change
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !zones) return;

    // Clear previous
    markersRef.current.forEach(m => map.removeLayer(m));
    circlesRef.current.forEach(c => map.removeLayer(c));
    markersRef.current = [];
    circlesRef.current = [];

    zones.forEach(zone => {
      const color = getSuitabilityColor(zone.suitability);

      // Heatmap circle
      if (showHeatmap) {
        const circle = L.circle([zone.lat, zone.lng], {
          radius: 700,
          color,
          fillColor: color,
          fillOpacity: 0.12,
          weight: 1.5,
          opacity: 0.4,
        }).addTo(map);
        circlesRef.current.push(circle);
      }

      // Marker
      const marker = L.marker([zone.lat, zone.lng], { icon: createZoneIcon(zone, false) });
      const popupContent = `
        <div style="min-width:220px;padding:16px;font-family:'Inter',sans-serif;">
          <div style="display:flex;align-items:center;gap:10px;padding-bottom:12px;margin-bottom:12px;border-bottom:1px solid #e2e8f0;">
            <div style="width:40px;height:40px;border-radius:10px;background:${color};display:flex;align-items:center;justify-content:center;color:#fff;font-weight:800;font-size:1rem;flex-shrink:0;">#${zone.rank}</div>
            <div>
              <div style="font-weight:700;font-size:0.9rem;color:#0f172a;">${zone.name}</div>
              <div style="font-size:0.7rem;color:#94a3b8;">${zone.lat.toFixed(4)}°N, ${zone.lng.toFixed(4)}°E</div>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-bottom:12px;">
            <div style="text-align:center;padding:8px 4px;border-radius:8px;background:#f8fafc;border:1px solid #e2e8f0;">
              <div style="font-weight:700;font-size:0.85rem;color:${color};">${zone.score}</div>
              <div style="font-size:0.65rem;color:#94a3b8;">Score</div>
            </div>
            <div style="text-align:center;padding:8px 4px;border-radius:8px;background:#f8fafc;border:1px solid #e2e8f0;">
              <div style="font-weight:700;font-size:0.85rem;color:#d97706;">₹${zone.cost}Cr</div>
              <div style="font-size:0.65rem;color:#94a3b8;">Cost</div>
            </div>
            <div style="text-align:center;padding:8px 4px;border-radius:8px;background:#f8fafc;border:1px solid #e2e8f0;">
              <div style="font-weight:700;font-size:0.85rem;color:${zone.riskLevel === 'Low' ? '#059669' : zone.riskLevel === 'High' ? '#dc2626' : '#d97706'};">${zone.riskLevel}</div>
              <div style="font-size:0.65rem;color:#94a3b8;">Risk</div>
            </div>
          </div>
          <div style="font-size:0.7rem;font-weight:600;color:#059669;margin-bottom:4px;">✓ Key Advantages</div>
          ${zone.pros.slice(0, 2).map(p => `<div style="font-size:0.75rem;color:#475569;padding:2px 0 2px 8px;">· ${p}</div>`).join('')}
          <div style="text-align:center;margin-top:10px;">
            <span style="
              display:inline-block;padding:3px 10px;border-radius:100px;
              font-size:0.7rem;font-weight:700;
              background:${zone.suitability === 'high' ? '#ecfdf5' : zone.suitability === 'medium' ? '#fffbeb' : '#fef2f2'};
              color:${zone.suitability === 'high' ? '#059669' : zone.suitability === 'medium' ? '#d97706' : '#dc2626'};
              border:1px solid ${zone.suitability === 'high' ? 'rgba(5,150,105,0.2)' : zone.suitability === 'medium' ? 'rgba(217,119,6,0.2)' : 'rgba(220,38,38,0.2)'};
            ">${zone.suitability.toUpperCase()} SUITABILITY</span>
          </div>
        </div>
      `;
      marker.bindPopup(L.popup({ maxWidth: 260, className: 'geobuild-popup' }).setContent(popupContent));
      marker.addTo(map);
      markersRef.current.push(marker);
    });

    // Fly to best zone
    if (zones.length > 0) {
      map.flyTo([zones[0].lat, zones[0].lng], 13, { animate: true, duration: 1.2 });
    }
  }, [zones, showHeatmap]);

  return <div ref={mapContainer} style={{ width: '100%', height: '100%' }} />;
}

export default function MapPanel({ zones, constructionType, location }) {
  const [selectedZone, setSelectedZone] = useState(null);
  const [baseLayer, setBaseLayer] = useState('streets');
  const [showHeatmap, setShowHeatmap] = useState(true);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* Toolbar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
        <div style={{
          display: 'flex', background: 'var(--bg-tertiary)',
          borderRadius: 8, padding: 3, border: '1px solid var(--border)', gap: 2,
        }}>
          {['streets', 'satellite', 'terrain'].map(l => (
            <button
              key={l}
              onClick={() => setBaseLayer(l)}
              style={{
                padding: '5px 12px', borderRadius: 6, fontSize: '0.75rem', fontWeight: 600,
                cursor: 'pointer', border: 'none',
                background: baseLayer === l ? 'var(--bg-card)' : 'transparent',
                color: baseLayer === l ? 'var(--accent)' : 'var(--text-muted)',
                boxShadow: baseLayer === l ? 'var(--shadow-sm)' : 'none',
                transition: 'all 0.15s', textTransform: 'capitalize',
              }}
            >
              {l}
            </button>
          ))}
        </div>

        <button
          onClick={() => setShowHeatmap(h => !h)}
          style={{
            display: 'flex', alignItems: 'center', gap: 6,
            padding: '6px 14px', borderRadius: 8, fontSize: '0.75rem', fontWeight: 600,
            cursor: 'pointer', border: '1.5px solid',
            background: showHeatmap ? 'var(--accent-light)' : 'transparent',
            borderColor: showHeatmap ? 'var(--accent-border)' : 'var(--border)',
            color: showHeatmap ? 'var(--accent)' : 'var(--text-muted)',
            transition: 'all 0.15s',
          }}
        >
          🌡 Heatmap
        </button>

        <div className="badge badge-blue" style={{ marginLeft: 'auto' }}>
          {zones?.length} zones analyzed
        </div>
      </div>

      {/* Map container */}
      <div style={{
        borderRadius: 16, overflow: 'hidden',
        border: '1px solid var(--border)', boxShadow: 'var(--shadow-md)',
        height: 480, position: 'relative',
      }}>
        <MapView
          zones={zones}
          location={location}
          baseLayer={baseLayer}
          showHeatmap={showHeatmap}
        />

        {/* Location label */}
        <div style={{
          position: 'absolute', top: 10, left: '50%', transform: 'translateX(-50%)',
          zIndex: 1000, background: 'var(--bg-card)',
          border: '1px solid var(--border)', borderRadius: 8,
          padding: '4px 12px', fontSize: '0.72rem', color: 'var(--text-muted)',
          fontWeight: 500, boxShadow: 'var(--shadow-sm)', pointerEvents: 'none',
          whiteSpace: 'nowrap',
        }}>
          📍 {location?.name || 'Selected Location'} · Click markers to explore
        </div>

        {/* Legend */}
        <div style={{
          position: 'absolute', bottom: 20, left: 12, zIndex: 1000,
          background: 'var(--bg-card)', border: '1px solid var(--border)',
          borderRadius: 10, padding: '10px 14px', boxShadow: 'var(--shadow-md)', minWidth: 130,
        }}>
          <div style={{ fontSize: '0.65rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: 8, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            Suitability
          </div>
          {[['#059669', 'High (75–100)'], ['#d97706', 'Medium (55–74)'], ['#dc2626', 'Low (<55)']].map(([c, l]) => (
            <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 5 }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: c, flexShrink: 0 }} />
              <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>{l}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Zone quick cards */}
      {zones && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 10 }}>
          {zones.map(zone => {
            const color = getSuitabilityColor(zone.suitability);
            const isActive = selectedZone?.id === zone.id;
            return (
              <button
                key={zone.id}
                onClick={() => setSelectedZone(isActive ? null : zone)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: '12px 14px', borderRadius: 10, cursor: 'pointer',
                  border: `1.5px solid ${isActive ? color : 'var(--border)'}`,
                  background: isActive ? `${color}10` : 'var(--bg-card)',
                  transition: 'all 0.2s', textAlign: 'left',
                  boxShadow: isActive ? `0 2px 8px ${color}30` : 'none',
                }}
              >
                <div style={{
                  width: 36, height: 36, borderRadius: 8, flexShrink: 0,
                  background: color, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#fff', fontWeight: 800, fontSize: '0.85rem',
                }}>
                  #{zone.rank}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.8rem', color: 'var(--text-primary)', marginBottom: 2 }}>
                    {zone.name}
                  </div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                    Score: <strong style={{ color }}>{zone.score}</strong>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Leaflet popup style override */}
      <style>{`
        .geobuild-popup .leaflet-popup-content-wrapper {
          border-radius: 14px !important;
          box-shadow: 0 10px 40px rgba(0,0,0,0.12) !important;
          border: 1px solid #e2e8f0 !important;
          padding: 0 !important;
        }
        .geobuild-popup .leaflet-popup-content { margin: 0 !important; }
        .geobuild-popup .leaflet-popup-tip-container { display: none; }
        .leaflet-control-zoom a {
          border-radius: 8px !important;
          font-size: 16px !important;
          width: 32px !important; height: 32px !important;
          line-height: 32px !important;
        }
      `}</style>
    </div>
  );
}
