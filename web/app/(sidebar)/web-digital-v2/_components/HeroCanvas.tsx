"use client";

import { useEffect } from "react";

/** Animated particle background on #bg-canvas (old inline script, same maths). Renders nothing. */
export default function HeroCanvas() {
  useEffect(() => {
    const canvas = document.getElementById("bg-canvas") as HTMLCanvasElement | null;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let W = 0,
      H = 0,
      frame = 0;
    const particles: { x: number; y: number; vx: number; vy: number; size: number; alpha: number; color: string }[] =
      [];
    function resize() {
      W = canvas!.width = canvas!.offsetWidth;
      H = canvas!.height = canvas!.offsetHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2 + 0.5,
        alpha: Math.random() * 0.5 + 0.1,
        color: Math.random() > 0.7 ? "204,34,41" : "201,168,76",
      });
    }

    let t = 0;
    function draw() {
      t++;
      ctx!.clearRect(0, 0, W, H);

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i]!,
            b = particles[j]!;
          const dx = a.x - b.x,
            dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx!.beginPath();
            ctx!.moveTo(a.x, a.y);
            ctx!.lineTo(b.x, b.y);
            ctx!.strokeStyle = `rgba(204,34,41,${0.12 * (1 - dist / 120)})`;
            ctx!.lineWidth = 0.6;
            ctx!.stroke();
          }
        }
      }

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(${p.color},${p.alpha})`;
        ctx!.fill();
      });

      // Pulsing ring at bottom right
      const pr = 60 + Math.sin(t * 0.03) * 20;
      const px = W * 0.75,
        py = H * 0.65;
      ctx!.beginPath();
      ctx!.arc(px, py, pr, 0, Math.PI * 2);
      ctx!.strokeStyle = `rgba(204,34,41,${0.04 + Math.sin(t * 0.03) * 0.02})`;
      ctx!.lineWidth = 1;
      ctx!.stroke();

      frame = requestAnimationFrame(draw);
    }
    draw();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);
  return null;
}
