import { useState } from "react";
import InteractiveMap from "./InteractiveMap";
import { ScoreGauge, MetricBar, MiniSparkline } from "./Charts";

const TYPE_ICONS = {
  hospital: "🏥", school: "🏫", residential: "🏢",
  industry: "🏭", mall: "🏬", park: "🌳", office: "🏙️", township: "🏘️",
};

const SPARKLINE_TRAFFIC = [45, 52, 48, 61, 58, 72, 68, 71, 65, 70];
const SPARKLINE_POP = [2.1, 2.3, 2.4, 2.5, 2.7, 2.9, 3.0, 3.2, 3.4, 3.6];
const SPARKLINE_ROI = [8, 10, 11, 12, 13, 14, 13, 15, 16, 17];

export default function ResultsDashboard({ data, formData, onReset }) {
  const [selectedZone, setSelectedZone] = useState(data?.zones?.[0] || null);
  const [activeTab, setActiveTab] = useState("overview");

  if (!data) return null;

  const constructionLabel = formData?.constructionType?.charAt(0).toUpperCase() + formData?.constructionType?.slice(1);
  const icon = TYPE_ICONS[formData?.constructionType] || "🏗️";

  return (
    <div style={{ minHeight: "100vh", padding: "24px", position: "relative" }}>
      <div className="grid-bg" />
      <div className="scanline" />

      <div style={{ maxWidth: 1400, margin: "0 auto", position: "relative", zIndex: 2 }}>

        {/* ── TOP BAR ─────────────────────────────── */}
        <div className="fade-in-up" style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          marginBottom: 28, flexWrap: "wrap", gap: 16,
        }}>
          <div>
            <div className="section-label">ANALYSIS COMPLETE</div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontSize: "1.8rem" }}>{icon}</span>
              <h1 className="section-title">{constructionLabel} Site Advisor</h1>
            </div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--text-muted)", marginTop: 4 }}>
              📍 {data.location} · Analyzed {data.zones.length} candidate zones · {data.timelineMonths}mo projection
            </div>
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <button className="btn-outline" style={{ fontSize: "0.7rem", padding: "10px 20px" }} onClick={() => window.print()}>
              📄 Export PDF
            </button>
            <button className="btn-outline" style={{ fontSize: "0.7rem", padding: "10px 20px" }}>
              📥 Download GeoJSON
            </button>
            <button className="btn-glow" style={{ fontSize: "0.75rem", padding: "10px 24px" }} onClick={onReset}>
              ↩ New Analysis
            </button>
          </div>
        </div>

        {/* ── SCORE SUMMARY STRIP ─────────────────── */}
        <div className="fade-in-up-1" style={{
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
          gap: 12, marginBottom: 28,
        }}>
          {[
            { label: "Suitability Score", val: data.overallScore, color: "#10b981", suffix: "%" },
            { label: "Risk Score", val: data.riskScore, color: data.riskScore > 50 ? "#ef4444" : "#f59e0b", suffix: "%" },
            { label: "Sustainability", val: data.metrics.sustainability, color: "#00c8ff", suffix: "%" },
            { label: "Accessibility", val: data.metrics.accessScore, color: "#a855f7", suffix: "%" },
            { label: "Flood Risk", val: data.metrics.floodRisk, color: "#3b82f6", suffix: "%" },
            { label: "Population (M)", val: data.metrics.population, color: "#f59e0b", suffix: "M" },
          ].map((m, i) => (
            <div key={i} className="metric-card fade-in-up" style={{ animationDelay: `${i * 0.08}s` }}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "var(--text-muted)", letterSpacing: "0.1em", marginBottom: 6 }}>
                {m.label.toUpperCase()}
              </div>
              <div style={{
                fontFamily: "var(--font-display)", fontSize: "1.8rem", fontWeight: 900,
                color: m.color, textShadow: `0 0 20px ${m.color}55`,
              }}>
                {m.val}{m.suffix}
              </div>
            </div>
          ))}
        </div>

        {/* ── MAIN GRID ───────────────────────────── */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 20, marginBottom: 20 }}>

          {/* Map */}
          <div className="glass-card fade-in-up-2" style={{ padding: 0, overflow: "hidden", minHeight: 480 }}>
            <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontFamily: "var(--font-display)", fontSize: "0.75rem", color: "var(--accent)", letterSpacing: "0.1em" }}>
                🗺 SUITABILITY MAP
              </div>
              <div className="tag-badge">INTERACTIVE · CLICK ZONES</div>
            </div>
            <div style={{ height: 430, padding: 12 }}>
              <InteractiveMap zones={data.zones} selectedZone={selectedZone} onSelectZone={setSelectedZone} />
            </div>
          </div>

          {/* Gauges panel */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="glass-card fade-in-up-3" style={{ padding: 24 }}>
              <div style={{ fontFamily: "var(--font-display)", fontSize: "0.75rem", color: "var(--accent)", letterSpacing: "0.1em", marginBottom: 20 }}>
                OVERALL SCORES
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, placeItems: "center" }}>
                <ScoreGauge score={data.overallScore} label="SUITABILITY" color="auto" size={130} />
                <ScoreGauge score={100 - data.riskScore} label="SAFETY" color="#a855f7" size={130} />
              </div>
            </div>

            <div className="glass-card fade-in-up-4" style={{ padding: 24, flex: 1 }}>
              <div style={{ fontFamily: "var(--font-display)", fontSize: "0.75rem", color: "var(--accent)", letterSpacing: "0.1em", marginBottom: 20 }}>
                METRIC BREAKDOWN
              </div>
              <MetricBar label="POPULATION DENSITY" value={Math.floor(data.metrics.population * 20)} color="#00c8ff" />
              <MetricBar label="TRAFFIC INDEX" value={data.metrics.trafficIndex} color="#f59e0b" />
              <MetricBar label="ACCESSIBILITY" value={data.metrics.accessScore} color="#10b981" />
              <MetricBar label="ENVIRONMENTAL SAFETY" value={100 - data.metrics.pollutionIndex} color="#00ff88" />
            </div>
          </div>
        </div>

        {/* ── ZONE RECOMMENDATIONS ─────────────────── */}
        <div className="glass-card fade-in-up-3" style={{ padding: 28, marginBottom: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
            <div>
              <div className="section-label">AI RANKED RECOMMENDATIONS</div>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", color: "#fff" }}>Top Candidate Zones</h2>
            </div>
            <div className="tag-badge">
              <span>🧠</span> MCDA · ML · GIS Analysis
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
            {data.zones.map((zone, i) => (
              <div
                key={zone.id}
                className={`zone-card ${selectedZone?.id === zone.id ? "active" : ""}`}
                onClick={() => setSelectedZone(zone)}
              >
                {/* Zone header */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{
                        width: 32, height: 32, borderRadius: "50%",
                        background: zone.color,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontFamily: "var(--font-display)", fontSize: "0.75rem", fontWeight: 900, color: "#000",
                        boxShadow: `0 0 16px ${zone.color}`,
                      }}>#{i + 1}</div>
                      <div>
                        <div style={{ fontFamily: "var(--font-display)", fontSize: "0.8rem", fontWeight: 700, color: "#fff" }}>{zone.label}</div>
                        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: "var(--text-muted)" }}>
                          {zone.lat.toFixed(4)}° N, {zone.lng.toFixed(4)}° E
                        </div>
                      </div>
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontFamily: "var(--font-display)", fontSize: "1.8rem", fontWeight: 900, color: zone.color, lineHeight: 1 }}>
                      {zone.score}%
                    </div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.58rem", color: "var(--text-muted)" }}>SUITABILITY</div>
                  </div>
                </div>

                {/* Score bar */}
                <div className="progress-bar" style={{ marginBottom: 16 }}>
                  <div style={{
                    height: "100%", borderRadius: 3, width: `${zone.score}%`,
                    background: `linear-gradient(90deg, ${zone.color}88, ${zone.color})`,
                    transition: "width 1s ease",
                  }} />
                </div>

                {/* Pros */}
                <div style={{ marginBottom: 12 }}>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: "var(--success)", marginBottom: 8, letterSpacing: "0.08em" }}>✓ ADVANTAGES</div>
                  {zone.pros.map((p, j) => (
                    <div key={j} style={{ display: "flex", gap: 6, marginBottom: 4, alignItems: "flex-start" }}>
                      <span style={{ color: "var(--success)", fontSize: "0.7rem", marginTop: 1 }}>+</span>
                      <span style={{ fontFamily: "var(--font-body)", fontSize: "0.8rem", color: "var(--text-dim)" }}>{p}</span>
                    </div>
                  ))}
                </div>

                {/* Cons */}
                <div style={{ marginBottom: 16 }}>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: "var(--danger)", marginBottom: 8, letterSpacing: "0.08em" }}>✗ DISADVANTAGES</div>
                  {zone.cons.map((c, j) => (
                    <div key={j} style={{ display: "flex", gap: 6, marginBottom: 4, alignItems: "flex-start" }}>
                      <span style={{ color: "var(--danger)", fontSize: "0.7rem", marginTop: 1 }}>−</span>
                      <span style={{ fontFamily: "var(--font-body)", fontSize: "0.8rem", color: "var(--text-dim)" }}>{c}</span>
                    </div>
                  ))}
                </div>

                {/* Footer metrics */}
                <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 12, borderTop: "1px solid var(--border)" }}>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.55rem", color: "var(--text-muted)" }}>RISK</div>
                    <div style={{ fontFamily: "var(--font-display)", fontSize: "0.75rem", fontWeight: 700, color: zone.risk === "Low" ? "var(--success)" : zone.risk === "Medium" ? "var(--warn)" : "var(--danger)" }}>
                      {zone.risk}
                    </div>
                  </div>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.55rem", color: "var(--text-muted)" }}>EST. COST</div>
                    <div style={{ fontFamily: "var(--font-display)", fontSize: "0.75rem", fontWeight: 700, color: "var(--warn)" }}>{zone.cost}</div>
                  </div>
                  {zone.roi && (
                    <div style={{ textAlign: "center" }}>
                      <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.55rem", color: "var(--text-muted)" }}>ROI</div>
                      <div style={{ fontFamily: "var(--font-display)", fontSize: "0.75rem", fontWeight: 700, color: "var(--accent2)" }}>{zone.roi}</div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── TREND CHARTS ─────────────────────────── */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 20 }}>
          {[
            { title: "Traffic Index (10yr)", data: SPARKLINE_TRAFFIC, color: "#f59e0b", unit: "%" },
            { title: "Population Growth (M)", data: SPARKLINE_POP, color: "#00c8ff", unit: "M" },
            { title: "ROI Forecast (%)", data: SPARKLINE_ROI, color: "#10b981", unit: "%" },
          ].map((chart, i) => (
            <div key={i} className="glass-card fade-in-up" style={{ padding: 20, animationDelay: `${i * 0.1}s` }}>
              <div style={{ fontFamily: "var(--font-display)", fontSize: "0.7rem", color: chart.color, letterSpacing: "0.08em", marginBottom: 16 }}>
                {chart.title.toUpperCase()}
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                <MiniSparkline data={chart.data} color={chart.color} width={120} height={50} />
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", fontWeight: 900, color: chart.color }}>
                    {chart.data[chart.data.length - 1]}{chart.unit}
                  </div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: "var(--success)" }}>
                    ↑ {((chart.data[chart.data.length-1] - chart.data[0]) / chart.data[0] * 100).toFixed(0)}% projected
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── AI INSIGHTS ──────────────────────────── */}
        <div className="glass-card fade-in-up-4" style={{ padding: 28, marginBottom: 20 }}>
          <div className="section-label" style={{ marginBottom: 4 }}>AI INSIGHTS</div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: "1rem", color: "#fff", marginBottom: 20 }}>
            Executive Recommendations
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
            {[
              {
                icon: "🎯", title: "Primary Recommendation",
                text: `Zone Alpha scores highest (${data.overallScore}%) for ${constructionLabel} construction. High population density and near-highway location ensure strong accessibility and demand.`,
                color: "var(--success)",
              },
              {
                icon: "⚠️", title: "Risk Mitigation",
                text: "Recommend conducting detailed geotechnical survey before finalizing. Seasonal flood risk in Zone Beta requires elevation adjustment of 1.2–1.8m above current grade.",
                color: "var(--warn)",
              },
              {
                icon: "📈", title: "Growth Projection",
                text: `Population expected to grow 38% by 2035 in this corridor. Infrastructure investment now ensures 15-year serviceable catchment with minimal future expansion costs.`,
                color: "var(--accent)",
              },
              {
                icon: "🌱", title: "Sustainability Score",
                text: "Incorporating 15% green canopy coverage and solar-ready rooftop design brings sustainability score from 72 to projected 84 at completion.",
                color: "var(--accent2)",
              },
            ].map((card, i) => (
              <div key={i} style={{
                background: "rgba(0,200,255,0.03)",
                border: "1px solid var(--border)",
                borderRadius: 12, padding: 20,
                borderLeft: `3px solid ${card.color}`,
              }}>
                <div style={{ display: "flex", gap: 10, marginBottom: 12, alignItems: "center" }}>
                  <span style={{ fontSize: "1.2rem" }}>{card.icon}</span>
                  <span style={{ fontFamily: "var(--font-display)", fontSize: "0.72rem", fontWeight: 700, color: card.color, letterSpacing: "0.06em" }}>
                    {card.title.toUpperCase()}
                  </span>
                </div>
                <p style={{ fontFamily: "var(--font-body)", fontSize: "0.88rem", color: "var(--text-dim)", lineHeight: 1.6 }}>
                  {card.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ── AI CHAT ──────────────────────────────── */}
        <AIChat location={data.location} constructionType={constructionLabel} />
      </div>
    </div>
  );
}

function AIChat({ location, constructionType }) {
  const [messages, setMessages] = useState([{
    role: "ai",
    text: `Hello! I'm GeoBuild AI. I've completed the suitability analysis for ${constructionType} construction in ${location}. Ask me anything about the results, zoning, costs, or alternative locations!`,
  }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const QUICK_QUESTIONS = [
    "What are the biggest risks?",
    "Is Zone Beta worth considering?",
    "What permits are typically needed?",
    "Suggest alternative locations",
  ];

  const sendMessage = async (text) => {
    if (!text.trim()) return;
    const userMsg = { role: "user", text };
    setMessages(m => [...m, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [
            {
              role: "user",
              content: `You are GeoBuild AI, a smart construction site advisor. The user analyzed a ${constructionType} construction site in ${location}. Answer concisely and helpfully. User question: ${text}`,
            }
          ],
        }),
      });
      const data = await response.json();
      const aiText = data?.content?.[0]?.text || "I'm analyzing your question. Please check your connection.";
      setMessages(m => [...m, { role: "ai", text: aiText }]);
    } catch {
      setMessages(m => [...m, { role: "ai", text: "I encountered an issue connecting. In a production setup with API keys configured, I'd provide detailed analysis here." }]);
    }
    setLoading(false);
  };

  return (
    <div className="glass-card fade-in-up-5" style={{ padding: 28 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
        <div style={{
          width: 40, height: 40, borderRadius: "50%",
          background: "linear-gradient(135deg, var(--accent), #0060ff)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "1.1rem", boxShadow: "0 0 20px rgba(0,200,255,0.4)",
        }}>🧠</div>
        <div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: "0.8rem", fontWeight: 700, color: "var(--accent)" }}>AI ASSISTANT</div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: "var(--text-muted)" }}>Ask about your analysis results</div>
        </div>
      </div>

      {/* Messages */}
      <div style={{ maxHeight: 280, overflowY: "auto", marginBottom: 16, display: "flex", flexDirection: "column", gap: 12 }}>
        {messages.map((msg, i) => (
          <div key={i} style={{
            display: "flex", justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
          }}>
            <div style={{
              maxWidth: "80%", padding: "12px 16px", borderRadius: 12,
              background: msg.role === "user" ? "rgba(0,200,255,0.1)" : "rgba(255,255,255,0.04)",
              border: "1px solid", borderColor: msg.role === "user" ? "var(--border-glow)" : "var(--border)",
              fontFamily: "var(--font-body)", fontSize: "0.88rem", color: "var(--text)",
              lineHeight: 1.6,
            }}>
              {msg.text}
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ display: "flex", gap: 6, padding: "12px 16px" }}>
            {[0,1,2].map(i => (
              <div key={i} style={{
                width: 8, height: 8, borderRadius: "50%", background: "var(--accent)",
                animation: `glowPulse 0.8s ${i * 0.2}s ease-in-out infinite`,
              }} />
            ))}
          </div>
        )}
      </div>

      {/* Quick questions */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 }}>
        {QUICK_QUESTIONS.map((q, i) => (
          <button key={i} onClick={() => sendMessage(q)} style={{
            padding: "6px 14px", borderRadius: 20,
            background: "rgba(0,200,255,0.05)", border: "1px solid var(--border)",
            color: "var(--text-dim)", fontFamily: "var(--font-body)", fontSize: "0.75rem",
            cursor: "pointer", transition: "all 0.2s",
          }}
            onMouseOver={e => { e.target.style.borderColor = "var(--border-glow)"; e.target.style.color = "var(--accent)"; }}
            onMouseOut={e => { e.target.style.borderColor = "var(--border)"; e.target.style.color = "var(--text-dim)"; }}
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input */}
      <div style={{ display: "flex", gap: 12 }}>
        <input
          className="ai-input"
          placeholder="Ask anything about the site analysis..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && sendMessage(input)}
          style={{ flex: 1 }}
        />
        <button className="btn-glow" onClick={() => sendMessage(input)}
          style={{ padding: "0 20px", whiteSpace: "nowrap", fontSize: "0.75rem" }}>
          Send ↵
        </button>
      </div>
    </div>
  );
}
