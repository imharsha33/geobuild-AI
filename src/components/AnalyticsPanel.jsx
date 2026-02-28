import { useState, useEffect } from 'react';
import {
  RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  AreaChart, Area,
  Cell,
} from 'recharts';
import { RADAR_LABELS, getRadarData, getSuitabilityColor, getScoreGrade } from '../data/analysisEngine.js';

function ScoreCircle({ score, label, color }) {
  const [anim, setAnim] = useState(0);

  useEffect(() => {
    let v = 0;
    const step = score / 60;
    const t = setInterval(() => {
      v += step;
      if (v >= score) { setAnim(score); clearInterval(t); }
      else setAnim(Math.round(v));
    }, 20);
    return () => clearInterval(t);
  }, [score]);

  const r = 36;
  const circumference = 2 * Math.PI * r;
  const grade = getScoreGrade(score);

  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ position: 'relative', width: 100, height: 100, margin: '0 auto 8px' }}>
        <svg width="100" height="100" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r={r} fill="none" stroke="var(--bg-tertiary)" strokeWidth="8" />
          <circle
            cx="50" cy="50" r={r} fill="none"
            stroke={color} strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference - (anim / 100) * circumference}
            style={{ transform: 'rotate(-90deg)', transformOrigin: '50px 50px', transition: 'stroke-dashoffset 0.1s ease', filter: `drop-shadow(0 0 4px ${color}80)` }}
          />
          <text x="50" y="46" textAnchor="middle" fill="var(--text-primary)" fontSize="18" fontWeight="800" fontFamily="Plus Jakarta Sans">
            {anim}
          </text>
          <text x="50" y="60" textAnchor="middle" fill={color} fontSize="10" fontWeight="700">
            {grade.grade}
          </text>
        </svg>
      </div>
      <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{label}</div>
      <div style={{ fontSize: '0.7rem', color, fontWeight: 700, marginTop: 2 }}>{grade.label}</div>
    </div>
  );
}

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip" style={{ padding: '10px 14px' }}>
      <div style={{ fontWeight: 700, color: 'var(--text-primary)', marginBottom: 6, fontSize: '0.8rem' }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color || 'var(--accent)', fontSize: '0.78rem' }}>
          {p.name}: <strong>{p.value}</strong>
        </div>
      ))}
    </div>
  );
}

export default function AnalyticsPanel({ zones, constructionType }) {
  const topZone = zones?.[0];
  if (!topZone) return null;

  const radarData = RADAR_LABELS.map((label, i) => ({
    subject: label,
    score: getRadarData(topZone)[i],
    fullMark: 100,
  }));

  const barData = zones?.slice(0, 5).map(z => ({
    name: z.name.split(' ')[0],
    score: z.score,
    color: getSuitabilityColor(z.suitability),
  }));

  const roiData = [2025, 2027, 2029, 2031, 2033, 2035].map((yr, i) => ({
    year: yr,
    roi: Math.round(12 + i * 3.5 + Math.sin(i) * 2),
  }));

  const metricBars = [
    { label: 'Road Access', val: Math.round(topZone.metrics.road_accessibility * 100), color: 'var(--accent)' },
    { label: 'Population', val: Math.round(topZone.metrics.population_density * 100), color: '#7c3aed' },
    { label: 'Flood Safety', val: Math.round((1 - topZone.metrics.flood_risk) * 100), color: 'var(--success)' },
    { label: 'Air Quality', val: Math.round((1 - topZone.metrics.pollution) * 100), color: 'var(--warning)' },
    { label: 'Tech Infra', val: Math.round(topZone.metrics.tech_infrastructure * 100), color: '#a78bfa' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Scores */}
      <div className="card" style={{ padding: '24px' }}>
        <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: 20, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          Top Zone Scores — {topZone.name}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          <ScoreCircle score={topZone.score} label="Suitability" color="var(--accent)" />
          <ScoreCircle score={Math.round((1 - topZone.metrics.flood_risk) * 100)} label="Safety Rating" color="var(--success)" />
          <ScoreCircle score={Math.round(topZone.metrics.road_accessibility * 100)} label="Accessibility" color="#7c3aed" />
        </div>
      </div>

      {/* Radar chart */}
      <div className="card" style={{ padding: '24px' }}>
        <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: 16, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          Multi-Criteria Analysis
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <RadarChart data={radarData}>
            <PolarGrid stroke="var(--border)" />
            <PolarAngleAxis
              dataKey="subject"
              tick={{ fill: 'var(--text-muted)', fontSize: 11, fontFamily: 'Inter' }}
            />
            <Radar name="Score" dataKey="score" stroke="var(--accent)" fill="var(--accent)" fillOpacity={0.15} strokeWidth={2} />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* Zone comparison */}
      <div className="card" style={{ padding: '24px' }}>
        <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: 16, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          Zone Score Comparison
        </div>
        <ResponsiveContainer width="100%" height={150}>
          <BarChart data={barData} margin={{ top: 4, right: 0, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="name" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
            <YAxis domain={[0, 100]} tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="score" name="Score" radius={[6, 6, 0, 0]}>
              {barData?.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* ROI forecast */}
      {constructionType !== 'park' && (
        <div className="card" style={{ padding: '24px' }}>
          <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: 16, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            ROI Forecast (%)
          </div>
          <ResponsiveContainer width="100%" height={140}>
            <AreaChart data={roiData} margin={{ top: 4, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="roiGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--success)" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="var(--success)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="year" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
              <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="roi" stroke="var(--success)" fill="url(#roiGrad)" strokeWidth={2.5} name="ROI %" dot={{ r: 4, fill: 'var(--success)' }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Metric bars */}
      <div className="card" style={{ padding: '24px' }}>
        <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: 16, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          Factor Breakdown
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {metricBars.map((m, i) => (
            <div key={i}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{m.label}</span>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: m.color }}>{m.val}%</span>
              </div>
              <div style={{ height: 6, borderRadius: 6, background: 'var(--bg-tertiary)', overflow: 'hidden' }}>
                <div
                  style={{
                    height: '100%', borderRadius: 6,
                    width: `${m.val}%`,
                    background: `linear-gradient(90deg, ${m.color}80, ${m.color})`,
                    animation: `progress-fill 1s ease-out ${i * 0.12}s both`,
                    transformOrigin: 'left',
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
