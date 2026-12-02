import { useLayoutEffect, useRef, type RefObject } from 'react';
import gsap from 'gsap';
import { getRailInsetPercent } from '../content/scenes';

interface MetroTrainProps {
  currentIndex: number;
  totalStations: number;
  railClipRectRef: RefObject<SVGRectElement | null>;
}

/**
 * Reuses the approved MRANTI Express train artwork seated cleanly onto the
 * shared-geometry double-rail SVG track.
 * - Distance-aware timing capped at <= 1,200 ms total.
 * - Smooth mid-flight retargeting from live visual position on rapid clicks/Back/jumps.
 * - Zero continuous idle animation; instant settle under prefers-reduced-motion.
 */
export function MetroTrain({ currentIndex, totalStations, railClipRectRef }: MetroTrainProps) {
  const safeMax = Math.max(1, totalStations - 1);
  const railInset = getRailInsetPercent(totalStations);

  const anchorRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const headlightRef = useRef<SVGPathElement>(null);
  const arrivalRippleRef = useRef<HTMLSpanElement>(null);

  const hasMountedRef = useRef(false);
  const positionPctRef = useRef<number>((currentIndex / safeMax) * 100);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useLayoutEffect(() => {
    const anchor = anchorRef.current;
    const body = bodyRef.current;
    const clipRect = railClipRectRef.current;
    if (!anchor || !body) return;

    const toPct = (currentIndex / safeMax) * 100;

    const applyPosition = (pct: number) => {
      positionPctRef.current = pct;
      anchor.style.left = `${pct}%`;
      if (clipRect) {
        clipRect.setAttribute('width', `${pct}%`);
      }
    };

    // Initial load or refresh: settle immediately at current station with zero replay
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      applyPosition(toPct);
      gsap.set(body, { scaleX: 1, scaleY: 1, rotate: 0, y: 0 });
      if (headlightRef.current) {
        gsap.set(headlightRef.current, { opacity: currentIndex === safeMax ? 0.65 : 0.42, scaleX: 1 });
      }
      if (arrivalRippleRef.current) {
        gsap.set(arrivalRippleRef.current, { opacity: 0, scale: 0.65 });
      }
      return;
    }

    const fromPct = positionPctRef.current;
    const deltaPct = Math.abs(toPct - fromPct);

    if (deltaPct < 0.05) {
      applyPosition(toPct);
      return;
    }

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    timelineRef.current?.kill();

    if (reduced) {
      applyPosition(toPct);
      gsap.set(body, { scaleX: 1, scaleY: 1, rotate: 0, y: 0 });
      if (headlightRef.current) gsap.set(headlightRef.current, { opacity: 0.42, scaleX: 1 });
      if (arrivalRippleRef.current) gsap.set(arrivalRippleRef.current, { opacity: 0, scale: 0.65 });
      return;
    }

    const hops = Math.max(1, (deltaPct / 100) * safeMax);
    const direction = toPct > fromPct ? 1 : -1;

    // Distance-aware timing: ~0.88s adjacent, smoothly scaled up to <=0.98s for 5-hop jump,
    // plus brief ~0.22s destination-only arrival halo (total strictly <= 1,200 ms).
    const travelDuration = Math.min(0.98, 0.8 + (hops - 1) * 0.045);
    const haloDuration = 0.22;
    const proxy = { pct: fromPct };

    const tl = gsap.timeline();
    timelineRef.current = tl;

    // 1. Orient in travel direction + subtle departure acceleration pitch (0–160ms)
    tl.set(body, { scaleX: direction, transformOrigin: '50% 80%' });
    tl.to(
      body,
      {
        rotate: direction * -1.8,
        scaleY: 0.98,
        duration: 0.16,
        ease: 'power2.out',
      },
      0,
    );

    if (headlightRef.current) {
      tl.to(
        headlightRef.current,
        { opacity: 0.85, scaleX: 1.22, transformOrigin: '0% 50%', duration: 0.16, ease: 'power2.out' },
        0,
      );
    }

    // 2. Smooth ease-in-out glide with 1:1 synchronized Ocean Teal rail reveal
    tl.to(
      proxy,
      {
        pct: toPct,
        duration: travelDuration,
        ease: 'power2.inOut',
        onUpdate: () => applyPosition(proxy.pct),
      },
      0,
    );

    // 3. Gentle deceleration & dock settle into destination station
    tl.to(
      body,
      {
        rotate: direction * 1.1,
        scaleY: 1.01,
        duration: 0.14,
        ease: 'power2.out',
      },
      Math.max(0.16, travelDuration - 0.14),
    );

    tl.to(
      body,
      {
        rotate: 0,
        scaleY: 1,
        y: 0,
        duration: 0.16,
        ease: 'power2.out',
      },
      travelDuration,
    );

    if (headlightRef.current) {
      tl.to(
        headlightRef.current,
        {
          opacity: currentIndex === safeMax ? 0.65 : 0.42,
          scaleX: 1,
          duration: 0.2,
          ease: 'power2.out',
        },
        Math.max(0.16, travelDuration - 0.08),
      );
    }

    // 4. Destination-only brief arrival halo (never activates on intermediate skipped stations)
    if (arrivalRippleRef.current) {
      tl.fromTo(
        arrivalRippleRef.current,
        { opacity: 0.78, scale: 0.72 },
        { opacity: 0, scale: 1.85, duration: haloDuration, ease: 'power2.out' },
        Math.max(0, travelDuration - 0.02),
      );
    }

    // 5. After reversing, orient nose cleanly forward again without jarring jump
    if (direction === -1) {
      tl.to(body, { scaleX: 1, duration: 0.18, ease: 'power2.inOut' }, travelDuration + 0.04);
    }

    return () => {
      tl.kill();
    };
  }, [currentIndex, railClipRectRef, safeMax]);

  return (
    <div
      aria-hidden="true"
      data-testid="metro-express-train"
      data-station={currentIndex + 1}
      className="pointer-events-none relative mx-auto -mb-[8px] sm:-mb-[3px] h-[16px] sm:h-[20px] w-full z-20"
    >
      <div style={{ left: railInset, right: railInset }} className="absolute inset-y-0">
        <div
          ref={anchorRef}
          className="absolute bottom-0 left-0 -translate-x-1/2"
        >
          {/* Destination-only arrival halo centered over destination station marker */}
          <span
            ref={arrivalRippleRef}
            style={{ opacity: 0 }}
            className="pointer-events-none absolute left-1/2 top-[29px] sm:top-[33px] h-5 w-5 sm:h-7 sm:w-7 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#38D5E5]"
          />

          <div ref={bodyRef} className="flex items-end justify-center">
            {/* Existing Approved MRANTI Express Train Artwork (Preserved) */}
            <svg
              viewBox="0 0 64 20"
              className="block h-[15px] w-[48px] sm:h-[19px] sm:w-[60px] overflow-visible"
              focusable="false"
            >
              <defs>
                <linearGradient id="mrantiTrainBody" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#092354" />
                  <stop offset="68%" stopColor="#0D3470" />
                  <stop offset="100%" stopColor="#007D87" />
                </linearGradient>
                <linearGradient id="mrantiTrainHeadlight" x1="0%" y1="50%" x2="100%" y2="50%">
                  <stop offset="0%" stopColor="#38D5E5" stopOpacity="0.92" />
                  <stop offset="100%" stopColor="#38D5E5" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Soft aqua headlight beam ahead of bullet nose */}
              <path
                ref={headlightRef}
                d="M52 10.5 L64 6.5 L64 15 Z"
                fill="url(#mrantiTrainHeadlight)"
                opacity="0.42"
              />

              {/* Subtle undercarriage contact shadow seated onto rails */}
              <ellipse cx="33" cy="16.4" rx="19" ry="1.4" fill="rgba(9,35,84,0.18)" />

              {/* Aerodynamic MRANTI Express bullet train fuselage */}
              <path
                d="M15 15.5 C13.2 15.5 12.5 14.2 12.5 12.5 L12.5 8.5 C12.5 6.3 14.2 5 16.5 5 L38 5 C44.5 5 50.2 8.2 53.2 12.2 C54 13.3 53.3 15.5 51.4 15.5 Z"
                fill="url(#mrantiTrainBody)"
              />

              {/* Roof highlight hairline */}
              <path
                d="M16.5 5.8 L37.5 5.8 C42.2 5.8 46.6 7.7 49.5 10.2"
                fill="none"
                stroke="#B5B8F5"
                strokeOpacity="0.48"
                strokeWidth="0.9"
                strokeLinecap="round"
              />

              {/* Ocean Teal / Fresh Aqua livery speed stripe */}
              <path
                d="M13.2 12.8 L52.2 12.8"
                stroke="#38D5E5"
                strokeWidth="1.4"
                strokeLinecap="round"
              />

              {/* Glowing Aqua Cabin Windows + Cockpit Windshield */}
              <rect x="16.5" y="7.5" width="5.5" height="3.2" rx="1.2" fill="#E0F7FA" />
              <rect x="24" y="7.5" width="5.5" height="3.2" rx="1.2" fill="#E0F7FA" />
              <rect x="31.5" y="7.5" width="5.5" height="3.2" rx="1.2" fill="#E0F7FA" />
              <path
                d="M39.5 7.5 L44.2 7.5 C46.4 7.5 48.2 9.1 49.3 10.7 L39.5 10.7 Z"
                fill="#38D5E5"
              />

              {/* Crisp nose headlamp dot */}
              <circle cx="51.8" cy="13.2" r="1.2" fill="#FFFFFF" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
