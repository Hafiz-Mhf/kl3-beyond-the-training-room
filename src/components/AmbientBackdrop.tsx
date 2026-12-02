import { useEffect, useRef } from 'react';

interface NodeParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
}

const NODE_COLORS = [
  'rgba(0, 125, 135, 0.16)',
  'rgba(56, 213, 229, 0.28)',
  'rgba(181, 184, 245, 0.30)',
] as const;

export function AmbientBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext('2d');
    } catch {
      return;
    }
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const count = width < 640 ? 14 : 24;
    const nodes: NodeParticle[] = Array.from({ length: count }, (_, i) => ({
      x: ((i * 137.5) % 100) * 0.01 * width,
      y: ((i * 73.1) % 100) * 0.01 * height,
      vx: (i % 2 === 0 ? 1 : -1) * (0.1 + (i % 5) * 0.025),
      vy: -0.07 - (i % 4) * 0.025,
      r: 1.5 + (i % 3) * 0.85,
      color: NODE_COLORS[i % NODE_COLORS.length]!,
    }));

    const tick = () => {
      if (!ctx || document.hidden) {
        rafId = 0;
        return;
      }
      ctx.clearRect(0, 0, width, height);

      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -10) n.x = width + 10;
        if (n.x > width + 10) n.x = -10;
        if (n.y < -10) n.y = height + 10;
        if (n.y > height + 10) n.y = -10;

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.color;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    if (!document.hidden) {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Top-right sweeping Learning-in-Motion aqua/blue ribbon */}
      <svg
        viewBox="0 0 1440 420"
        preserveAspectRatio="none"
        className="absolute -top-8 left-0 w-full h-[260px] sm:h-[340px] opacity-85"
      >
        <defs>
          <linearGradient id="v2TopRibbon" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38D5E5" stopOpacity="0.22" />
            <stop offset="55%" stopColor="#7DD3FC" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#B5B8F5" stopOpacity="0.24" />
          </linearGradient>
        </defs>
        <path
          d="M540 -20 C760 170 1040 240 1460 110 L1460 -20 Z"
          fill="url(#v2TopRibbon)"
        />
        <path
          d="M680 -20 C880 120 1140 185 1460 72"
          fill="none"
          stroke="#38D5E5"
          strokeOpacity="0.32"
          strokeWidth="3"
        />
      </svg>

      {/* Bottom sweeping soft aqua & lavender atmospheric wave */}
      <svg
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 w-full h-[180px] sm:h-[230px] opacity-85 [mask-image:linear-gradient(to_bottom,#000_55%,transparent_100%)]"
      >
        <defs>
          <linearGradient id="v2BottomRibbon" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E8F4FA" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#38D5E5" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#B5B8F5" stopOpacity="0.34" />
          </linearGradient>
        </defs>
        <path
          d="M-20 220 C360 120 740 285 1120 165 C1270 118 1380 130 1460 155 L1460 340 L-20 340 Z"
          fill="url(#v2BottomRibbon)"
        />
        <path
          d="M-20 265 C420 190 880 295 1460 185"
          fill="none"
          stroke="#B5B8F5"
          strokeOpacity="0.38"
          strokeWidth="2.5"
        />
      </svg>

      {/* Subtle soft drifting light washes */}
      <div className="animate-orb-drift absolute -top-24 -right-20 h-[360px] w-[360px] rounded-full bg-[#38D5E5]/14 blur-[100px]" />
      <div className="animate-orb-drift absolute -bottom-28 -left-24 h-[340px] w-[340px] rounded-full bg-[#B5B8F5]/20 blur-[105px]" />

      <canvas ref={canvasRef} className="absolute inset-0" />
    </div>
  );
}
