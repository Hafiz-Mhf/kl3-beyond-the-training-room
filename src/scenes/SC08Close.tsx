import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowRight, BarChart3, BookOpen, Briefcase, CheckCircle2 } from 'lucide-react';
import { getCopy } from '../content/i18n';
import { useExperience } from '../state/ExperienceContext';
import { playSfx } from '../audio/audioEngine';
import { NavigationBar } from '../components/NavigationBar';
import { KineticHeading } from '../components/KineticHeading';
import { ParticleBurst } from '../components/ParticleBurst';

gsap.registerPlugin(useGSAP);

export function SC08Close() {
  const { state, dispatch } = useExperience();
  const containerRef = useRef<HTMLElement>(null);
  const copy = getCopy(state.locale).sc08;

  useEffect(() => {
    playSfx('fanfare', state.audio.sfxEnabled);
  }, [state.audio.sfxEnabled]);

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;
      gsap.from('.close-pillar', {
        y: 10,
        opacity: 0.8,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power3.out',
      });
    },
    { scope: containerRef },
  );

  return (
    <section
      ref={containerRef}
      aria-labelledby="sc08-heading"
      className="relative space-y-7 text-center"
    >
      <ParticleBurst trigger={1} count={36} />

      <svg
        viewBox="0 0 680 120"
        aria-hidden="true"
        className="pointer-events-none mx-auto -mb-10 w-full max-w-2xl h-auto opacity-80"
      >
        <defs>
          <linearGradient id="horizonArc" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0" />
            <stop offset="50%" stopColor="#22D3EE" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="horizonBloom" cx="50%" cy="100%" r="55%">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#06112E" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect x="0" y="0" width="680" height="120" fill="url(#horizonBloom)" />
        <path
          d="M20 110 Q340 6 660 110"
          fill="none"
          stroke="url(#horizonArc)"
          strokeWidth="3"
        />
      </svg>

      <div className="space-y-3">
        <KineticHeading
          id="sc08-heading"
          leadText={copy.leadText}
          accentText={copy.accentText}
          className="text-4xl sm:text-6xl"
        />
        <p className="mx-auto max-w-[52ch] text-base leading-relaxed text-[#A8BDD9] sm:text-lg">
          {copy.subtitle}
        </p>
      </div>

      <div className="mx-auto flex max-w-2xl flex-wrap items-center justify-center gap-3">
        <div className="close-pillar inline-flex items-center gap-2 rounded-2xl border border-[#22D3EE]/35 bg-[#0B1D45] px-4 py-3 text-sm font-semibold text-[#F8FAFC]">
          <BookOpen className="h-5 w-5 text-[#22D3EE]" aria-hidden="true" />
          {copy.pillars[0]}
        </div>
        <ArrowRight className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
        <div className="close-pillar inline-flex items-center gap-2 rounded-2xl border border-[#22D3EE]/35 bg-[#0B1D45] px-4 py-3 text-sm font-semibold text-[#F8FAFC]">
          <Briefcase className="h-5 w-5 text-[#22D3EE]" aria-hidden="true" />
          {copy.pillars[1]}
        </div>
        <ArrowRight className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
        <div className="close-pillar inline-flex items-center gap-2 rounded-2xl border border-[#22D3EE]/35 bg-[#0B1D45] px-4 py-3 text-sm font-semibold text-[#F8FAFC]">
          <BarChart3 className="h-5 w-5 text-[#22D3EE]" aria-hidden="true" />
          {copy.pillars[2]}
        </div>
      </div>

      <ul className="mx-auto grid max-w-2xl gap-2.5 text-left sm:grid-cols-2">
        {copy.takeaways.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2 rounded-xl border border-white/12 bg-[#0B1D45]/75 px-3.5 py-3 text-xs sm:text-sm text-[#F8FAFC]"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#22D3EE] mt-0.5" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="surface-depth mx-auto max-w-2xl rounded-2xl border border-[#22D3EE]/40 bg-[#0B1D45]/95 p-5 text-left space-y-2">
        <p className="text-sm font-semibold text-[#22D3EE]">{copy.nextStepHeading}</p>
        <p className="text-sm leading-relaxed text-[#F8FAFC]">{copy.nextStepBody}</p>
        <p className="border-t border-white/10 pt-2 text-xs text-[#A8BDD9]">{copy.disclaimer}</p>
      </div>

      <div className="mx-auto w-full max-w-2xl">
        <NavigationBar
          showBack
          onBack={() => {
            playSfx('click', state.audio.sfxEnabled);
            dispatch({ type: 'BACK' });
          }}
          primaryLabel={copy.replayCta}
          isReplay
          onPrimary={() => {
            playSfx('click', state.audio.sfxEnabled);
            dispatch({ type: 'REPLAY' });
          }}
        />
      </div>
    </section>
  );
}
