import { useState, useEffect, useRef } from "react";

export default function InteractiveMap({ zones, selectedZone, onSelectZone }) {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const [tooltip, setTooltip] = useState(null);

  const ZONE_COLORS = {
    "#10b981": { fill: "rgba(16,185,129,0.25)", stroke: "#10b981", label: "HIGH SUITABILITY" },
    "#f59e0b": { fill: "rgba(245,158,11,0.2)", stroke: "#f59e0b", label: "MODERATE" },
    "#ef4444": { fill: "rgba(239,68,68,0.2)", stroke: "#ef4444", label: "LOW SUITABILITY" },
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width = canvas.offsetWidth;
    const H = canvas.height = canvas.offsetHeight;

    let t = 0;

    // Mock map grid data
    const gridCols = 30, gridRows = 20;
    const cellW = W / gridCols, cellH = H / gridRows;

    // Generate a noise-like suitability map
    const suitGrid = Array.from({ length: gridRows }, (_, r) =>
      Array.from({ length: gridCols }, (_, c) => {
        // Simulate suitability zones
        const dx = c - gridCols / 2, dy = r - gridRows / 2;
        const d = Math.sqrt(dx * dx + dy * dy);
        const base = Math.sin(c * 0.4) * Math.cos(r * 0.3) * 0.5 + 0.5;
        return Math.max(0, Math.min(1, base - d / (gridCols * 0.8)));
      })
    );

    // Road lines (mock)
    const roads = [
      { x1: 0, y1: H * 0.35, x2: W, y2: H * 0.38 },
      { x1: 0, y1: H * 0.65, x2: W, y2: H * 0.63 },
      { x1: W * 0.3, y1: 0, x2: W * 0.32, y2: H },
      { x1: W * 0.7, y1: 0, x2: W * 0.68, y2: H },
    ];

    // Zone positions (normalized 0-1)
    const zonePositions = [
      { nx: 0.35, ny: 0.4, radius: 70 },
      { nx: 0.62, ny: 0.6, radius: 60 },
      { nx: 0.72, ny: 0.3, radius: 55 },
    ];

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      t += 0.015;

      // Dark map base
      ctx.fillStyle = "#061220";
      ctx.fillRect(0, 0, W, H);

      // Grid cells (suitability heatmap)
      suitGrid.forEach((row, r) => {
        row.forEach((val, c) => {
          const x = c * cellW, y = r * cellH;
          const alpha = val * 0.25;
          if (val > 0.6) ctx.fillStyle = `rgba(16,185,129,${alpha})`;
          else if (val > 0.35) ctx.fillStyle = `rgba(245,158,11,${alpha * 0.8})`;
          else ctx.fillStyle = `rgba(239,68,68,${alpha * 0.6})`;
          ctx.fillRect(x, y, cellW, cellH);
        });
      });

      // Grid lines (map-like)
      ctx.strokeStyle = "rgba(0,200,255,0.06)";
      ctx.lineWidth = 0.5;
      for (let i = 0; i <= gridCols; i++) {
        ctx.beginPath(); ctx.moveTo(i * cellW, 0); ctx.lineTo(i * cellW, H); ctx.stroke();
      }
      for (let i = 0; i <= gridRows; i++) {
        ctx.beginPath(); ctx.moveTo(0, i * cellH); ctx.lineTo(W, i * cellH); ctx.stroke();
      }

      // Roads
      roads.forEach(r => {
        ctx.beginPath();
        ctx.moveTo(r.x1, r.y1); ctx.lineTo(r.x2, r.y2);
        ctx.strokeStyle = "rgba(150,150,200,0.25)";
        ctx.lineWidth = 3;
        ctx.stroke();
        // Center line
        ctx.beginPath();
        ctx.moveTo(r.x1, r.y1); ctx.lineTo(r.x2, r.y2);
        ctx.strokeStyle = "rgba(200,200,255,0.1)";
        ctx.lineWidth = 1;
        ctx.setLineDash([8, 10]);
        ctx.stroke();
        ctx.setLineDash([]);
      });

      // Zone highlights
      zones.forEach((zone, i) => {
        const pos = zonePositions[i];
        if (!pos) return;
        const zx = pos.nx * W, zy = pos.ny * H;
        const r = pos.radius + Math.sin(t + i) * 4;
        const isSelected = selectedZone?.id === zone.id;
        const colors = ZONE_COLORS[zone.color] || ZONE_COLORS["#10b981"];

        // Outer glow rings
        for (let ring = 3; ring > 0; ring--) {
          ctx.beginPath();
          ctx.arc(zx, zy, r + ring * 15, 0, Math.PI * 2);
          ctx.strokeStyle = zone.color.replace(")", `,${0.06 * (isSelected ? 2 : 1)})`).replace("rgb", "rgba");
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // Filled zone
        const grad = ctx.createRadialGradient(zx, zy, 0, zx, zy, r);
        grad.addColorStop(0, colors.fill.replace("0.25", isSelected ? "0.5" : "0.3"));
        grad.addColorStop(0.7, colors.fill);
        grad.addColorStop(1, "transparent");
        ctx.beginPath();
        ctx.arc(zx, zy, r, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        // Border
        ctx.beginPath();
        ctx.arc(zx, zy, r, 0, Math.PI * 2);
        ctx.strokeStyle = colors.stroke;
        ctx.lineWidth = isSelected ? 2.5 : 1.5;
        ctx.globalAlpha = 0.7 + Math.sin(t * 2 + i) * 0.2;
        ctx.stroke();
        ctx.globalAlpha = 1;

        // Center pin
        ctx.beginPath();
        ctx.arc(zx, zy, 8, 0, Math.PI * 2);
        ctx.fillStyle = zone.color;
        ctx.shadowBlur = 15; ctx.shadowColor = zone.color;
        ctx.fill(); ctx.shadowBlur = 0;

        // Zone label
        ctx.font = `bold 11px 'JetBrains Mono', monospace`;
        ctx.fillStyle = "#fff";
        ctx.textAlign = "center";
        ctx.shadowBlur = 8; ctx.shadowColor = "rgba(0,0,0,0.8)";
        ctx.fillText(`Z${i + 1}: ${zone.score}%`, zx, zy + r + 20);
        ctx.shadowBlur = 0;

        // Animated scan circle on selected
        if (isSelected) {
          const scanR = r + ((t * 30) % 80);
          ctx.beginPath();
          ctx.arc(zx, zy, scanR, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(0,200,255,${Math.max(0, 0.4 - scanR / 200)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      });

      // Compass
      const cpx = W - 40, cpy = 40;
      ctx.font = "10px monospace";
      ctx.fillStyle = "rgba(0,200,255,0.6)"; ctx.textAlign = "center";
      ctx.fillText("N", cpx, cpy - 18);
      ctx.strokeStyle = "rgba(0,200,255,0.4)"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(cpx, cpy - 14); ctx.lineTo(cpx, cpy + 14); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cpx - 14, cpy); ctx.lineTo(cpx + 14, cpy); ctx.stroke();

      // Scale bar
      ctx.strokeStyle = "rgba(255,255,255,0.3)"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(20, H - 20); ctx.lineTo(70, H - 20); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(20, H - 24); ctx.lineTo(20, H - 16); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(70, H - 24); ctx.lineTo(70, H - 16); ctx.stroke();
      ctx.font = "9px monospace"; ctx.fillStyle = "rgba(255,255,255,0.4)"; ctx.textAlign = "center";
      ctx.fillText("2 km", 45, H - 28);

      // Coordinate display
      ctx.font = "9px JetBrains Mono, monospace";
      ctx.fillStyle = "rgba(0,200,255,0.5)"; ctx.textAlign = "left";
      ctx.fillText("13.0827° N  80.2707° E", 12, 18);

      animRef.current = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(animRef.current);
  }, [zones, selectedZone]);

  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      <canvas
        ref={canvasRef}
        style={{ width: "100%", height: "100%", display: "block", borderRadius: 14 }}
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width;
          const y = (e.clientY - rect.top) / rect.height;
          const positions = [
            { nx: 0.35, ny: 0.4 }, { nx: 0.62, ny: 0.6 }, { nx: 0.72, ny: 0.3 },
          ];
          zones.forEach((zone, i) => {
            const pos = positions[i];
            if (!pos) return;
            const dx = x - pos.nx, dy = y - pos.ny;
            if (Math.sqrt(dx*dx + dy*dy) < 0.12) onSelectZone(zone);
          });
        }}
      />

      {/* Legend */}
      <div style={{
        position: "absolute", bottom: 16, right: 16,
        background: "rgba(2,8,20,0.85)", border: "1px solid var(--border)",
        borderRadius: 8, padding: "10px 14px", backdropFilter: "blur(10px)",
      }}>
        {[
          { color: "#10b981", label: "High Suitability" },
          { color: "#f59e0b", label: "Moderate" },
          { color: "#ef4444", label: "Not Recommended" },
        ].map(l => (
          <div key={l.color} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 5 }}>
            <div style={{ width: 12, height: 12, borderRadius: "50%", background: l.color, boxShadow: `0 0 6px ${l.color}` }} />
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: "var(--text-dim)" }}>{l.label}</span>
          </div>
        ))}
      </div>

      {/* Layer toggles */}
      <div style={{
        position: "absolute", top: 12, left: 12,
        display: "flex", gap: 8, flexWrap: "wrap",
      }}>
        {["Heatmap", "Roads", "Flood Zone", "Population"].map(layer => (
          <div key={layer} style={{
            background: "rgba(0,200,255,0.08)", border: "1px solid var(--border-glow)",
            borderRadius: 6, padding: "4px 10px",
            fontFamily: "var(--font-mono)", fontSize: "0.58rem",
            color: "var(--accent)", cursor: "pointer", letterSpacing: "0.06em",
          }}>
            {layer}
          </div>
        ))}
      </div>
    </div>
  );
}
