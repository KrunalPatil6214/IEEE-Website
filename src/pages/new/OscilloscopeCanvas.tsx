import { useEffect, useRef } from "react";

export default function OscilloscopeCanvas({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(active);
  activeRef.current = active;

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    let rafId: number;
    let t = 0;
    let activation = 0;

    // Handle resize
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * (window.devicePixelRatio || 1);
      canvas.height = rect.height * (window.devicePixelRatio || 1);
      ctx.scale(window.devicePixelRatio || 1, window.devicePixelRatio || 1);
    };
    resize();
    window.addEventListener("resize", resize);

    const waves = [
      { color: "#006699", label: "MEMBERS CH1", speed: 1.0, fn: (x: number, _t: number) => Math.sin(x * 0.08 + _t) },
      { color: "#C8960C", label: "EVENTS CH2", speed: 1.4, fn: (x: number, _t: number) => Math.sign(Math.sin(x * 0.1 + _t)) },
      { color: "#2D7A4A", label: "YEARS CH3", speed: 0.7, fn: (x: number, _t: number) => ((x * 0.06 + _t) % (2 * Math.PI)) / Math.PI - 1 },
      { color: "#C4501A", label: "AWARDS CH4", speed: 1.8, fn: (x: number, _t: number) => ((x * 0.12 + _t) % (2 * Math.PI)) / Math.PI - 1 },
    ];

    const render = () => {
      const rect = canvas.getBoundingClientRect();
      const W = rect.width, H = rect.height;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#1A1410";
      ctx.fillRect(0, 0, W, H);

      // Grid
      ctx.strokeStyle = "rgba(255,255,255,0.06)";
      ctx.lineWidth = 0.5;
      for (let x = 0; x < W; x += 20) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      for (let y = 0; y < H; y += 20) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

      if (activeRef.current && activation < 1) activation = Math.min(activation + 0.02, 1);

      waves.forEach((wave, wi) => {
        const channelH = H / waves.length;
        const centerY = channelH * (wi + 0.5);
        const amp = channelH * 0.35 * activation;

        // Channel label
        ctx.fillStyle = wave.color;
        ctx.font = "700 7px 'JetBrains Mono', monospace";
        ctx.fillText(wave.label, 8, centerY + 3);

        // Draw waveform 3x for phosphor glow
        [[3, 0.2], [2, 0.5], [1, 1.0]].forEach(([lw, alpha]) => {
          ctx.strokeStyle = wave.color;
          ctx.globalAlpha = alpha * activation;
          ctx.lineWidth = lw;
          ctx.shadowColor = wave.color;
          ctx.shadowBlur = lw === 1 ? 4 : 0;
          ctx.beginPath();
          for (let x = 60; x < W; x++) {
            const y = centerY + wave.fn(x + t * wave.speed * 50, t * wave.speed) * amp;
            x === 60 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
          }
          ctx.stroke();
          ctx.globalAlpha = 1;
          ctx.shadowBlur = 0;
        });
      });

      // Brand plate
      ctx.fillStyle = "rgba(247,243,235,0.25)";
      ctx.font = "7px 'JetBrains Mono', monospace";
      ctx.textAlign = "right";
      ctx.fillText("IEEE-OSC · ADYPSOE-2025", W - 10, H - 8);
      ctx.textAlign = "left";

      t += 0.016;
      rafId = requestAnimationFrame(render);
    };
    render();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={1200}
      height={120}
      style={{ width: "100%", height: 120, display: "block" }}
    />
  );
}