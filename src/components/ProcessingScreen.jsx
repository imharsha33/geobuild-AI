import { useState, useEffect } from 'react';
import { ANALYSIS_STEPS } from '../data/analysisEngine.js';

export default function ProcessingScreen({ isActive, onComplete }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setCurrentStep(0);
      setCompletedSteps([]);
      setProgress(0);
      return;
    }

    let stepIndex = 0;
    let elapsed = 0;
    const totalTime = ANALYSIS_STEPS.reduce((s, step) => s + step.duration, 0);

    const runSteps = async () => {
      for (const step of ANALYSIS_STEPS) {
        setCurrentStep(stepIndex);
        await new Promise(res => setTimeout(res, step.duration));
        setCompletedSteps(prev => [...prev, stepIndex]);
        elapsed += step.duration;
        setProgress(Math.round((elapsed / totalTime) * 100));
        stepIndex++;
      }
      setTimeout(onComplete, 400);
    };
    runSteps();
  }, [isActive]);

  if (!isActive) return null;

  const stepGroups = [
    { label: 'Data Collection', steps: ANALYSIS_STEPS.slice(0, 3) },
    { label: 'Analysis', steps: ANALYSIS_STEPS.slice(3, 7) },
    { label: 'AI Modeling', steps: ANALYSIS_STEPS.slice(7, 10) },
  ];

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'var(--bg-secondary)',
        backdropFilter: 'blur(8px)',
      }}
    >
      <div style={{ width: '100%', maxWidth: 560, padding: '0 24px' }}>
        {/* Card */}
        <div className="card scale-in" style={{ padding: '40px', boxShadow: 'var(--shadow-xl)' }}>
          {/* Icon + title */}
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            {/* Animated icon */}
            <div style={{
              width: 72, height: 72, borderRadius: 20, margin: '0 auto 20px',
              background: 'var(--accent-light)',
              border: '1px solid var(--accent-border)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              position: 'relative',
            }}>
              <svg width="32" height="32" fill="none" stroke="var(--accent)" viewBox="0 0 24 24" strokeWidth="1.8">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              {/* Spinning ring */}
              <div style={{
                position: 'absolute', inset: -6,
                borderRadius: '50%',
                border: '2px solid var(--accent)',
                borderTopColor: 'transparent',
                animation: 'spin 1s linear infinite',
              }} />
            </div>

            <h2 style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 800, fontSize: '1.4rem',
              color: 'var(--text-primary)', marginBottom: 8,
            }}>
              Analyzing Locations
            </h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              Running multi-criteria geospatial AI model
            </p>
          </div>

          {/* Progress */}
          <div style={{ marginBottom: 32 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Progress</span>
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent)' }}>{progress}%</span>
            </div>
            <div style={{ height: 8, borderRadius: 8, background: 'var(--bg-tertiary)', overflow: 'hidden' }}>
              <div style={{
                height: '100%', borderRadius: 8,
                background: 'linear-gradient(90deg, var(--accent), #7c3aed)',
                width: `${progress}%`,
                transition: 'width 0.5s ease',
                boxShadow: '0 0 12px rgba(37,99,235,0.4)',
              }} />
            </div>
          </div>

          {/* Steps */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {ANALYSIS_STEPS.map((step, i) => {
              const done = completedSteps.includes(i);
              const active = currentStep === i && !done;
              return (
                <div
                  key={i}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 12,
                    padding: '10px 12px',
                    borderRadius: 10,
                    background: active ? 'var(--accent-light)' : done ? 'var(--success-light)' : 'var(--bg-tertiary)',
                    border: `1px solid ${active ? 'var(--accent-border)' : done ? 'rgba(5,150,105,0.2)' : 'var(--border)'}`,
                    transition: 'all 0.35s ease',
                  }}
                >
                  {/* Icon */}
                  <div style={{
                    width: 22, height: 22,
                    borderRadius: '50%',
                    flexShrink: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: done ? 'var(--success)' : active ? 'var(--accent)' : 'var(--bg-card)',
                    border: `1.5px solid ${done ? 'var(--success)' : active ? 'var(--accent)' : 'var(--border)'}`,
                    transition: 'all 0.3s',
                  }}>
                    {done ? (
                      <svg width="11" height="11" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="3">
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                    ) : active ? (
                      <div style={{
                        width: 8, height: 8, borderRadius: '50%', background: 'white',
                        animation: 'pulse 0.8s ease-in-out infinite',
                      }} />
                    ) : (
                      <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--border-strong)' }} />
                    )}
                  </div>

                  {/* Label */}
                  <span style={{
                    fontSize: '0.82rem',
                    fontWeight: active ? 600 : 500,
                    color: done ? 'var(--success)' : active ? 'var(--accent)' : 'var(--text-muted)',
                    flex: 1,
                    transition: 'color 0.3s',
                  }}>
                    {step.label}
                  </span>

                  {done && (
                    <span style={{ fontSize: '0.65rem', fontWeight: 700, color: 'var(--success)', letterSpacing: '0.05em' }}>
                      Done
                    </span>
                  )}
                  {active && (
                    <div style={{ display: 'flex', gap: 3 }}>
                      {[0, 1, 2].map(j => (
                        <div key={j} className="dot-flashing" style={{
                          width: 5, height: 5,
                          background: 'var(--accent)',
                          borderRadius: '50%',
                          animation: `bounce-dot 1.2s ${j * 0.2}s infinite ease-in-out both`,
                        }} />
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
