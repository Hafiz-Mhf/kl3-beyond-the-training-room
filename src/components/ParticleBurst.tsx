import { useEffect, useRef } from 'react';

interface ParticleBurstProps {
  trigger: number;
  count?: number;
  originY?: number;
  ringRadius?: number;
  archOnly?: boolean;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
  maxLife: number;
}

const PALETTE = ['#007D87', '#38D5E5', '#2563EB', '#B5B8F5', '#10B981'];

export function ParticleBurst({
  trigger,
  count = 34,
  originY = 0.42,
  ringRadius = 0,
  archOnly = false,
}: ParticleBurstProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (trigger <= 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext('2d');
    } catch {
      return;
    }
    if (!ctx) return;

    const width = window.innerWidth;
    const height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = width * 0.5;
    const cy = height * originY;
    const rx = Math.min(ringRadius, width * 0.34);
    const ry = Math.min(ringRadius * 0.45, height * 0.14);
    const sparks: Spark[] = Array.from({ length: count }, (_, i) => {
      const angle = archOnly
        ? -Math.PI + (Math.PI * (i + 0.5)) / count + (Math.random() - 0.5) * 0.14
        : (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      const speed = archOnly ? 1.4 + Math.random() * 2.2 : 2.4 + Math.random() * 4.6;
      return {
        x: cx + Math.cos(angle) * rx,
        y: cy + Math.sin(angle) * ry,
        vx: Math.cos(angle) * speed,
        vy: archOnly ? Math.sin(angle) * speed - 0.9 : Math.sin(angle) * speed - 1.3,
        size: archOnly ? 1.8 + Math.random() * 2.0 : 2 + Math.random() * 2.8,
        color: PALETTE[i % PALETTE.length]!,
        life: 0,
        maxLife: archOnly ? 32 + Math.floor(Math.random() * 14) : 40 + Math.floor(Math.random() * 22),
      };
    });

    let rafId = 0;
    const draw = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      let alive = false;

      for (const s of sparks) {
        s.life += 1;
        if (s.life >= s.maxLife) continue;
        alive = true;
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.96;
        s.vy = s.vy * 0.96 + 0.08;
        const opacity = Math.max(0, 1 - s.life / s.maxLife);
        ctx.globalAlpha = opacity;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      if (alive) {
        rafId = window.requestAnimationFrame(draw);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    rafId = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(rafId);
      ctx?.clearRect(0, 0, width, height);
    };
  }, [trigger, count, originY, ringRadius, archOnly]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}

