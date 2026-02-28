import { useState, useEffect } from 'react';

const ROTATING_WORDS = ['Hospitals', 'Schools', 'Residences', 'Industries', 'Malls', 'Parks', 'Offices', 'Townships'];

const FEATURES = [
  {
    icon: (
      <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.8">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
      </svg>
    ),
    title: 'Geospatial Analysis',
    desc: 'Analyzes terrain, elevation, flood zones, and soil data to surface optimal build sites.',
    color: '#2563eb',
  },
  {
    icon: (
      <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.8">
        <path d="m3 3 7.07 16.97 2.51-7.39 7.39-2.51L3 3z" /><path d="m13 13 6 6" />
      </svg>
    ),
    title: 'MCDA AI Scoring',
    desc: 'Multi-Criteria Decision Analysis with weighted scoring across 12+ urban factors.',
    color: '#7c3aed',
  },
  {
    icon: (
      <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.8">
        <path d="M18 20V10M12 20V4M6 20v-6" />
      </svg>
    ),
    title: 'ROI Prediction',
    desc: 'Machine learning models forecast 5-year returns based on location trajectories.',
    color: '#059669',
  },
  {
    icon: (
      <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.8">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: 'Risk Assessment',
    desc: 'Comprehensive flood, seismic, pollution, and regulatory risk mapping.',
    color: '#d97706',
  },
];

const STATS = [
  { val: '2,400+', label: 'Cities Analyzed' },
  { val: '98K+', label: 'Analyses Done' },
  { val: '94%', label: 'Accuracy Rate' },
  { val: '8', label: 'Project Types' },
];

export default function HeroSection({ onStart }) {
  const [wordIndex, setWordIndex] = useState(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const t = setInterval(() => {
      setAnimating(true);
      setTimeout(() => {
        setWordIndex(i => (i + 1) % ROTATING_WORDS.length);
        setAnimating(false);
      }, 300);
    }, 2500);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg-secondary)' }}>
      {/* Hero content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 pt-24 pb-16 max-w-5xl mx-auto w-full">
        {/* Badge */}
        <div className="badge badge-blue mb-8 fade-up" style={{ padding: '6px 14px' }}>
          <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
          </svg>
          AI-Powered · Real-time Geospatial Intelligence
        </div>

        {/* Main Heading */}
        <h1
          className="text-center mb-6 fade-up delay-100"
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 'clamp(2.4rem, 5.5vw, 4rem)',
            fontWeight: 800,
            lineHeight: 1.15,
            color: 'var(--text-primary)',
            letterSpacing: '-0.02em',
          }}
        >
          Find the perfect site for<br />
          <span
            className="gradient-text"
            style={{
              opacity: animating ? 0 : 1,
              transform: animating ? 'translateY(8px)' : 'translateY(0)',
              transition: 'all 0.3s ease',
              display: 'inline-block',
            }}
          >
            {ROTATING_WORDS[wordIndex]}
          </span>
        </h1>

        {/* Subtext */}
        <p
          className="text-center mb-10 fade-up delay-200"
          style={{
            fontSize: 'clamp(1rem, 2vw, 1.2rem)',
            color: 'var(--text-secondary)',
            maxWidth: 560,
            lineHeight: 1.7,
          }}
        >
          GeoBuild AI analyzes geospatial data, urban metrics, and market trends to recommend the best construction locations — ranked, explained, and mapped.
        </p>

        {/* CTA */}
        <div className="flex flex-wrap gap-3 justify-center mb-16 fade-up delay-300">
          <button
            onClick={onStart}
            className="btn btn-primary"
            style={{ padding: '14px 32px', fontSize: '1rem', borderRadius: '12px' }}
          >
            <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
            </svg>
            Start Free Analysis
          </button>
          <button
            className="btn btn-secondary"
            style={{ padding: '14px 28px', fontSize: '1rem', borderRadius: '12px' }}
          >
            <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <circle cx="12" cy="12" r="10" /><polygon points="10 8 16 12 10 16 10 8" />
            </svg>
            Watch Demo
          </button>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-2xl fade-up delay-400">
          {STATS.map((s, i) => (
            <div
              key={i}
              className="stat-card text-center"
              style={{ padding: '16px 12px' }}
            >
              <div
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: '1.6rem',
                  fontWeight: 800,
                  color: 'var(--accent)',
                  lineHeight: 1,
                  marginBottom: 4,
                }}
              >
                {s.val}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Features section */}
      <div style={{ background: 'var(--bg-card)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', padding: '4rem 1.5rem' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '1.6rem',
                fontWeight: 700,
                color: 'var(--text-primary)',
                marginBottom: 8,
              }}
            >
              Powered by advanced AI & GIS
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Every recommendation is backed by data science and spatial intelligence
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURES.map((f, i) => (
              <div
                key={i}
                className="card card-lift fade-up"
                style={{ padding: '24px', animationDelay: `${i * 0.1}s` }}
              >
                <div
                  style={{
                    width: 48, height: 48,
                    borderRadius: 12,
                    background: `${f.color}14`,
                    border: `1px solid ${f.color}28`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: f.color,
                    marginBottom: 16,
                  }}
                >
                  {f.icon}
                </div>
                <h3
                  style={{
                    fontWeight: 700,
                    fontSize: '0.95rem',
                    color: 'var(--text-primary)',
                    marginBottom: 6,
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                  }}
                >
                  {f.title}
                </h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
