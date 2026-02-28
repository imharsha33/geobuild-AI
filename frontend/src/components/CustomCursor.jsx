import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });
  const raf = useRef(null);

  useEffect(() => {
    const onMove = (e) => { pos.current = { x: e.clientX, y: e.clientY }; };
    window.addEventListener("mousemove", onMove);

    const animate = () => {
      if (dotRef.current) {
        dotRef.current.style.left = pos.current.x + "px";
        dotRef.current.style.top = pos.current.y + "px";
      }
      if (ringRef.current) {
        ring.current.x += (pos.current.x - ring.current.x) * 0.12;
        ring.current.y += (pos.current.y - ring.current.y) * 0.12;
        ringRef.current.style.left = ring.current.x + "px";
        ringRef.current.style.top = ring.current.y + "px";
      }
      raf.current = requestAnimationFrame(animate);
    };
    animate();

    // Hover effects
    const addHover = () => {
      if (dotRef.current) dotRef.current.style.transform = "translate(-50%,-50%) scale(2)";
      if (ringRef.current) { ringRef.current.style.transform = "translate(-50%,-50%) scale(1.5)"; ringRef.current.style.borderColor = "rgba(0,255,136,0.7)"; }
    };
    const removeHover = () => {
      if (dotRef.current) dotRef.current.style.transform = "translate(-50%,-50%) scale(1)";
      if (ringRef.current) { ringRef.current.style.transform = "translate(-50%,-50%) scale(1)"; ringRef.current.style.borderColor = "rgba(0,200,255,0.5)"; }
    };
    document.querySelectorAll("button, a, input, [role=button]").forEach(el => {
      el.addEventListener("mouseenter", addHover);
      el.addEventListener("mouseleave", removeHover);
    });

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" style={{ transition: "transform 0.2s" }} />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}
