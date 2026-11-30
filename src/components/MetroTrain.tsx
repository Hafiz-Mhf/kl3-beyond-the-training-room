import { useLayoutEffect, useRef, type RefObject } from 'react';
import gsap from 'gsap';
import { getRailInsetPercent } from '../content/scenes';

interface MetroTrainProps {
  currentIndex: number;
  totalStations: number;
  railFillRef: RefObject<HTMLDivElement | null>;
}

export function MetroTrain({ currentIndex, totalStations, railFillRef }: MetroTrainProps) {
  const safeMax = Math.max(1, totalStations - 1);
  const railInset = getRailInsetPercent(totalStations);

  const anchorRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const trailsRef = useRef<SVGGElement>(null);
  const headlightRef = useRef<SVGPathElement>(null);
  const arrivalRippleRef = useRef<HTMLSpanElement>(null);
  const prevIndexRef = useRef<number>(currentIndex);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useLayoutEffect(() => {
    const anchor = anchorRef.current;
    const body = bodyRef.current;
    const railFill = railFillRef.current;
    if (!anchor || !body) return;

    const prevIndex = prevIndexRef.current;
    prevIndexRef.current = currentIndex;

    const fromPct = (prevIndex / safeMax) * 100;
    const toPct = (currentIndex / safeMax) * 100;

    if (prevIndex === currentIndex) {
      gsap.set(anchor, { left: `${toPct}%` });
      if (railFill) gsap.set(railFill, { width: `${toPct}%` });
      return;
    }

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    timelineRef.current?.kill();

    if (reduced) {
      gsap.set(anchor, { left: `${toPct}%` });
      if (railFill) gsap.set(railFill, { width: `${toPct}%` });
      gsap.set(body, { scaleX: 1, scaleY: 1, rotate: 0, y: 0 });
      if (trailsRef.current) gsap.set(trailsRef.current, { opacity: 0 });
      if (headlightRef.current) gsap.set(headlightRef.current, { opacity: 0.45, scaleX: 1 });
      if (arrivalRippleRef.current) gsap.set(arrivalRippleRef.current, { opacity: 0, scale: 0.6 });
      return;
    }

    const hops = Math.abs(currentIndex - prevIndex);
    const direction = currentIndex > prevIndex ? 1 : -1;
    const glideDuration = Math.min(1.05, 0.72 + hops * 0.14);

    const tl = gsap.timeline();
    timelineRef.current = tl;

    // 1. Orient MRANTI Express in travel direction + subtle acceleration crouch
    tl.set(body, { scaleX: direction, transformOrigin: '50% 65%' });
    tl.to(
      body,
      {
        rotate: direction * -3,
        scaleY: 0.96,
        duration: 0.16,
        ease: 'power2.out',
      },
      0,
    );

    // 2. Flare speed streaks & extend aqua headlight cone during transit
    if (trailsRef.current) {
      tl.fromTo(
        trailsRef.current,
        { opacity: 0, scaleX: 0.5, x: 4, transformOrigin: '100% 50%' },
        { opacity: 1, scaleX: 1.25, x: 0, duration: 0.2, ease: 'power2.out' },
        0,
      );
    }
    if (headlightRef.current) {
      tl.to(
        headlightRef.current,
        { opacity: 1, scaleX: 1.35, transformOrigin: '0% 50%', duration: 0.18, ease: 'power2.out' },
        0,
      );
    }

    // 3. Drive MRANTI Express smoothly from previous station to new station (frame-locked with teal rail!)
    tl.fromTo(
      anchor,
      { left: `${fromPct}%` },
      {
        left: `${toPct}%`,
        duration: glideDuration,
        ease: 'power2.inOut',
      },
      0,
    );

    if (railFill) {
      tl.fromTo(
        railFill,
        { width: `${fromPct}%` },
        {
          width: `${toPct}%`,
          duration: glideDuration,
          ease: 'power2.inOut',
        },
        0,
      );
    }

    // 4. Taper speed streaks & pitch into smooth station braking
    const brakeStart = Math.max(0.2, glideDuration - 0.22);
    if (trailsRef.current) {
      tl.to(
        trailsRef.current,
        { opacity: 0, scaleX: 0.6, x: -3, duration: 0.22, ease: 'power2.in' },
        brakeStart,
      );
    }

    tl.to(
      body,
      {
        rotate: direction * 2.2,
        scaleY: 1.02,
        y: -1.5,
        duration: 0.16,
        ease: 'power2.out',
      },
      glideDuration - 0.12,
    );

    // 5. Dock cushion settle + station arrival ripple ring
    tl.to(
      body,
      {
        rotate: 0,
        scaleY: 1,
        y: 0,
        duration: 0.22,
        ease: 'power2.inOut',
      },
      glideDuration + 0.04,
    );

    if (headlightRef.current) {
      tl.to(
        headlightRef.current,
        {
          opacity: currentIndex === safeMax ? 0.78 : 0.48,
          scaleX: 1,
          duration: 0.28,
          ease: 'power2.out',
        },
        glideDuration - 0.08,
      );
    }

    if (arrivalRippleRef.current) {
      tl.fromTo(
        arrivalRippleRef.current,
        { opacity: 0.85, scale: 0.55 },
        { opacity: 0, scale: 2.1, duration: 0.45, ease: 'power2.out' },
        glideDuration - 0.05,
      );
    }

    // 6. After reversing, smoothly turn nose forward ready for next departure
    if (direction === -1) {
      tl.to(body, { scaleX: 1, duration: 0.22, ease: 'power2.inOut' }, glideDuration + 0.18);
    }

    return () => {
      tl.kill();
    };
  }, [currentIndex, railFillRef, safeMax]);

  return (
    <div
      aria-hidden="true"
      data-testid="metro-express-train"
      data-station={currentIndex + 1}
      className="pointer-events-none relative mx-auto mb-0 sm:mb-0.5 h-[14px] sm:h-[18px] w-full"
    >
      <div style={{ left: railInset, right: railInset }} className="absolute inset-y-0">
        <div
          ref={anchorRef}
          className="absolute bottom-0 left-0 -translate-x-1/2 will-change-[left]"
        >
          {/* Arrival ripple ring centered over destination station node */}
          <span
            ref={arrivalRippleRef}
            style={{ opacity: 0 }}
            className="pointer-events-none absolute left-1/2 top-[15px] sm:top-[22px] h-5 w-5 sm:h-7 sm:w-7 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#38D5E5]"
          />

          <div ref={bodyRef} className="animate-train-idle flex items-end justify-center">
            <svg
              viewBox="0 0 64 20"
              className="block h-[14px] w-[44px] sm:h-[19px] sm:w-[60px] overflow-visible"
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
                <linearGradient id="mrantiTrainTrail" x1="100%" y1="50%" x2="0%" y2="50%">
                  <stop offset="0%" stopColor="#38D5E5" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#B5B8F5" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Speed streaks behind tail (visible during express transit) */}
              <g ref={trailsRef} opacity={0}>
                <line
                  x1="12"
                  y1="7.5"
                  x2="-2"
                  y2="7.5"
                  stroke="url(#mrantiTrainTrail)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <line
                  x1="12"
                  y1="11"
                  x2="-6"
                  y2="11"
                  stroke="url(#mrantiTrainTrail)"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <line
                  x1="13"
                  y1="14"
                  x2="1"
                  y2="14"
                  stroke="url(#mrantiTrainTrail)"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </g>

              {/* Soft aqua headlight beam ahead of bullet nose */}
              <path
                ref={headlightRef}
                d="M52 10.5 L64 6.5 L64 15 Z"
                fill="url(#mrantiTrainHeadlight)"
                opacity="0.48"
              />

              {/* Subtle maglev under-shadow */}
              <ellipse cx="33" cy="17.5" rx="18" ry="1.8" fill="rgba(9,35,84,0.18)" />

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
