import { useState, useEffect, useRef, useCallback } from 'react';
import { CONSTRUCTION_TYPES, SAMPLE_LOCATIONS, geocodeIndia } from '../data/analysisEngine.js';

const PRIORITY_OPTIONS = [
  { id: 'sustainability', label: 'Eco-Friendly', icon: '🌱' },
  { id: 'roi', label: 'High ROI', icon: '📈' },
  { id: 'lowrisk', label: 'Low Risk', icon: '🛡' },
  { id: 'accessibility', label: 'Accessibility', icon: '🚦' },
];

// Popular quick-pick cities from diverse states
const QUICK_PICKS = [
  SAMPLE_LOCATIONS.find(l => l.name === 'Chennai'),
  SAMPLE_LOCATIONS.find(l => l.name === 'Bengaluru'),
  SAMPLE_LOCATIONS.find(l => l.name === 'Mumbai'),
  SAMPLE_LOCATIONS.find(l => l.name === 'Hyderabad'),
  SAMPLE_LOCATIONS.find(l => l.name === 'Delhi, Connaught Place'),
  SAMPLE_LOCATIONS.find(l => l.name === 'Kolkata'),
  SAMPLE_LOCATIONS.find(l => l.name === 'Pune'),
  SAMPLE_LOCATIONS.find(l => l.name === 'Ahmedabad'),
].filter(Boolean);

function useDebounce(fn, delay) {
  const timer = useRef(null);
  return useCallback((...args) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => fn(...args), delay);
  }, [fn, delay]);
}

