import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Info,
  MailCheck,
} from 'lucide-react';
import { getCopy } from '../content/i18n';
import { useExperience } from '../state/ExperienceContext';
import { playSfx } from '../audio/audioEngine';
import { NavigationBar } from '../components/NavigationBar';
import { KineticHeading } from '../components/KineticHeading';
import { LocalizedText } from '../components/LocalizedText';
import { ParticleBurst } from '../components/ParticleBurst';

gsap.registerPlugin(useGSAP);

export function SC07Close() {
  const { state, dispatch } = useExperience();
  const containerRef = useRef<HTMLElement>(null);
  const fanfarePlayedRef = useRef(false);
  const copy = getCopy(state.locale).sc07;

  useEffect(() => {
    if (fanfarePlayedRef.current) return;
    fanfarePlayedRef.current = true;
    playSfx('fanfare', state.audio.sfxEnabled);
  }, [state.audio.sfxEnabled]);

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out', clearProps: 'transform,opacity' },
      });

      tl.from('.close-arrival', {
        y: 8,
        opacity: 0,
        duration: 0.4,
      })
        .from(
          '.close-pillar',
          {
            y: 8,
            opacity: 0,
            duration: 0.36,
            stagger: 0.055,
          },
          '-=0.26',
        )
        .from(
          '.close-takeaway',
          {
            y: 10,
            opacity: 0,
            duration: 0.4,
            stagger: 0.05,
          },
          '-=0.22',
        )
        .from(
          '.close-next-step',
          {
            y: 10,
            opacity: 0,
            duration: 0.4,
          },
          '-=0.24',
        );
    },
    { scope: containerRef },
  );

  return (
    <section
      ref={containerRef}
      aria-labelledby="sc07-heading"
      className="relative space-y-3.5 sm:space-y-5 text-center"
    >
      <ParticleBurst trigger={1} count={20} originY={0.14} ringRadius={210} archOnly />

      <div className="relative z-10 mx-auto max-w-3xl space-y-3.5 sm:space-y-5">
        {/* Horizon Arc Crest */}
        <svg
          viewBox="0 0 680 72"
          aria-hidden="true"
          className="close-arrival pointer-events-none mx-auto -mb-2 sm:-mb-4 h-9 sm:h-auto w-full max-w-xl opacity-85"
        >
          <defs>
            <linearGradient id="horizonArc" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#B5B8F5" stopOpacity="0" />
              <stop offset="28%" stopColor="#007D87" stopOpacity="0.85" />
              <stop offset="55%" stopColor="#38D5E5" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#B5B8F5" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="horizonBloom" cx="50%" cy="100%" r="55%">
              <stop offset="0%" stopColor="#38D5E5" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#F8FCFF" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect x="0" y="0" width="680" height="72" fill="url(#horizonBloom)" />
          <path
            d="M20 66 Q340 6 660 66"
            fill="none"
            stroke="url(#horizonArc)"
            strokeWidth="3"
          />
        </svg>

        {/* Closing Headline & Subtitle */}
        <div className="space-y-1.5 sm:space-y-2">
          <KineticHeading
            id="sc07-heading"
            leadText={copy.leadText}
            accentText={copy.accentText}
            className="text-[1.875rem] leading-tight sm:text-5xl lg:text-[3.15rem]"
          />
          <p className="close-arrival mx-auto max-w-[54ch] text-balance text-sm leading-relaxed text-[#52667E] sm:text-base">
            {copy.subtitle}
          </p>
        </div>

        {/* Single-Row Learn -> Apply -> Impact Progression Strip (Never Orphans Arrow or Clips Labels on 320px Mobile) */}
        <div className="mx-auto flex w-full max-w-lg flex-nowrap items-center justify-center gap-1 min-[375px]:gap-1.5 sm:gap-2.5">
          <div className="close-pillar inline-flex shrink-0 items-center justify-center gap-1 min-[375px]:gap-1.5 sm:gap-2 rounded-xl sm:rounded-2xl border border-[#D3E3ED] bg-white px-2 min-[375px]:px-3 sm:px-4 py-2 sm:py-2.5 text-[11px] min-[375px]:text-xs sm:text-sm font-semibold text-[#092354] shadow-[0_6px_16px_-10px_rgba(9,35,84,0.14)]">
            <BookOpen className="h-3 w-3 min-[375px]:h-3.5 min-[375px]:w-3.5 sm:h-4 sm:w-4 shrink-0 text-[#007D87]" aria-hidden="true" />
            <span className="whitespace-nowrap">{copy.pillars[0]}</span>
          </div>
          <ArrowRight className="close-pillar h-3 w-3 min-[375px]:h-3.5 min-[375px]:w-3.5 sm:h-4 sm:w-4 shrink-0 text-[#007D87]" aria-hidden="true" />
          <div className="close-pillar inline-flex shrink-0 items-center justify-center gap-1 min-[375px]:gap-1.5 sm:gap-2 rounded-xl sm:rounded-2xl border border-[#D3E3ED] bg-white px-2 min-[375px]:px-3 sm:px-4 py-2 sm:py-2.5 text-[11px] min-[375px]:text-xs sm:text-sm font-semibold text-[#092354] shadow-[0_6px_16px_-10px_rgba(9,35,84,0.14)]">
            <Briefcase className="h-3 w-3 min-[375px]:h-3.5 min-[375px]:w-3.5 sm:h-4 sm:w-4 shrink-0 text-[#007D87]" aria-hidden="true" />
            <span className="whitespace-nowrap">{copy.pillars[1]}</span>
          </div>
          <ArrowRight className="close-pillar h-3 w-3 min-[375px]:h-3.5 min-[375px]:w-3.5 sm:h-4 sm:w-4 shrink-0 text-[#007D87]" aria-hidden="true" />
          <div className="close-pillar inline-flex shrink-0 items-center justify-center gap-1 min-[375px]:gap-1.5 sm:gap-2 rounded-xl sm:rounded-2xl border border-[#D3E3ED] bg-white px-2 min-[375px]:px-3 sm:px-4 py-2 sm:py-2.5 text-[11px] min-[375px]:text-xs sm:text-sm font-semibold text-[#092354] shadow-[0_6px_16px_-10px_rgba(9,35,84,0.14)]">
            <BarChart3 className="h-3 w-3 min-[375px]:h-3.5 min-[375px]:w-3.5 sm:h-4 sm:w-4 shrink-0 text-[#007D87]" aria-hidden="true" />
            <span className="whitespace-nowrap">{copy.pillars[2]}</span>
          </div>
        </div>

        {/* Scannable 2x2 Key Takeaways with Stacked Bold Headings & Concise Descriptions */}
        <ul className="grid gap-2.5 sm:gap-3 text-left sm:grid-cols-2">
          {copy.takeaways.map((item) => (
            <li
              key={item.title}
              className="close-takeaway flex items-start gap-2.5 rounded-xl border border-[#D3E3ED] bg-white px-3.5 py-3 sm:px-4 sm:py-3.5 shadow-[0_6px_16px_-10px_rgba(9,35,84,0.1)]"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-[#007D87]"
                aria-hidden="true"
              />
              <div className="min-w-0 space-y-1">
                <p className="text-[13px] sm:text-sm font-bold leading-snug text-[#092354]">
                  {item.title}
                </p>
                <p className="text-[13px] sm:text-sm leading-relaxed text-[#3B506B]">
                  <LocalizedText text={item.detail} locale={state.locale} />
                </p>
              </div>
            </li>
          ))}
        </ul>

        {/* Official Assessment Next-Step Callout (Consistent with SC05 & SC06 Callout Language) */}
        <div className="close-next-step surface-depth rounded-2xl border border-[#B9DCEB] bg-[#E8F4FA]/95 p-3.5 sm:p-4 text-left space-y-2.5">
          <div className="flex items-start gap-3">
            <div className="rounded-xl border border-[#D3E3ED] bg-white p-2 text-[#007D87] shrink-0">
              <MailCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0 space-y-1">
              <p className="text-sm font-bold text-[#005B63]">{copy.nextStepHeading}</p>
              <p className="text-[13px] sm:text-sm leading-relaxed text-[#092354]">
                <LocalizedText text={copy.nextStepBody} locale={state.locale} />
              </p>
            </div>
          </div>

          <p className="flex items-start gap-1.5 border-t border-[#C1D7E6] pt-2 text-xs leading-snug text-[#52667E]">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#007D87]" aria-hidden="true" />
            <span>{copy.disclaimer}</span>
          </p>
        </div>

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
