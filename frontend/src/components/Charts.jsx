import { useEffect, useRef, useState } from "react";

export function ScoreGauge({ score, label, color = "#00c8ff", size = 160 }) {
  const [animScore, setAnimScore] = useState(0);
  useEffect(() => {
    let frame = 0;
    const total = 60;
    const timer = setInterval(() => {
      frame++;
      setAnimScore(Math.round(score * (frame / total)));
      if (frame >= total) clearInterval(timer);
    }, 20);
    return () => clearInterval(timer);
  }, [score]);

  const r = (size / 2) - 14;
  const circ = 2 * Math.PI * r;
  const pct = animScore / 100;
  const dashOffset = circ * (1 - pct * 0.75);

  const getColor = (s) => s > 70 ? "#10b981" : s > 45 ? "#f59e0b" : "#ef4444";
  const gaugeColor = color === "auto" ? getColor(animScore) : color;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
      <div style={{ position: "relative", width: size, height: size }}>
        <svg width={size} height={size} className="score-ring">
          {/* Background arc */}
          <circle
            cx={size / 2} cy={size / 2} r={r}
            fill="none" stroke="rgba(255,255,255,0.06)"
            strokeWidth={10}
            strokeDasharray={`${circ * 0.75} ${circ * 0.25}`}
            strokeDashoffset={circ * 0.125}
            strokeLinecap="round"
          />
          {/* Score arc */}
          <circle
            cx={size / 2} cy={size / 2} r={r}
            fill="none" stroke={gaugeColor}
            strokeWidth={10}
            strokeDasharray={`${circ * pct * 0.75} ${circ * (1 - pct * 0.75)}`}
            strokeDashoffset={circ * 0.125}
            strokeLinecap="round"
            style={{
              filter: `drop-shadow(0 0 8px ${gaugeColor})`,
              transition: "stroke-dasharray 0.05s",
            }}
          />
          {/* Glow dots */}
          {[0.25, 0.5, 0.75].map((p, i) => {
            const angle = (-135 + p * 270) * Math.PI / 180;
            const cx2 = size / 2 + Math.cos(angle) * r;
            const cy2 = size / 2 + Math.sin(angle) * r;
            return (
              <circle key={i} cx={cx2} cy={cy2} r={2.5}
                fill="rgba(255,255,255,0.15)" />
            );
          })}
        </svg>
        {/* Center value */}
        <div style={{
          position: "absolute", top: "50%", left: "50%",
          transform: "translate(-50%, -50%)",
          textAlign: "center",
        }}>
          <div style={{
            fontFamily: "var(--font-display)", fontSize: size > 140 ? "2rem" : "1.4rem",
            fontWeight: 900, color: gaugeColor,
            textShadow: `0 0 20px ${gaugeColor}`,
            lineHeight: 1,
          }}>{animScore}</div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.55rem", color: "var(--text-muted)", letterSpacing: "0.1em" }}>/ 100</div>
        </div>
      </div>
      <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--text-muted)", letterSpacing: "0.1em", textAlign: "center" }}>
        {label}
      </div>
    </div>
  );
}

export function MetricBar({ label, value, max = 100, color = "#00c8ff", unit = "%" }) {
  const [animVal, setAnimVal] = useState(0);
  useEffect(() => {
    let frame = 0;
    const timer = setInterval(() => {
      frame++;
      setAnimVal(Math.round(value * frame / 50));
      if (frame >= 50) clearInterval(timer);
    }, 24);
    return () => clearInterval(timer);
  }, [value]);

  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--text-dim)", letterSpacing: "0.06em" }}>{label}</span>
        <span style={{ fontFamily: "var(--font-display)", fontSize: "0.8rem", fontWeight: 700, color }}>{animVal}{unit}</span>
      </div>
      <div className="progress-bar">
        <div style={{
          height: "100%", borderRadius: 3,
          background: `linear-gradient(90deg, ${color}99, ${color})`,
          width: `${(animVal / max) * 100}%`,
          transition: "width 0.05s",
          position: "relative",
        }}>
          <div style={{
            position: "absolute", right: 0, top: 0,
            width: 3, height: "100%",
            background: color,
            boxShadow: `0 0 8px ${color}`,
            borderRadius: 2,
          }} />
        </div>
      </div>
    </div>
  );
}

export function MiniSparkline({ data, color = "#00c8ff", width = 120, height = 40 }) {
  if (!data || data.length < 2) return null;
  const min = Math.min(...data), max = Math.max(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((v - min) / range) * height;
    return `${x},${y}`;
  }).join(" ");

  return (
    <svg width={width} height={height} style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id={`sg-${color.replace("#", "")}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon
        points={`0,${height} ${pts} ${width},${height}`}
        fill={`url(#sg-${color.replace("#", "")})`}
      />
      <polyline points={pts} fill="none" stroke={color} strokeWidth={1.5}
        style={{ filter: `drop-shadow(0 0 4px ${color})` }} />
      {/* Last point dot */}
      <circle cx={width} cy={height - ((data[data.length - 1] - min) / range) * height}
        r={3} fill={color} style={{ filter: `drop-shadow(0 0 6px ${color})` }} />
    </svg>
  );
}
