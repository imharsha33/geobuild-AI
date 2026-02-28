import { useState, useEffect, useRef, Suspense, lazy, Component } from 'react';
import Header from './components/Header.jsx';
import HeroSection from './components/HeroSection.jsx';
import InputPanel from './components/InputPanel.jsx';
import ProcessingScreen from './components/ProcessingScreen.jsx';
const MapPanel = lazy(() => import('./components/MapPanel.jsx'));
import AnalyticsPanel from './components/AnalyticsPanel.jsx';
import RecommendationsPanel from './components/RecommendationsPanel.jsx';
import ChatAssistant from './components/ChatAssistant.jsx';
import { generateZones, CONSTRUCTION_TYPES } from './data/analysisEngine.js';
import { ThemeProvider } from './context/ThemeContext.jsx';
import './index.css';

class ErrorBoundary extends Component {
  constructor(props) { super(props); this.state = { hasError: false, error: null }; }
  static getDerivedStateFromError(error) { return { hasError: true, error }; }
  componentDidCatch(err, info) { console.error('App error:', err, info); }
  render() {
    if (this.state.hasError) return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, padding: 32, background: 'var(--bg-secondary)' }}>
        <div style={{ fontSize: '2.5rem' }}>⚠️</div>
        <div style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--text-primary)' }}>Something went wrong</div>
        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', maxWidth: 400, textAlign: 'center' }}>{this.state.error?.message}</div>
        <button onClick={() => this.setState({ hasError: false })} className="btn btn-primary" style={{ marginTop: 8 }}>Try again</button>
      </div>
    );
    return this.props.children;
  }
}

