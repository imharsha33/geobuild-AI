import { useState, useEffect, useRef } from "react";

const TYPED_STRINGS = [
  "Find the Perfect Location for Your Construction",
  "AI-Powered Site Suitability Analysis",
  "Smart GIS + Real-Time Urban Intelligence",
  "Minimize Risk. Maximize ROI. Build Smarter.",
];

const STATS = [
  { value: 98, suffix: "%", label: "Accuracy Rate" },
  { value: 500, suffix: "+", label: "Cities Analyzed" },
  { value: 12, suffix: "K+", label: "Sites Evaluated" },
  { value: 3.2, suffix: "B$", label: "Projects Optimized" },
];

export default function HeroSection({ onStart }) {
  const [typedText, setTypedText] = useState("");
  const [stringIdx, setStringIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [counters, setCounters] = useState(STATS.map(() => 0));
  const canvasRef = useRef(null);
  const animRef = useRef(null);

  // Typing animation
  useEffect(() => {
    const current = TYPED_STRINGS[stringIdx];
    const delay = deleting ? 40 : 70;
    const timer = setTimeout(() => {
      if (!deleting && charIdx < current.length) {
        setTypedText(current.slice(0, charIdx + 1));
        setCharIdx(c => c + 1);
      } else if (!deleting && charIdx === current.length) {
        setTimeout(() => setDeleting(true), 2000);
      } else if (deleting && charIdx > 0) {
        setTypedText(current.slice(0, charIdx - 1));
        setCharIdx(c => c - 1);
      } else {
        setDeleting(false);
        setStringIdx(s => (s + 1) % TYPED_STRINGS.length);
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [charIdx, deleting, stringIdx]);

  // Counter animation
  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      setCounters(STATS.map(s => {
        const val = s.value * progress;
        return s.value < 100 ? Math.round(val * 10) / 10 : Math.floor(val);
      }));
      if (step >= steps) clearInterval(timer);
    }, interval);
    return () => clearInterval(timer);
  }, []);

  // Neural network canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const nodes = Array.from({ length: 40 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 2.5 + 1,
      pulse: Math.random() * Math.PI * 2,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      nodes.forEach(n => {
        n.x += n.vx; n.y += n.vy; n.pulse += 0.02;
        if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
        if (n.y < 0 || n.y > canvas.height) n.vy *= -1;
      });
      // Connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            const alpha = (1 - dist / 130) * 0.25;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(0,200,255,${alpha})`;
            ctx.lineWidth = 1;
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }
      // Nodes
      nodes.forEach(n => {
        const glow = Math.sin(n.pulse) * 0.5 + 0.5;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,200,255,${0.4 + glow * 0.4})`;
        ctx.shadowBlur = 10 * glow;
        ctx.shadowColor = "rgba(0,200,255,0.8)";
        ctx.fill();
        ctx.shadowBlur = 0;
      });
      animRef.current = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  return (
    <div style={{
      minHeight: "100vh", position: "relative",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: "40px 24px", overflow: "hidden",
    }}>
      <div className="grid-bg" />
      <div className="scanline" />

      {/* Neural canvas background */}
      <canvas ref={canvasRef} style={{
        position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 0,
      }} />

      {/* Radial glow */}
      <div style={{
        position: "absolute", top: "30%", left: "50%",
        transform: "translate(-50%,-50%)",
        width: 700, height: 700,
        background: "radial-gradient(circle, rgba(0,200,255,0.06) 0%, transparent 70%)",
        zIndex: 0, pointerEvents: "none",
      }} />

      {/* Top badge */}
      <div className="tag-badge fade-in-up" style={{ marginBottom: 28, zIndex: 2 }}>
        <svg width="8" height="8" viewBox="0 0 8 8">
          <circle cx="4" cy="4" r="3" fill="currentColor">
            <animate attributeName="opacity" values="1;0.3;1" dur="1.5s" repeatCount="indefinite" />
          </circle>
        </svg>
        AI-Powered · Real-Time GIS · MCDA Optimization
      </div>

      {/* Logo */}
      <div className="fade-in-up-1" style={{ marginBottom: 8, zIndex: 2, textAlign: "center" }}>
        <div style={{
          fontFamily: "var(--font-display)", fontSize: "clamp(2.5rem,7vw,5rem)",
          fontWeight: 900, letterSpacing: "0.06em",
          background: "linear-gradient(135deg, #fff 0%, #00c8ff 50%, #00ff88 100%)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          backgroundClip: "text", lineHeight: 1,
        }}>
          GEO<span style={{ color: "transparent", WebkitTextStroke: "1px rgba(0,200,255,0.6)" }}>BUILD</span>
          <span style={{
            display: "block", fontSize: "0.3em", letterSpacing: "0.4em",
            background: "none", WebkitTextFillColor: "rgba(0,200,255,0.7)", color: "rgba(0,200,255,0.7)",
            marginTop: 4,
          }}>AI ADVISOR</span>
        </div>
      </div>

      {/* Typing headline */}
      <div className="fade-in-up-2" style={{
        maxWidth: 720, textAlign: "center", zIndex: 2,
        fontFamily: "var(--font-display)", fontSize: "clamp(1rem,2.5vw,1.5rem)",
        fontWeight: 600, color: "rgba(255,255,255,0.85)",
        letterSpacing: "0.02em", marginBottom: 32, minHeight: 60,
      }}>
        {typedText}<span className="typing-cursor" />
      </div>

      {/* Subtitle */}
      <p className="fade-in-up-3" style={{
        maxWidth: 560, textAlign: "center", color: "var(--text-dim)",
        fontFamily: "var(--font-body)", fontSize: "1.05rem", marginBottom: 48, zIndex: 2,
      }}>
        Upload city data, select construction type, and let our AI analyze terrain, traffic,
        population, flood zones, and zoning — delivering ranked site recommendations in seconds.
      </p>

      {/* CTA Buttons */}
      <div className="fade-in-up-4" style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center", zIndex: 2, marginBottom: 80 }}>
        <button className="btn-glow glow-pulse" onClick={onStart} style={{ fontSize: "0.85rem", padding: "16px 40px" }}>
          ⚡ Start Analysis
        </button>
        <button className="btn-outline" onClick={onStart}>
          View Demo
        </button>
      </div>

      {/* Stats */}
      <div className="fade-in-up-5" style={{
        display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
        gap: 1, zIndex: 2, maxWidth: 800, width: "100%",
      }}>
        {STATS.map((stat, i) => (
          <div key={i} style={{
            textAlign: "center", padding: "24px 12px",
            borderLeft: i > 0 ? "1px solid var(--border)" : "none",
          }}>
            <div className="counter-num" style={{ fontSize: "clamp(1.5rem,3vw,2.4rem)" }}>
              {counters[i]}{stat.suffix}
            </div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--text-muted)", letterSpacing: "0.12em", marginTop: 6 }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: "absolute", bottom: 24, left: "50%", transform: "translateX(-50%)",
        display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
        zIndex: 2, animation: "float 2s ease-in-out infinite",
      }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: "var(--text-muted)", letterSpacing: "0.15em" }}>SCROLL</div>
        <div style={{ width: 1, height: 40, background: "linear-gradient(to bottom, var(--accent), transparent)" }} />
      </div>
    </div>
  );
}
