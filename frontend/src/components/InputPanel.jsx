import { useState } from "react";

const CONSTRUCTION_TYPES = [
  { id: "hospital", label: "Hospital", icon: "🏥", desc: "Medical & emergency care facilities" },
  { id: "school", label: "School / University", icon: "🏫", desc: "Educational institutions" },
  { id: "residential", label: "Residential Apartments", icon: "🏢", desc: "Housing complexes & condos" },
  { id: "industry", label: "Industrial Zone", icon: "🏭", desc: "Manufacturing & warehouses" },
  { id: "mall", label: "Shopping Mall", icon: "🏬", desc: "Retail & commercial complexes" },
  { id: "park", label: "Park / Green Space", icon: "🌳", desc: "Public parks & recreation" },
  { id: "office", label: "Office / IT Park", icon: "🏙️", desc: "Corporate & tech campuses" },
  { id: "township", label: "Smart Township", icon: "🏘️", desc: "Integrated mixed-use development" },
];

const PRIORITIES = [
  { id: "sustainability", label: "Sustainability", icon: "♻️" },
  { id: "accessibility", label: "Accessibility", icon: "♿" },
  { id: "roi", label: "Max ROI", icon: "📈" },
  { id: "lowrisk", label: "Low Risk", icon: "🛡️" },
];