function AppInner() {
  const [phase, setPhase] = useState('hero');
  const [activeTab, setActiveTab] = useState('analyze');
  const [analysisParams, setAnalysisParams] = useState(null);
  const [zones, setZones] = useState(null);
  const [inputVisible, setInputVisible] = useState(false);
  const dashboardRef = useRef(null);

  useEffect(() => {
    if (phase === 'input') {
      setTimeout(() => setInputVisible(true), 80);
    } else {
      setInputVisible(false);
    }
  }, [phase]);

  const handleStart = () => {
    setPhase('input');
    setActiveTab('analyze');
    setTimeout(() => dashboardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 200);
  };

  const handleAnalyze = (params) => {
    setAnalysisParams(params);
    setPhase('processing');
  };

  const handleProcessingComplete = () => {
    const generated = generateZones(
      analysisParams.constructionType,
      analysisParams.location.lat,
      analysisParams.location.lng
    );
    setZones(generated);
    setPhase('results');
    setActiveTab('zones');
    setTimeout(() => dashboardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 300);
  };

  const handleReset = () => {
    setPhase('input');
    setZones(null);
    setAnalysisParams(null);
    setActiveTab('analyze');
  };

  const handleDownloadReport = () => {
    if (!analysisParams || !zones) return;
    const typeInfo = CONSTRUCTION_TYPES.find(t => t.id === analysisParams.constructionType);
    const topZone = zones[0];
    const report = `
GEOBUILD AI — CONSTRUCTION SUITABILITY REPORT
Generated: ${new Date().toLocaleString()}
================================================================

ANALYSIS PARAMETERS
Location: ${analysisParams.location.name}
Construction Type: ${typeInfo?.label}
Coordinates: ${analysisParams.location.lat.toFixed(4)}°N, ${analysisParams.location.lng.toFixed(4)}°E
Budget: ₹${analysisParams.budget} Crores
Risk Tolerance: ${analysisParams.riskTolerance}%

EXECUTIVE SUMMARY
AI analyzed ${zones.length} candidate zones using MCDA.
Recommended Zone: ${topZone.name}
Overall Suitability Score: ${topZone.score}/100
Risk Level: ${topZone.riskLevel}
Estimated Cost: ₹${topZone.cost} Crores
Projected ROI: ${topZone.roi}

ZONE RANKINGS
${zones.map((z, i) => `
#${i + 1} ${z.name}
Score: ${z.score}/100 | Suitability: ${z.suitability.toUpperCase()} | Risk: ${z.riskLevel}
Est. Cost: ₹${z.cost}Cr | ROI: ${z.roi} | Area: ${z.area} ha
Coords: ${z.lat.toFixed(4)}°N, ${z.lng.toFixed(4)}°E

Advantages:
${z.pros.map(p => `  + ${p}`).join('\n')}

Challenges:
${z.cons.map(c => `  - ${c}`).join('\n')}
`).join('\n---\n')}

================================================================
GeoBuild AI v2.4.1 | Powered by GeoSpatial Intelligence Engine
================================================================
    `.trim();

    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `GeoBuildAI_Report_${analysisParams.location.name.replace(/[^a-z0-9]/gi, '_')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const typeInfo = analysisParams ? CONSTRUCTION_TYPES.find(t => t.id === analysisParams.constructionType) : null;

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-secondary)' }}>
      <ProcessingScreen isActive={phase === 'processing'} onComplete={handleProcessingComplete} />

      <Header
        activeTab={activeTab}
        onTabChange={setActiveTab}
        hasResults={phase === 'results'}
      />

      {/* Hero */}
      {phase === 'hero' && <HeroSection onStart={handleStart} />}

      {/* Dashboard */}
      {phase !== 'hero' && (
        <div ref={dashboardRef} style={{ minHeight: '100vh', paddingTop: 64 }}>
          <div style={{ maxWidth: 1280, margin: '0 auto', padding: '32px 24px' }}>
            {/* Breadcrumb bar */}
            <div
              className="card"
              style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '12px 20px', marginBottom: 24,
                flexWrap: 'wrap',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.83rem', color: 'var(--text-muted)' }}>
                <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                </svg>
                <span>GeoBuild AI</span>

                {analysisParams && (
                  <>
                    <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                    <span>{analysisParams.location.name}</span>
                    <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                    <span style={{ color: typeInfo?.color }}>{typeInfo?.emoji} {typeInfo?.label}</span>
                  </>
                )}

                {phase === 'results' && (
                  <>
                    <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                    <span className="badge badge-green" style={{ padding: '2px 8px' }}>
                      Analysis Complete
                    </span>
                  </>
                )}
              </div>

              {phase === 'results' && (
                <button
                  onClick={handleReset}
                  className="btn btn-ghost"
                  style={{ marginLeft: 'auto', padding: '6px 14px', fontSize: '0.8rem' }}
                >
                  <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <path d="M1 4v6h6M23 20v-6h-6" /><path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4-4.64 4.36A9 9 0 0 1 3.51 15" />
                  </svg>
                  New Analysis
                </button>
              )}
            </div>

            {/* ANALYZE TAB */}
            {activeTab === 'analyze' && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: 24 }}>
                <InputPanel onAnalyze={handleAnalyze} isVisible={inputVisible} />

                {/* Feature overview cards */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {/* How it works */}
                  <div className="card" style={{ padding: '24px' }}>
                    <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', marginBottom: 16, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                      How GeoBuild AI works
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                      {[
                        { step: '01', title: 'Enter Location & Project Type', desc: 'Specify the city and what you plan to build.' },
                        { step: '02', title: 'AI Runs Spatial Analysis', desc: 'The model processes GIS layers, census data, traffic, flood maps, and more.' },
                        { step: '03', title: 'View Ranked Zones on Map', desc: 'Get scored, color-coded zones on an interactive real map.' },
                        { step: '04', title: 'Explore & Export Report', desc: 'Deep dive into analytics and download a full suitability report.' },
                      ].map((s, i) => (
                        <div key={i} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                          <div style={{
                            width: 28, height: 28, borderRadius: 8, flexShrink: 0,
                            background: 'var(--accent-light)', border: '1px solid var(--accent-border)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: '0.65rem', fontWeight: 800, color: 'var(--accent)',
                          }}>
                            {s.step}
                          </div>
                          <div>
                            <div style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-primary)', marginBottom: 2 }}>{s.title}</div>
                            <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{s.desc}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Construction types support */}
                  <div className="card" style={{ padding: '24px' }}>
                    <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', marginBottom: 14, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                      Supported Project Types
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      {CONSTRUCTION_TYPES.map(t => (
                        <div
                          key={t.id}
                          style={{
                            display: 'inline-flex', alignItems: 'center', gap: 6,
                            padding: '5px 12px', borderRadius: 100, fontSize: '0.78rem', fontWeight: 500,
                            background: `${t.color}12`, border: `1px solid ${t.color}28`, color: t.color,
                          }}
                        >
                          {t.emoji} {t.label}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ZONES TAB */}
            {activeTab === 'zones' && phase === 'results' && (
              <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 24 }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', marginBottom: 14, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    Suitability Map — {analysisParams.location.name}
                  </div>
                  <ErrorBoundary>
                    <Suspense fallback={
                      <div style={{ height: 480, borderRadius: 16, border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-secondary)', flexDirection: 'column', gap: 12 }}>
                        <div style={{ width: 40, height: 40, borderRadius: '50%', border: '3px solid var(--accent)', borderTopColor: 'transparent', animation: 'spin 1s linear infinite' }} />
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Loading map...</div>
                      </div>
                    }>
                      <MapPanel zones={zones} constructionType={analysisParams.constructionType} location={analysisParams.location} />
                    </Suspense>
                  </ErrorBoundary>
                </div>
                <div style={{ overflowY: 'auto', maxHeight: '85vh' }}>
                  <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', marginBottom: 14, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    AI Recommendations
                  </div>
                  <RecommendationsPanel
                    zones={zones}
                    constructionType={analysisParams.constructionType}
                    onDownloadReport={handleDownloadReport}
                  />
                </div>
              </div>
            )}

            {/* ANALYTICS TAB */}
            {activeTab === 'analytics' && phase === 'results' && (
              <div>
                <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', marginBottom: 18, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Analytics Dashboard — {typeInfo?.emoji} {typeInfo?.label}
                </div>
                <AnalyticsPanel zones={zones} constructionType={analysisParams.constructionType} />
              </div>
            )}

            {/* MAP TAB (full map) */}
            {activeTab === 'map' && phase === 'results' && (
              <div>
                <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', marginBottom: 14, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Full Suitability Map — {analysisParams.location.name}
                </div>
                <ErrorBoundary>
                  <Suspense fallback={<div style={{ height: 480, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><div style={{ width: 40, height: 40, borderRadius: '50%', border: '3px solid var(--accent)', borderTopColor: 'transparent', animation: 'spin 1s linear infinite' }} /></div>}>
                    <MapPanel zones={zones} constructionType={analysisParams.constructionType} location={analysisParams.location} />
                  </Suspense>
                </ErrorBoundary>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Chat assistant */}
      {phase === 'results' && (
        <ChatAssistant
          zones={zones}
          constructionType={analysisParams?.constructionType}
          location={analysisParams?.location}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <ErrorBoundary>
        <AppInner />
      </ErrorBoundary>
    </ThemeProvider>
  );
}
