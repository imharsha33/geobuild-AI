import { useState, useEffect, useRef } from "react";

const STAGES = [
  { id: 1, label: "Fetching satellite map data", icon: "🛰️", duration: 600 },
  { id: 2, label: "Analyzing terrain & elevation", icon: "🏔️", duration: 700 },
  { id: 3, label: "Checking flood risk zones", icon: "🌊", duration: 500 },
  { id: 4, label: "Evaluating population density", icon: "👥", duration: 600 },
  { id: 5, label: "Analyzing traffic network (OSM)", icon: "🚦", duration: 700 },
  { id: 6, label: "Scanning air & noise pollution", icon: "🌫️", duration: 500 },
  { id: 7, label: "Checking zoning regulations", icon: "📋", duration: 600 },
  { id: 8, label: "Computing accessibility score", icon: "♿", duration: 500 },
  { id: 9, label: "Running MCDA suitability model", icon: "🧠", duration: 800 },
  { id: 10, label: "Generating ranked zone recommendations", icon: "✅", duration: 600 },
];

export default function ProcessingScreen({ formData }) {
  const [currentStage, setCurrentStage] = useState(0);
  const [completed, setCompleted] = useState([]);
  const [progress, setProgress] = useState(0);
  const canvasRef = useRef(null);
  const animRef = useRef(null);

  useEffect(() => {
    let stage = 0;
    let elapsed = 0;
    const totalDuration = STAGES.reduce((s, x) => s + x.duration, 0);

    const advance = () => {
      if (stage >= STAGES.length) return;
      setCurrentStage(stage);
      setTimeout(() => {
        setCompleted(c => [...c, stage]);
        elapsed += STAGES[stage].duration;
        setProgress(Math.round((elapsed / totalDuration) * 100));
        stage++;
        if (stage < STAGES.length) advance();
      }, STAGES[stage].duration);
    };
    advance();
  }, []);

  // Brain canvas animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width = 300;
    const H = canvas.height = 300;
    const cx = W / 2, cy = H / 2;

    // Create brain-like neural clusters
    const clusters = Array.from({ length: 8 }, (_, i) => {
      const angle = (i / 8) * Math.PI * 2;
      const r = 80;
      return { x: cx + Math.cos(angle) * r, y: cy + Math.sin(angle) * r };
    });
    const innerNodes = Array.from({ length: 20 }, () => ({
      x: cx + (Math.random() - 0.5) * 120,
      y: cy + (Math.random() - 0.5) * 120,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      pulse: Math.random() * Math.PI * 2,
      r: Math.random() * 3 + 1.5,
    }));

    let t = 0;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      t += 0.02;

      // Outer ring
      ctx.beginPath();
      ctx.arc(cx, cy, 120, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(0,200,255,${0.1 + Math.sin(t) * 0.05})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, 100, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(0,255,136,${0.08 + Math.sin(t * 1.3) * 0.04})`;
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 8]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Cluster connections
      clusters.forEach((c, i) => {
        const next = clusters[(i + 1) % clusters.length];
        const alpha = (Math.sin(t + i) + 1) / 2 * 0.3;
        ctx.beginPath();
        ctx.strokeStyle = `rgba(0,200,255,${alpha})`;
        ctx.lineWidth = 1;
        ctx.moveTo(c.x, c.y);
        ctx.lineTo(next.x, next.y);
        ctx.stroke();

        // Cluster to center
        const ca = (Math.sin(t * 0.7 + i * 0.8) + 1) / 2 * 0.4;
        ctx.beginPath();
        ctx.strokeStyle = `rgba(168,85,247,${ca})`;
        ctx.lineWidth = 0.5;
        ctx.moveTo(c.x, c.y);
        ctx.lineTo(cx, cy);
        ctx.stroke();
      });

      // Inner nodes
      innerNodes.forEach(n => {
        n.x += n.vx; n.y += n.vy; n.pulse += 0.04;
        const dx = n.x - cx, dy = n.y - cy;
        if (Math.sqrt(dx * dx + dy * dy) > 60) { n.vx *= -1; n.vy *= -1; }

        innerNodes.forEach(m => {
          const dx2 = n.x - m.x, dy2 = n.y - m.y;
          const d = Math.sqrt(dx2 * dx2 + dy2 * dy2);
          if (d < 50 && d > 0) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(0,200,255,${(1 - d / 50) * 0.3})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(n.x, n.y); ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        });

        const g = Math.sin(n.pulse) * 0.5 + 0.5;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,200,255,${0.5 + g * 0.4})`;
        ctx.shadowBlur = 8 * g; ctx.shadowColor = "#00c8ff";
        ctx.fill(); ctx.shadowBlur = 0;
      });

      // Cluster nodes
      clusters.forEach((c, i) => {
        const g = (Math.sin(t * 1.2 + i) + 1) / 2;
        ctx.beginPath();
        ctx.arc(c.x, c.y, 6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,255,136,${0.5 + g * 0.5})`;
        ctx.shadowBlur = 15 * g; ctx.shadowColor = "#00ff88";
        ctx.fill(); ctx.shadowBlur = 0;
      });

      // Center core
      const coreGlow = (Math.sin(t * 2) + 1) / 2;
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 20 + coreGlow * 5);
      grad.addColorStop(0, `rgba(0,200,255,${0.8 + coreGlow * 0.2})`);
      grad.addColorStop(0.5, `rgba(0,100,255,0.4)`);
      grad.addColorStop(1, "transparent");
      ctx.beginPath();
      ctx.arc(cx, cy, 20 + coreGlow * 5, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.shadowBlur = 30; ctx.shadowColor = "#00c8ff";
      ctx.fill(); ctx.shadowBlur = 0;

      // Rotating scan line
      const scanAngle = t * 1.5;
      const grad2 = ctx.createConicalGradient
        ? null
        : null;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, 120, scanAngle, scanAngle + 0.5);
      ctx.closePath();
      ctx.fillStyle = "rgba(0,200,255,0.04)";
      ctx.fill();

      animRef.current = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  const typeLabel = formData?.constructionType?.toUpperCase() || "SITE";

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      justifyContent: "center", padding: "40px 24px", position: "relative",
    }}>
      <div className="grid-bg" />
      <div className="scanline" />

      <div style={{ maxWidth: 900, width: "100%", zIndex: 2 }}>
        {/* Header */}
        <div className="fade-in-up" style={{ textAlign: "center", marginBottom: 48 }}>
          <div className="tag-badge" style={{ marginBottom: 16 }}>
            <div className="spin" style={{ display: "inline-block", fontSize: "0.8rem" }}>⚙️</div>
            AI ENGINE RUNNING
          </div>
          <h1 className="section-title" style={{ fontSize: "clamp(1.5rem,4vw,2.5rem)" }}>
            Analyzing {typeLabel} Suitability
          </h1>
          <p style={{ color: "var(--text-muted)", marginTop: 8 }}>
            {formData?.location || "Selected location"} · {formData?.radius || 5}km radius
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, alignItems: "start" }}>
          {/* Brain animation */}
          <div className="fade-in-up-1" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
            <div style={{ position: "relative" }}>
              <canvas ref={canvasRef} width={300} height={300} style={{ display: "block" }} />
              {/* Outer glow rings */}
              <div style={{
                position: "absolute", top: "50%", left: "50%",
                transform: "translate(-50%,-50%)",
                width: 240, height: 240,
                borderRadius: "50%",
                border: "1px solid rgba(0,200,255,0.08)",
                animation: "pulseRing 3s ease-out infinite",
                pointerEvents: "none",
              }} />
            </div>

            {/* Progress */}
            <div style={{ width: "100%", maxWidth: 260 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--text-muted)" }}>ANALYSIS PROGRESS</span>
                <span style={{ fontFamily: "var(--font-display)", fontSize: "0.85rem", fontWeight: 700, color: "var(--accent)" }}>{progress}%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${progress}%` }} />
              </div>
            </div>

            {/* Data metrics streaming */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, width: "100%", maxWidth: 260 }}>
              {[
                { label: "Data Points", val: Math.floor(progress * 847.3) },
                { label: "Zones Scanned", val: Math.floor(progress * 0.56) },
                { label: "OSM Nodes", val: Math.floor(progress * 234.1) },
                { label: "ML Iterations", val: Math.floor(progress * 12.8) },
              ].map((m, i) => (
                <div key={i} style={{
                  background: "rgba(0,200,255,0.04)",
                  border: "1px solid var(--border)",
                  borderRadius: 8, padding: "10px 12px",
                }}>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: "var(--text-muted)", marginBottom: 4 }}>{m.label}</div>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: "0.9rem", fontWeight: 700, color: "var(--accent)" }}>
                    {m.val.toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Stage list */}
          <div className="fade-in-up-2">
            <div style={{ fontFamily: "var(--font-display)", fontSize: "0.75rem", color: "var(--accent)", letterSpacing: "0.1em", marginBottom: 20 }}>
              PROCESSING PIPELINE
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {STAGES.map((stage, i) => {
                const isDone = completed.includes(i);
                const isActive = currentStage === i && !isDone;
                return (
                  <div key={stage.id} className={isDone || isActive ? "stage-item" : ""} style={{
                    display: "flex", alignItems: "center", gap: 14,
                    padding: "12px 16px", borderRadius: 10,
                    border: "1px solid",
                    borderColor: isDone ? "rgba(16,185,129,0.3)" : isActive ? "var(--border-glow)" : "var(--border)",
                    background: isDone ? "rgba(16,185,129,0.05)" : isActive ? "rgba(0,200,255,0.06)" : "rgba(0,200,255,0.02)",
                    opacity: !isDone && !isActive && i > currentStage ? 0.4 : 1,
                    transition: "all 0.4s",
                    animationDelay: `${i * 0.05}s`,
                  }}>
                    {/* Status icon */}
                    <div style={{ fontSize: "1rem", minWidth: 24, textAlign: "center" }}>
                      {isDone ? "✅" : isActive ? <span className="spin" style={{ display: "inline-block" }}>⚙️</span> : "○"}
                    </div>
                    {/* Stage emoji */}
                    <div style={{ fontSize: "0.9rem", minWidth: 20 }}>{stage.icon}</div>
                    {/* Label */}
                    <div style={{
                      fontFamily: "var(--font-body)", fontSize: "0.88rem",
                      color: isDone ? "var(--success)" : isActive ? "var(--accent)" : "var(--text-muted)",
                      fontWeight: isActive ? 600 : 400,
                    }}>
                      {stage.label}
                    </div>
                    {/* Active indicator */}
                    {isActive && (
                      <div style={{ marginLeft: "auto", display: "flex", gap: 4, alignItems: "center" }}>
                        {[0, 1, 2].map(d => (
                          <div key={d} style={{
                            width: 5, height: 5, borderRadius: "50%",
                            background: "var(--accent)",
                            animation: `glowPulse 0.8s ${d * 0.2}s ease-in-out infinite`,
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

        {/* Bottom status */}
        <div className="fade-in-up-5" style={{ textAlign: "center", marginTop: 40 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 10,
            padding: "12px 28px", borderRadius: 40,
            background: "rgba(0,200,255,0.05)",
            border: "1px solid var(--border-glow)",
            fontFamily: "var(--font-mono)", fontSize: "0.72rem",
            color: "var(--accent)", letterSpacing: "0.1em",
          }}>
            <span className="spin" style={{ display: "inline-block" }}>⚙</span>
            {progress < 100 ? `PROCESSING · ${STAGES[Math.min(currentStage, STAGES.length-1)]?.label?.toUpperCase()}` : "ANALYSIS COMPLETE · LOADING RESULTS..."}
          </div>
        </div>
      </div>
    </div>
  );
}