export default function InputPanel({ onAnalyze, isVisible }) {
  const [query, setQuery] = useState('');
  const [selectedLoc, setSelectedLoc] = useState(null);
  const [selectedType, setSelectedType] = useState(null);
  const [budget, setBudget] = useState(50);
  const [riskTolerance, setRiskTolerance] = useState(50);
  const [priorities, setPriorities] = useState([]);

  const [suggestions, setSuggestions] = useState([]);
  const [apiSuggestions, setApiSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [searching, setSearching] = useState(false);

  const inputRef = useRef(null);
  const dropdownRef = useRef(null);

  // Local filter from 700+ pre-defined locations
  const localFilter = (val) =>
    SAMPLE_LOCATIONS.filter(l =>
      l.name.toLowerCase().includes(val.toLowerCase())
    ).slice(0, 6);

  // Debounced Nominatim API call for villages / any unlisted place
  const fetchApi = useCallback(
    useDebounce(async (val) => {
      if (val.length < 3) { setApiSuggestions([]); return; }
      setSearching(true);
      const results = await geocodeIndia(val);
      setApiSuggestions(results.slice(0, 5));
      setSearching(false);
    }, 400),
    []
  );

  const handleInput = (val) => {
    setQuery(val);
    setSelectedLoc(null);
    if (val.length < 2) {
      setSuggestions([]);
      setApiSuggestions([]);
      setShowSuggestions(false);
      return;
    }
    const local = localFilter(val);
    setSuggestions(local);
    setShowSuggestions(true);
    fetchApi(val);
  };

  const pickLocation = (loc) => {
    setQuery(loc.name);
    setSelectedLoc(loc);
    setSuggestions([]);
    setApiSuggestions([]);
    setShowSuggestions(false);
  };

  const togglePriority = (p) => {
    setPriorities(prev => prev.includes(p) ? prev.filter(x => x !== p) : [...prev, p]);
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (!dropdownRef.current?.contains(e.target)) setShowSuggestions(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const canSubmit = selectedLoc && selectedType;

  const handleSubmit = () => {
    if (!canSubmit) return;
    onAnalyze({ location: selectedLoc, constructionType: selectedType, budget, riskTolerance, priorities });
  };

  // Merge local + API results (deduplicated by lat/lng proximity)
  const allSuggestions = [
    ...suggestions,
    ...apiSuggestions.filter(a =>
      !suggestions.some(s => Math.abs(s.lat - a.lat) < 0.05 && Math.abs(s.lng - a.lng) < 0.05)
    ),
  ];

  const submitLabel = !selectedLoc && !selectedType
    ? 'Select Location & Type'
    : !selectedLoc ? 'Select a Location'
      : !selectedType ? 'Select Construction Type'
        : 'Run AI Analysis';

  return (
    <div
      className="card"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
        transition: 'all 0.6s cubic-bezier(0.25,0.46,0.45,0.94)',
        boxShadow: 'var(--shadow-lg)',
      }}
    >
      {/* Header */}
      <div style={{
        padding: '20px 24px', borderBottom: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <div style={{
          width: 32, height: 32, borderRadius: 8,
          background: 'var(--accent-light)', border: '1px solid var(--accent-border)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--accent)',
        }}>
          <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
          </svg>
        </div>
        <div>
          <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Analysis Parameters
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
            Search any city, town or village in India
          </div>
        </div>
      </div>

      <div style={{ padding: '24px' }}>
        {/* Location Search */}
        <div style={{ marginBottom: 20 }}>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: 8 }}>
            Target Location
          </label>

          <div ref={dropdownRef} style={{ position: 'relative' }}>
            {/* Input */}
            <div style={{ position: 'relative' }}>
              <div style={{
                position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)',
                color: selectedLoc ? 'var(--success)' : 'var(--text-muted)',
                flexShrink: 0,
              }}>
                {selectedLoc ? (
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                ) : searching ? (
                  <div style={{ width: 14, height: 14, borderRadius: '50%', border: '2px solid var(--accent)', borderTopColor: 'transparent', animation: 'spin 0.8s linear infinite' }} />
                ) : (
                  <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                  </svg>
                )}
              </div>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={e => handleInput(e.target.value)}
                onFocus={() => query.length >= 2 && setShowSuggestions(true)}
                placeholder="Search city, town, village, taluk..."
                className="input"
                style={{ paddingLeft: 38, paddingRight: selectedLoc ? 36 : 12 }}
              />
              {selectedLoc && (
                <button
                  onClick={() => { setQuery(''); setSelectedLoc(null); inputRef.current?.focus(); }}
                  style={{
                    position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)',
                    background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: 2,
                  }}
                >
                  <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>

            {/* Dropdown */}
            {showSuggestions && (
              <div style={{
                position: 'absolute', top: 'calc(100% + 6px)', left: 0, right: 0,
                background: 'var(--bg-card)', border: '1px solid var(--border)',
                borderRadius: 12, boxShadow: 'var(--shadow-lg)',
                overflow: 'hidden', zIndex: 200, maxHeight: 340, overflowY: 'auto',
              }}>
                {/* Local matches */}
                {suggestions.length > 0 && (
                  <>
                    <div style={{
                      padding: '6px 12px', fontSize: '0.65rem', fontWeight: 700,
                      color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em',
                      background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border)',
                    }}>
                      📍 Found in Database
                    </div>
                    {suggestions.map((s, i) => (
                      <SuggestionRow key={`l-${i}`} loc={s} onPick={pickLocation} />
                    ))}
                  </>
                )}

                {/* API matches */}
                {apiSuggestions.filter(a =>
                  !suggestions.some(s => Math.abs(s.lat - a.lat) < 0.05 && Math.abs(s.lng - a.lng) < 0.05)
                ).length > 0 && (
                    <>
                      <div style={{
                        padding: '6px 12px', fontSize: '0.65rem', fontWeight: 700,
                        color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em',
                        background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border)',
                        borderTop: suggestions.length > 0 ? '1px solid var(--border)' : 'none',
                      }}>
                        🌐 OpenStreetMap Results
                      </div>
                      {apiSuggestions
                        .filter(a => !suggestions.some(s => Math.abs(s.lat - a.lat) < 0.05 && Math.abs(s.lng - a.lng) < 0.05))
                        .map((s, i) => (
                          <SuggestionRow key={`a-${i}`} loc={s} onPick={pickLocation} showState />
                        ))
                      }
                    </>
                  )}

                {/* Loading */}
                {searching && suggestions.length === 0 && apiSuggestions.length === 0 && (
                  <div style={{ padding: '14px', display: 'flex', alignItems: 'center', gap: 10, color: 'var(--text-muted)', fontSize: '0.82rem' }}>
                    <div style={{ width: 14, height: 14, borderRadius: '50%', border: '2px solid var(--accent)', borderTopColor: 'transparent', animation: 'spin 0.8s linear infinite' }} />
                    Searching all of India...
                  </div>
                )}

                {/* No results */}
                {!searching && allSuggestions.length === 0 && query.length >= 3 && (
                  <div style={{ padding: '14px', color: 'var(--text-muted)', fontSize: '0.82rem', textAlign: 'center' }}>
                    No results for "<strong>{query}</strong>" — try a different spelling
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Selected location chip */}
          {selectedLoc && (
            <div style={{
              marginTop: 8, display: 'inline-flex', alignItems: 'center', gap: 6,
              padding: '4px 10px', borderRadius: 100,
              background: 'var(--success-light)', border: '1px solid rgba(5,150,105,0.25)',
              fontSize: '0.75rem', fontWeight: 600, color: 'var(--success)',
            }}>
              ✓ {selectedLoc.name}
              <span style={{ fontFamily: 'monospace', fontSize: '0.65rem', color: 'var(--success)', opacity: 0.7 }}>
                ({selectedLoc.lat.toFixed(3)}, {selectedLoc.lng.toFixed(3)})
              </span>
              {selectedLoc.state && (
                <span style={{ opacity: 0.65 }}>· {selectedLoc.state}</span>
              )}
            </div>
          )}

          {/* Quick picks */}
          <div style={{ marginTop: 10 }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: 6, fontWeight: 500 }}>
              Quick picks:
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {QUICK_PICKS.map((loc, i) => (
                <button
                  key={i}
                  onClick={() => pickLocation(loc)}
                  style={{
                    padding: '4px 12px', borderRadius: 100,
                    fontSize: '0.72rem', fontWeight: 500, cursor: 'pointer',
                    border: '1.5px solid',
                    transition: 'all 0.15s',
                    background: selectedLoc?.name === loc.name ? 'var(--accent)' : 'transparent',
                    borderColor: selectedLoc?.name === loc.name ? 'var(--accent)' : 'var(--border)',
                    color: selectedLoc?.name === loc.name ? '#fff' : 'var(--text-secondary)',
                  }}
                >
                  {loc.name.split(',')[0]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Construction Type */}
        <div style={{ marginBottom: 20 }}>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: 8 }}>
            Construction Type
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
            {CONSTRUCTION_TYPES.map(type => (
              <button
                key={type.id}
                onClick={() => setSelectedType(type.id)}
                style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5,
                  padding: '12px 6px', borderRadius: 10, cursor: 'pointer',
                  border: '1.5px solid',
                  transition: 'all 0.2s',
                  background: selectedType === type.id ? `${type.color}12` : 'var(--bg-secondary)',
                  borderColor: selectedType === type.id ? type.color : 'var(--border)',
                  transform: selectedType === type.id ? 'scale(1.03)' : 'scale(1)',
                  boxShadow: selectedType === type.id ? `0 2px 8px ${type.color}25` : 'none',
                }}
              >
                <span style={{ fontSize: '1.4rem' }}>{type.emoji}</span>
                <span style={{
                  fontSize: '0.62rem', fontWeight: 600, textAlign: 'center', lineHeight: 1.3,
                  color: selectedType === type.id ? type.color : 'var(--text-muted)',
                }}>
                  {type.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Sliders */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
          <SliderField label="Budget (Crores)" value={budget} onChange={setBudget} min={10} max={200}
            display={`₹${budget}Cr`} color="var(--success)" />
          <SliderField label="Risk Tolerance" value={riskTolerance} onChange={setRiskTolerance} min={0} max={100}
            display={riskTolerance < 33 ? 'Low' : riskTolerance < 66 ? 'Medium' : 'High'} color="var(--warning)" />
        </div>

        {/* Priorities */}
        <div style={{ marginBottom: 24 }}>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: 8 }}>
            Priorities <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>(optional)</span>
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {PRIORITY_OPTIONS.map(p => (
              <button
                key={p.id}
                onClick={() => togglePriority(p.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 8,
                  padding: '8px 12px', borderRadius: 8, fontSize: '0.8rem', fontWeight: 500,
                  cursor: 'pointer', border: '1.5px solid', transition: 'all 0.15s',
                  background: priorities.includes(p.id) ? 'var(--accent-light)' : 'transparent',
                  borderColor: priorities.includes(p.id) ? 'var(--accent-border)' : 'var(--border)',
                  color: priorities.includes(p.id) ? 'var(--accent)' : 'var(--text-secondary)',
                }}
              >
                <span>{p.icon}</span> {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Submit */}
        <button
          onClick={handleSubmit}
          disabled={!canSubmit}
          className="btn btn-primary"
          style={{
            width: '100%', padding: '14px', fontSize: '0.9rem', borderRadius: 12,
            opacity: canSubmit ? 1 : 0.5,
            cursor: canSubmit ? 'pointer' : 'not-allowed',
          }}
        >
          <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
            <path d="m3 3 7.07 16.97 2.51-7.39 7.39-2.51L3 3z" />
          </svg>
          {submitLabel}
        </button>

        {/* Tip */}
        <p style={{ textAlign: 'center', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: 12, marginBottom: 0 }}>
          💡 Can't find your village? Type at least 3 characters for a live search
        </p>
      </div>
    </div>
  );
}

function SuggestionRow({ loc, onPick, showState }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={() => onPick(loc)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 10,
        width: '100%', padding: '9px 14px',
        background: hovered ? 'var(--bg-hover)' : 'transparent',
        border: 'none', borderBottom: '1px solid var(--border)',
        cursor: 'pointer', textAlign: 'left', transition: 'background 0.12s',
      }}
    >
      <span style={{ color: 'var(--accent)', fontSize: '0.9rem', flexShrink: 0 }}>📍</span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 600, fontSize: '0.82rem', color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {loc.name}
        </div>
        {showState && loc.state && (
          <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>{loc.state}</div>
        )}
      </div>
      <span style={{ fontSize: '0.68rem', fontFamily: 'monospace', color: 'var(--text-muted)', flexShrink: 0 }}>
        {loc.lat.toFixed(3)}, {loc.lng.toFixed(3)}
      </span>
    </button>
  );
}

function SliderField({ label, value, onChange, min, max, display, color }) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
        <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-primary)' }}>{label}</label>
        <span style={{ fontSize: '0.75rem', fontWeight: 700, color }}>{display}</span>
      </div>
      <div style={{ position: 'relative', height: 20, display: 'flex', alignItems: 'center' }}>
        <div style={{
          position: 'absolute', left: 0, height: 4, width: `${pct}%`,
          background: color, borderRadius: 4, pointerEvents: 'none', transition: 'width 0.1s',
        }} />
        <div style={{ position: 'absolute', left: 0, right: 0, height: 4, background: 'var(--bg-tertiary)', borderRadius: 4, zIndex: -1 }} />
        <input
          type="range" min={min} max={max} value={value}
          onChange={e => onChange(Number(e.target.value))}
          style={{ width: '100%', appearance: 'none', background: 'transparent', height: 4, outline: 'none', cursor: 'pointer' }}
        />
      </div>
      <style>{`input[type="range"]::-webkit-slider-thumb { -webkit-appearance:none; width:16px; height:16px; border-radius:50%; background:${color}; border:2px solid white; box-shadow:0 1px 4px rgba(0,0,0,0.2); cursor:pointer; }`}</style>
    </div>
  );
}
