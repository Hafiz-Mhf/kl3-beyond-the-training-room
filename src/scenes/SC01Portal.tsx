import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowRight } from 'lucide-react';
import { useExperience } from '../state/ExperienceContext';
import { playSfx } from '../audio/audioEngine';
import { getCopy } from '../content/i18n';
import { KineticHeading } from '../components/KineticHeading';

gsap.registerPlugin(useGSAP);

export function SC01Portal() {
  const { state, dispatch } = useExperience();
  const containerRef = useRef<HTMLElement>(null);
  const gateStageRef = useRef<HTMLDivElement>(null);
  const leftDoorRef = useRef<SVGGElement>(null);
  const rightDoorRef = useRef<SVGGElement>(null);
  const seamRef = useRef<SVGGElement>(null);
  const innerBloomRef = useRef<SVGCircleElement>(null);

  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [opening, setOpening] = useState(false);
  const copy = getCopy(state.locale).sc01;

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;

      gsap.from('.gate-arch-ring', {
        scale: 0.95,
        opacity: 0.72,
        transformOrigin: '50% 72%',
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
      });

      gsap.to('.gate-pulse-ring', {
        scale: 1.03,
        opacity: 0.45,
        transformOrigin: '50% 72%',
        duration: 2.3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.gate-lock-core', {
        opacity: 0.55,
        duration: 1.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    },
    { scope: containerRef },
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (opening || e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: Number((-ny * 6).toFixed(2)), ry: Number((nx * 8).toFixed(2)) });
  };

  const handleBegin = () => {
    if (opening || state.isTransitioning) return;
    playSfx('warp', state.audio.sfxEnabled);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !leftDoorRef.current || !rightDoorRef.current || !gateStageRef.current) {
      dispatch({ type: 'NEXT' });
      return;
    }

    setOpening(true);
    setTilt({ rx: 0, ry: 0 });
    dispatch({ type: 'SET_TRANSITIONING', payload: true });

    const tl = gsap.timeline({
      onComplete: () => {
        dispatch({ type: 'SET_TRANSITIONING', payload: false });
        dispatch({ type: 'NEXT' });
      },
    });

    // 1. Disengage central energy seam
    if (seamRef.current) {
      tl.to(seamRef.current, {
        opacity: 0,
        scale: 1.25,
        transformOrigin: '280px 156px',
        duration: 0.16,
        ease: 'power2.out',
      });
    }

    // 2. Slide twin architectural gate doors open smoothly
    tl.to(
      leftDoorRef.current,
      {
        x: -145,
        duration: 0.44,
        ease: 'power3.inOut',
      },
      0.06,
    );
    tl.to(
      rightDoorRef.current,
      {
        x: 145,
        duration: 0.44,
        ease: 'power3.inOut',
      },
      0.06,
    );

    // 3. Light bloom intensifies from revealed workplace interior
    if (innerBloomRef.current) {
      tl.to(
        innerBloomRef.current,
        {
          scale: 1.28,
          opacity: 1,
          transformOrigin: '280px 150px',
          duration: 0.36,
          ease: 'power2.out',
        },
        0.14,
      );
    }

    // 4. Glide forward through the open gate into SC02
    tl.to(
      gateStageRef.current,
      {
        scale: 1.12,
        opacity: 0.2,
        duration: 0.26,
        ease: 'power2.in',
      },
      0.38,
    );
  };

  return (
    <section
      ref={containerRef}
      aria-labelledby="sc01-heading"
      className="mx-auto flex w-full max-w-3xl flex-col items-center text-center space-y-5 sm:space-y-6"
    >
      {/* Centered Kinetic Title + Concise Lead */}
      <div className="space-y-2 sm:space-y-2.5">
        <KineticHeading
          id="sc01-heading"
          leadText={copy.leadText}
          accentText={copy.accentText}
          className="text-[2rem] leading-[1.06] sm:text-5xl lg:text-[3.75rem]"
        />
        <p className="mx-auto max-w-[52ch] text-sm leading-relaxed text-[#52667E] sm:text-base lg:text-lg">
          {copy.subtitle}
        </p>
      </div>

      {/* Centered Futuristic Opening Gate (also clickable to open) */}
      <div
        className="w-full max-w-[560px] [perspective:1100px]"
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
      >
        <div
          ref={gateStageRef}
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className="w-full"
        >
          <button
            type="button"
            onClick={handleBegin}
            disabled={opening}
            aria-label={copy.gateOpenAria}
            className="surface-depth group block w-full overflow-hidden rounded-2xl border border-[#B9DCEB] bg-[#E8F4FA] transition hover:border-[#007D87]/65 active:scale-[0.995] disabled:opacity-90"
          >
            <svg
              viewBox="0 0 560 310"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
              className="block w-full h-[clamp(184px,34dvh,276px)] sm:h-auto"
            >
            <defs>
              <linearGradient id="gateSky" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#DDF1FA" />
                <stop offset="55%" stopColor="#F2FAFE" />
                <stop offset="100%" stopColor="#E6F4FA" />
              </linearGradient>
              <radialGradient id="gateAura" cx="50%" cy="50%" r="55%">
                <stop offset="0%" stopColor="#38D5E5" stopOpacity="0.46" />
                <stop offset="48%" stopColor="#B5B8F5" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#F8FCFF" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="gateInteriorBloom" cx="50%" cy="52%" r="58%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
                <stop offset="52%" stopColor="#38D5E5" stopOpacity="0.42" />
                <stop offset="100%" stopColor="#007D87" stopOpacity="0.1" />
              </radialGradient>
              <linearGradient id="gateRunway" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#E8F4FA" stopOpacity="0.15" />
                <stop offset="55%" stopColor="#38D5E5" stopOpacity="0.26" />
                <stop offset="100%" stopColor="#007D87" stopOpacity="0.44" />
              </linearGradient>
              <linearGradient id="doorPanelLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#D1EFF7" />
                <stop offset="100%" stopColor="#F5FCFF" />
              </linearGradient>
              <linearGradient id="doorPanelRight" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#D1EFF7" />
                <stop offset="100%" stopColor="#F5FCFF" />
              </linearGradient>
              <linearGradient id="interiorSkyline" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#092354" stopOpacity="0.88" />
                <stop offset="100%" stopColor="#007D87" stopOpacity="0.58" />
              </linearGradient>
              <linearGradient id="gateLightRay" x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor="#38D5E5" stopOpacity="0.28" />
                <stop offset="65%" stopColor="#B5B8F5" stopOpacity="0.14" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>

              {/* Clip path matching the inner arch doorway so sliding doors tuck neatly inside frame */}
              <clipPath id="gateDoorwayClip">
                <path d="M180 244 V142 A100 100 0 0 1 380 142 V244 Z" />
              </clipPath>
            </defs>

            {/* Stage backdrop fill */}
            <rect x="0" y="0" width="560" height="310" fill="url(#gateSky)" />

            {/* Subtle flowing Option B ribbons in stage sky */}
            <path
              d="M0 78 C 120 34, 240 120, 380 56 C 455 24, 515 36, 560 48 L560 0 L0 0 Z"
              fill="#B5B8F5"
              opacity="0.16"
            />
            <path
              d="M0 244 Q 140 218 280 244 T 560 244 L560 310 L0 310 Z"
              fill="#DDF0F9"
              opacity="0.55"
            />

            {/* Ambient horizon lines */}
            <line x1="18" y1="244" x2="542" y2="244" stroke="rgba(9,35,84,0.14)" strokeWidth="1" />
            <line x1="18" y1="268" x2="542" y2="268" stroke="rgba(9,35,84,0.09)" strokeWidth="1" />
            <line x1="18" y1="292" x2="542" y2="292" stroke="rgba(9,35,84,0.06)" strokeWidth="1" />

            {/* Outer luminous halo + subtle architectural light rays */}
            <circle cx="280" cy="148" r="148" fill="url(#gateAura)" opacity="0.88" />
            <polygon points="280,12 130,244 214,244" fill="url(#gateLightRay)" opacity="0.72" />
            <polygon points="280,12 346,244 430,244" fill="url(#gateLightRay)" opacity="0.72" />
            <polygon points="280,22 214,244 346,244" fill="url(#gateLightRay)" opacity="0.5" />

            {/* Concentric outer portal arches */}
            <path
              className="gate-pulse-ring"
              d="M142 244 V138 A138 138 0 0 1 418 138 V244"
              fill="none"
              stroke="#38D5E5"
              strokeOpacity="0.45"
              strokeWidth="2.2"
            />
            <path
              className="gate-arch-ring"
              d="M162 244 V140 A118 118 0 0 1 398 140 V244"
              fill="none"
              stroke="#007D87"
              strokeOpacity="0.35"
              strokeWidth="3"
            />

            {/* Clipped Gate Interior + Sliding Twin Doors */}
            <g clipPath="url(#gateDoorwayClip)">
              {/* Revealed interior sunlit workplace vista */}
              <rect x="180" y="38" width="200" height="206" fill="#E0F7FA" />
              <circle
                ref={innerBloomRef}
                cx="280"
                cy="150"
                r="114"
                fill="url(#gateInteriorBloom)"
                opacity="0.92"
              />
              <line
                x1="238"
                y1="238"
                x2="238"
                y2="82"
                stroke="#007D87"
                strokeOpacity="0.32"
                strokeDasharray="10 20"
                strokeWidth="1.5"
                className="animate-stream-up"
              />
              <line
                x1="280"
                y1="238"
                x2="280"
                y2="68"
                stroke="#007D87"
                strokeOpacity="0.45"
                strokeDasharray="14 24"
                strokeWidth="2"
                className="animate-stream-up"
              />
              <line
                x1="322"
                y1="238"
                x2="322"
                y2="86"
                stroke="#007D87"
                strokeOpacity="0.32"
                strokeDasharray="10 20"
                strokeWidth="1.5"
                className="animate-stream-up"
              />
              <rect x="218" y="156" width="20" height="88" rx="2" fill="url(#interiorSkyline)" opacity="0.7" />
              <rect x="244" y="122" width="28" height="122" rx="2" fill="url(#interiorSkyline)" />
              <rect x="278" y="138" width="24" height="106" rx="2" fill="url(#interiorSkyline)" opacity="0.88" />
              <rect x="308" y="166" width="20" height="78" rx="2" fill="url(#interiorSkyline)" opacity="0.65" />

              {/* Left Sliding Gate Door */}
              <g ref={leftDoorRef}>
                <rect
                  x="178"
                  y="38"
                  width="102"
                  height="206"
                  fill="url(#doorPanelLeft)"
                  stroke="rgba(0,125,135,0.42)"
                  strokeWidth="1.5"
                />
                <path
                  d="M196 100 L264 134 V224 L196 224 Z"
                  fill="rgba(56,213,229,0.18)"
                  stroke="rgba(0,125,135,0.28)"
                  strokeWidth="1.2"
                />
                <line
                  x1="268"
                  y1="56"
                  x2="268"
                  y2="236"
                  stroke="#007D87"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                />
              </g>

              {/* Right Sliding Gate Door */}
              <g ref={rightDoorRef}>
                <rect
                  x="280"
                  y="38"
                  width="102"
                  height="206"
                  fill="url(#doorPanelRight)"
                  stroke="rgba(0,125,135,0.42)"
                  strokeWidth="1.5"
                />
                <path
                  d="M364 100 L296 134 V224 L364 224 Z"
                  fill="rgba(56,213,229,0.18)"
                  stroke="rgba(0,125,135,0.28)"
                  strokeWidth="1.2"
                />
                <line
                  x1="292"
                  y1="56"
                  x2="292"
                  y2="236"
                  stroke="#007D87"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                />
              </g>

              {/* Central glowing energy seam + lock seal */}
              <g ref={seamRef}>
                <line
                  x1="280"
                  y1="44"
                  x2="280"
                  y2="244"
                  stroke="#007D87"
                  strokeWidth="3"
                  strokeOpacity="0.82"
                />
                <circle
                  cx="280"
                  cy="156"
                  r="18"
                  fill="#FFFFFF"
                  stroke="#007D87"
                  strokeWidth="2.5"
                />
                <circle
                  className="gate-lock-core"
                  cx="280"
                  cy="156"
                  r="8"
                  fill="#38D5E5"
                />
              </g>
            </g>

            {/* Primary Arch Rim over doorway */}
            <path
              className="gate-arch-ring"
              d="M180 244 V142 A100 100 0 0 1 380 142 V244"
              fill="none"
              stroke="#007D87"
              strokeWidth="5"
              strokeLinecap="round"
            />

            {/* Perspective runway leading up to threshold */}
            <polygon points="180,244 380,244 456,309 104,309" fill="url(#gateRunway)" />
            <line
              x1="280"
              y1="244"
              x2="280"
              y2="309"
              stroke="#007D87"
              strokeOpacity="0.65"
              strokeDasharray="6 6"
              strokeWidth="2"
              className="animate-stream-up"
            />
            </svg>
          </button>
        </div>
      </div>

      {/* Threshold CTA directly beneath the Gate */}
      <div className="pt-1">
        <button
          type="button"
          onClick={handleBegin}
          disabled={opening}
          className="group btn-primary-depth inline-flex min-h-[50px] items-center gap-2.5 rounded-xl bg-[#007D87] px-7 py-3 text-base font-semibold text-white transition hover:bg-[#00646C] active:scale-[0.98] disabled:opacity-85"
        >
          <span>{copy.cta}</span>
          <ArrowRight
            className="h-5 w-5 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </button>
      </div>
    </section>
  );
}
