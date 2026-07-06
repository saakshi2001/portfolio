"use client";

import { useEffect, useRef } from "react";

type Blob = {
  baseX: number;
  baseY: number;
  r: number;
  color: string;
  ax: number;
  ay: number;
  speed: number;
  phase: number;
};

export function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W = window.innerWidth;
    let H = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      W = window.innerWidth;
      H = Math.max(window.innerHeight, document.body.scrollHeight);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.scale(dpr, dpr);
    };
    resize();

    const palette = ["#f0a23a", "#2bb3a3", "#c2603a", "#1d8c80"];
    const blobs: Blob[] = Array.from({ length: 5 }, (_, i) => ({
      baseX: Math.random() * W,
      baseY: Math.random() * H,
      r: 240 + Math.random() * 220,
      color: palette[i % palette.length],
      ax: 120 + Math.random() * 160,
      ay: 90 + Math.random() * 140,
      speed: 0.00012 + Math.random() * 0.00012,
      phase: Math.random() * Math.PI * 2,
    }));

    let raf: number;
    let t = 0;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      t += 1;
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";
      for (const b of blobs) {
        const x = b.baseX + Math.sin(t * b.speed + b.phase) * b.ax;
        const y = b.baseY + Math.cos(t * b.speed * 1.3 + b.phase) * b.ay;
        const grad = ctx.createRadialGradient(x, y, 0, x, y, b.r);
        grad.addColorStop(0, b.color + "33");
        grad.addColorStop(1, b.color + "00");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, b.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
    };
    animate();

    const onResize = () => {
      resize();
      for (const b of blobs) {
        b.baseX = Math.min(b.baseX, W);
        b.baseY = Math.min(b.baseY, H);
      }
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="ambient-canvas" style={{ filter: "blur(70px)" }} />
      <div className="ambient-grid" />
    </>
  );
}
