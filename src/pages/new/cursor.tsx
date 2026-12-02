import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const trailRef = useRef<{ x: number; y: number; alpha: number }[]>([]);

  useEffect(() => {
    // Disable on touch devices
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
    if (isTouchDevice) {
      document.body.style.cursor = "auto";
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);

    const onMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
      }
      trailRef.current.push({ x: e.clientX, y: e.clientY, alpha: 0.8 });
      if (trailRef.current.length > 60) trailRef.current.shift();
    };
    window.addEventListener("mousemove", onMove);

    let rafId: number;
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      trailRef.current.forEach((pt, i) => {
        pt.alpha *= 0.94;
        ctx.globalAlpha = pt.alpha * (i / trailRef.current.length) * 0.5;
        ctx.fillStyle = "#006699";
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 2.5, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(render);
    };
    render();

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // Don't render on touch devices
  if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
    return null;
  }

  return (
    <>
      <canvas ref={canvasRef} className="cursor-trail-canvas" />
      <div ref={cursorRef} className="cursor-probe" style={{ position: "fixed", pointerEvents: "none", zIndex: 99999 }}>
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          {/* Crosshair arms */}
          <line x1="14" y1="0" x2="14" y2="8" stroke="#006699" strokeWidth="0.75" />
          <line x1="14" y1="20" x2="14" y2="28" stroke="#006699" strokeWidth="0.75" />
          <line x1="0" y1="14" x2="8" y2="14" stroke="#006699" strokeWidth="0.75" />
          <line x1="20" y1="14" x2="28" y2="14" stroke="#006699" strokeWidth="0.75" />
          {/* Target ring */}
          <circle cx="14" cy="14" r="7" stroke="#006699" strokeWidth="1" fill="none" />
          {/* Center dot */}
          <circle cx="14" cy="14" r="2" fill="#006699" />
          {/* Tick marks */}
          <line x1="14" y1="3" x2="14" y2="5" stroke="#006699" strokeWidth="1" />
          <line x1="14" y1="23" x2="14" y2="25" stroke="#006699" strokeWidth="1" />
          <line x1="3" y1="14" x2="5" y2="14" stroke="#006699" strokeWidth="1" />
          <line x1="23" y1="14" x2="25" y2="14" stroke="#006699" strokeWidth="1" />
        </svg>
      </div>
    </>
  );
}
