import { useState } from 'react';
import { CONSTRUCTION_TYPES, getSuitabilityColor, getScoreGrade } from '../data/analysisEngine.js';

function ZoneCard({ zone, constructionType, expanded, onToggle, rank }) {
  const color = getSuitabilityColor(zone.suitability);
  const grade = getScoreGrade(zone.score);
  const typeInfo = CONSTRUCTION_TYPES.find(t => t.id === constructionType);
  const medals = ['🥇', '🥈', '🥉'];

  return (
    <div
      className="card"
      style={{
        overflow: 'hidden',
        borderColor: expanded ? color : 'var(--border)',
        boxShadow: expanded ? `var(--shadow-md), 0 0 0 1px ${color}30` : 'var(--shadow-sm)',
        transition: 'all 0.25s',
      }}
    >
      {/* Header */}
      <div
        onClick={onToggle}
        style={{
          display: 'flex', alignItems: 'center', gap: 12,
          padding: '16px 20px',
          cursor: 'pointer',
          userSelect: 'none',
        }}
      >
        {/* Rank */}
        <div style={{
          width: 44, height: 44, borderRadius: 12, flexShrink: 0,
          background: `${color}15`,
          border: `1.5px solid ${color}40`,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          color,
        }}>
          <span style={{ fontSize: '1.3rem', lineHeight: 1 }}>
            {rank <= 3 ? medals[rank - 1] : `#${rank}`}
          </span>
        </div>

        {/* Info */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
            <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              {zone.name}
            </span>
            <span
              className={`badge badge-${zone.suitability === 'high' ? 'green' : zone.suitability === 'medium' ? 'orange' : 'red'}`}
              style={{ fontSize: '0.65rem' }}
            >
              {zone.suitability}
            </span>
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            {typeInfo?.emoji} {typeInfo?.label} · {zone.area} ha · Risk: {zone.riskLevel}
          </div>
        </div>

        {/* Score */}
        <div style={{ textAlign: 'right', flexShrink: 0 }}>
          <div style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: '1.8rem', fontWeight: 800, color, lineHeight: 1
          }}>
            {zone.score}
          </div>
          <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>/100</div>
        </div>

        {/* Chevron */}
        <svg
          width="18" height="18" fill="none" stroke="var(--text-muted)" viewBox="0 0 24 24" strokeWidth="2"
          style={{ transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.25s', flexShrink: 0 }}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>

      {/* Expanded */}
      {expanded && (
        <div style={{
          padding: '0 20px 20px',
          borderTop: '1px solid var(--border)',
          animation: 'fadeUp 0.25s ease-out',
        }}>
          {/* Metrics */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginTop: 16, marginBottom: 16 }}>
            {[
              { label: 'Est. Cost', val: `₹${zone.cost}Cr`, icon: '💰', color: 'var(--warning)' },
              { label: 'Proj. ROI', val: zone.roi || 'N/A', icon: '📈', color: 'var(--success)' },
              { label: 'Risk Level', val: zone.riskLevel, icon: '⚠️', color: zone.riskLevel === 'Low' ? 'var(--success)' : zone.riskLevel === 'High' ? 'var(--danger)' : 'var(--warning)' },
            ].map((m, i) => (
              <div key={i} style={{
                padding: '12px 8px', textAlign: 'center',
                borderRadius: 10,
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border)',
              }}>
                <div style={{ fontSize: '1.1rem', marginBottom: 4 }}>{m.icon}</div>
                <div style={{ fontWeight: 700, fontSize: '0.8rem', color: m.color, marginBottom: 2 }}>{m.val}</div>
                <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{m.label}</div>
              </div>
            ))}
          </div>

          {/* Pros & Cons */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--success)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                ✓ Advantages
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {zone.pros.map((p, i) => (
                  <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--success)', marginTop: 5, flexShrink: 0 }} />
                    <span style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{p}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--danger)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                ✗ Challenges
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {zone.cons.map((c, i) => (
                  <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--danger)', marginTop: 5, flexShrink: 0 }} />
                    <span style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{c}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Coords */}
          <div style={{
            marginTop: 14, padding: '8px 12px', borderRadius: 8,
            background: 'var(--bg-tertiary)', border: '1px solid var(--border)',
            display: 'flex', alignItems: 'center', gap: 8,
          }}>
            <span>📍</span>
            <span style={{ fontFamily: 'monospace', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              {zone.lat.toFixed(4)}°N, {zone.lng.toFixed(4)}°E
            </span>
            <span style={{ marginLeft: 'auto', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              {zone.area} hectares
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

export default function RecommendationsPanel({ zones, constructionType, onDownloadReport }) {
  const [expandedId, setExpandedId] = useState(zones?.[0]?.id);

  if (!zones?.length) return null;

  const topZone = zones[0];
  const typeInfo = CONSTRUCTION_TYPES.find(t => t.id === constructionType);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* AI Summary */}
      <div
        className="card"
        style={{
          padding: '20px',
          background: 'linear-gradient(135deg, var(--accent-light), rgba(124,58,237,0.05))',
          borderColor: 'var(--accent-border)',
        }}
      >
        <div style={{ display: 'flex', gap: 12 }}>
          <div style={{
            width: 40, height: 40, borderRadius: 10, flexShrink: 0,
            background: 'var(--accent-light)',
            border: '1px solid var(--accent-border)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="20" height="20" fill="none" stroke="var(--accent)" viewBox="0 0 24 24" strokeWidth="2">
              <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 16v-4M12 8h.01" />
            </svg>
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--accent)', marginBottom: 8, letterSpacing: '0.02em' }}>
              AI Recommendation Summary
            </div>
            <p style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
              Based on MCDA analysis of <strong style={{ color: 'var(--text-primary)' }}>{zones.length} candidate zones</strong> for{' '}
              <strong style={{ color: typeInfo?.color }}>{typeInfo?.emoji} {typeInfo?.label}</strong> construction,
              the model recommends <strong style={{ color: getSuitabilityColor('high') }}>{topZone.name}</strong> with a score of{' '}
              <strong style={{ color: 'var(--accent)' }}>{topZone.score}/100</strong>.
              {constructionType !== 'park' && topZone.roi && <> Projected ROI: <strong style={{ color: 'var(--success)' }}>{topZone.roi}</strong>.</>}
            </p>
          </div>
        </div>
      </div>

      {/* Zone header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>
          Ranked Zones ({zones.length})
        </span>
        <span className="badge badge-blue" style={{ fontSize: '0.7rem' }}>
          Sorted by AI Score
        </span>
      </div>

      {/* Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {zones.map((zone, i) => (
          <ZoneCard
            key={zone.id}
            zone={zone}
            constructionType={constructionType}
            rank={i + 1}
            expanded={expandedId === zone.id}
            onToggle={() => setExpandedId(expandedId === zone.id ? null : zone.id)}
          />
        ))}
      </div>

      {/* Actions */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <button
          onClick={onDownloadReport}
          className="btn btn-primary"
          style={{ padding: '12px', borderRadius: 10 }}
        >
          <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Export Report
        </button>
        <button
          className="btn btn-secondary"
          style={{ padding: '12px', borderRadius: 10 }}
        >
          <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
            <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
          </svg>
          Get GeoJSON
        </button>
      </div>
    </div>
  );
}