export default function InputPanel({ onSubmit, onBack }) {
  const [form, setForm] = useState({
    location: "",
    lat: "", lng: "",
    constructionType: "",
    budget: 50,
    riskTolerance: 40,
    priorities: [],
    radius: 5,
  });
  const [locationMode, setLocationMode] = useState("name"); // name | coords
  const [errors, setErrors] = useState({});

  const update = (key, val) => setForm(f => ({ ...f, [key]: val }));
  const togglePriority = (id) => {
    setForm(f => ({
      ...f,
      priorities: f.priorities.includes(id) ? f.priorities.filter(x => x !== id) : [...f.priorities, id],
    }));
  };

  const validate = () => {
    const e = {};
    if (locationMode === "name" && !form.location.trim()) e.location = "Enter a location";
    if (locationMode === "coords" && (!form.lat || !form.lng)) e.coords = "Enter valid coordinates";
    if (!form.constructionType) e.type = "Select construction type";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) onSubmit(form);
  };

  return (
    <div style={{ minHeight: "100vh", padding: "24px", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
      <div className="grid-bg" />
      <div className="scanline" />

      <div style={{ maxWidth: 900, width: "100%", zIndex: 2 }}>
        {/* Header */}
        <div className="fade-in-up" style={{ marginBottom: 36 }}>
          <button className="btn-outline" onClick={onBack} style={{ marginBottom: 24, padding: "8px 18px", fontSize: "0.7rem" }}>
            ← Back
          </button>
          <div className="section-label">ANALYSIS CONFIGURATION</div>
          <h1 className="section-title">Configure Your Site Analysis</h1>
          <p style={{ color: "var(--text-dim)", marginTop: 8 }}>
            Provide location details and construction parameters for AI-powered suitability analysis.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>

          {/* Location Card */}
          <div className="glass-card fade-in-up-1" style={{ padding: 28, gridColumn: "1 / -1" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: "var(--accent-dim)", border: "1px solid var(--border-glow)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1rem" }}>📍</div>
              <div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "0.8rem", fontWeight: 700, color: "var(--accent)" }}>LOCATION INPUT</div>
                <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>Enter location by name or coordinates</div>
              </div>
            </div>

            {/* Toggle mode */}
            <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
              {["name", "coords"].map(mode => (
                <button key={mode} onClick={() => setLocationMode(mode)} style={{
                  padding: "8px 20px", borderRadius: 8, border: "1px solid",
                  borderColor: locationMode === mode ? "var(--accent)" : "var(--border)",
                  background: locationMode === mode ? "var(--accent-dim)" : "transparent",
                  color: locationMode === mode ? "var(--accent)" : "var(--text-muted)",
                  fontFamily: "var(--font-mono)", fontSize: "0.7rem", cursor: "pointer",
                  letterSpacing: "0.08em", transition: "all 0.3s",
                }}>
                  {mode === "name" ? "📝 City / Area Name" : "🌐 GPS Coordinates"}
                </button>
              ))}
            </div>

            {locationMode === "name" ? (
              <div>
                <input
                  className="ai-input"
                  placeholder='e.g., "Chennai, OMR" or "Mumbai, Andheri East"'
                  value={form.location}
                  onChange={e => update("location", e.target.value)}
                />
                {errors.location && <div style={{ color: "var(--danger)", fontSize: "0.75rem", marginTop: 6 }}>⚠ {errors.location}</div>}
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div>
                  <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginBottom: 6, fontFamily: "var(--font-mono)" }}>LATITUDE</div>
                  <input className="ai-input" placeholder="e.g., 13.0827" value={form.lat} onChange={e => update("lat", e.target.value)} type="number" />
                </div>
                <div>
                  <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginBottom: 6, fontFamily: "var(--font-mono)" }}>LONGITUDE</div>
                  <input className="ai-input" placeholder="e.g., 80.2707" value={form.lng} onChange={e => update("lng", e.target.value)} type="number" />
                </div>
                {errors.coords && <div style={{ color: "var(--danger)", fontSize: "0.75rem", gridColumn: "1/-1" }}>⚠ {errors.coords}</div>}
              </div>
            )}

            <div style={{ marginTop: 16 }}>
              <SliderField label="Analysis Radius" value={form.radius} min={1} max={20} unit=" km" onChange={v => update("radius", v)} />
            </div>
          </div>

          {/* Construction Type */}
          <div className="glass-card fade-in-up-2" style={{ padding: 28, gridColumn: "1 / -1" }}>
            <div style={{ fontFamily: "var(--font-display)", fontSize: "0.8rem", fontWeight: 700, color: "var(--accent)", marginBottom: 16 }}>
              CONSTRUCTION TYPE
            </div>
            {errors.type && <div style={{ color: "var(--danger)", fontSize: "0.75rem", marginBottom: 12 }}>⚠ {errors.type}</div>}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 12 }}>
              {CONSTRUCTION_TYPES.map(t => (
                <button key={t.id} onClick={() => update("constructionType", t.id)} style={{
                  padding: "14px 16px", borderRadius: 10,
                  border: "1px solid",
                  borderColor: form.constructionType === t.id ? "var(--accent)" : "var(--border)",
                  background: form.constructionType === t.id ? "rgba(0,200,255,0.08)" : "rgba(0,200,255,0.02)",
                  color: form.constructionType === t.id ? "var(--accent)" : "var(--text-dim)",
                  cursor: "pointer", textAlign: "left", transition: "all 0.25s",
                  boxShadow: form.constructionType === t.id ? "0 0 20px rgba(0,200,255,0.15)" : "none",
                }}>
                  <div style={{ fontSize: "1.5rem", marginBottom: 6 }}>{t.icon}</div>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.06em" }}>{t.label}</div>
                  <div style={{ fontSize: "0.65rem", color: "var(--text-muted)", marginTop: 4, fontFamily: "var(--font-body)" }}>{t.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Budget & Risk */}
          <div className="glass-card fade-in-up-3" style={{ padding: 28 }}>
            <div style={{ fontFamily: "var(--font-display)", fontSize: "0.8rem", fontWeight: 700, color: "var(--accent)", marginBottom: 20 }}>
              BUDGET & RISK PARAMETERS
            </div>
            <SliderField label="Budget Range" value={form.budget} min={5} max={100} unit="%" prefix="₹" onChange={v => update("budget", v)} helpText={`${form.budget}% of market maximum`} />
            <div style={{ marginTop: 24 }}>
              <SliderField
                label="Risk Tolerance"
                value={form.riskTolerance}
                min={0} max={100} unit="%" onChange={v => update("riskTolerance", v)}
                helpText={form.riskTolerance < 33 ? "Conservative — prefer safe zones" : form.riskTolerance < 66 ? "Moderate — balanced approach" : "Aggressive — higher risk accepted"}
                accentColor={form.riskTolerance < 33 ? "var(--success)" : form.riskTolerance < 66 ? "var(--warn)" : "var(--danger)"}
              />
            </div>
          </div>

          {/* Priorities */}
          <div className="glass-card fade-in-up-4" style={{ padding: 28 }}>
            <div style={{ fontFamily: "var(--font-display)", fontSize: "0.8rem", fontWeight: 700, color: "var(--accent)", marginBottom: 16 }}>
              OPTIMIZATION PRIORITIES
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {PRIORITIES.map(p => (
                <button key={p.id} onClick={() => togglePriority(p.id)} style={{
                  padding: "12px 14px", borderRadius: 10,
                  border: "1px solid",
                  borderColor: form.priorities.includes(p.id) ? "var(--accent2)" : "var(--border)",
                  background: form.priorities.includes(p.id) ? "rgba(0,255,136,0.08)" : "rgba(0,200,255,0.02)",
                  color: form.priorities.includes(p.id) ? "var(--accent2)" : "var(--text-muted)",
                  cursor: "pointer", textAlign: "left", transition: "all 0.25s",
                  display: "flex", alignItems: "center", gap: 8,
                }}>
                  <span>{p.icon}</span>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", letterSpacing: "0.06em" }}>{p.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Submit */}
          <div className="fade-in-up-5" style={{ gridColumn: "1 / -1", display: "flex", gap: 16, justifyContent: "flex-end", paddingTop: 8 }}>
            <button className="btn-outline" onClick={onBack}>Cancel</button>
            <button className="btn-glow" onClick={handleSubmit} style={{ padding: "16px 48px", fontSize: "0.85rem" }}>
              🚀 Run AI Analysis
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SliderField({ label, value, min, max, unit, prefix, onChange, helpText, accentColor }) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--text-dim)", letterSpacing: "0.08em" }}>{label}</div>
        <div style={{ fontFamily: "var(--font-display)", fontSize: "0.85rem", fontWeight: 700, color: accentColor || "var(--accent)" }}>
          {prefix || ""}{value}{unit}
        </div>
      </div>
      <input
        type="range" className="ai-slider" min={min} max={max} value={value}
        style={{ "--pct": `${pct}%` }}
        onChange={e => onChange(Number(e.target.value))}
      />
      {helpText && <div style={{ fontSize: "0.68rem", color: "var(--text-muted)", marginTop: 6 }}>{helpText}</div>}
    </div>
  );
}
