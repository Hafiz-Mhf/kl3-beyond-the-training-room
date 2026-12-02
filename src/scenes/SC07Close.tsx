import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowRight, BarChart3, BookOpen, Briefcase, CheckCircle2 } from 'lucide-react';
import { getCopy } from '../content/i18n';
import { useExperience } from '../state/ExperienceContext';
import { MUSIC_TRACKS, playSfx } from '../audio/audioEngine';
import { NavigationBar } from '../components/NavigationBar';
import { KineticHeading } from '../components/KineticHeading';
import { LocalizedText } from '../components/LocalizedText';
import { ParticleBurst } from '../components/ParticleBurst';

gsap.registerPlugin(useGSAP);

export function SC07Close() {
  const { state, dispatch } = useExperience();
  const containerRef = useRef<HTMLElement>(null);
  const copy = getCopy(state.locale).sc07;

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
      aria-labelledby="sc07-heading"
      className="relative space-y-4 sm:space-y-5 text-center"
    >
      <ParticleBurst trigger={1} count={30} originY={0.26} ringRadius={210} />

      <svg
        viewBox="0 0 680 86"
        aria-hidden="true"
        className="pointer-events-none mx-auto -mb-3 sm:-mb-5 w-full max-w-xl h-auto opacity-85"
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
        <rect x="0" y="0" width="680" height="86" fill="url(#horizonBloom)" />
        <path
          d="M20 78 Q340 8 660 78"
          fill="none"
          stroke="url(#horizonArc)"
          strokeWidth="3"
        />
      </svg>

      <div className="space-y-2">
        <KineticHeading
          id="sc07-heading"
          leadText={copy.leadText}
          accentText={copy.accentText}
          className="text-[2rem] leading-tight sm:text-5xl lg:text-[3.25rem]"
        />
        <p className="mx-auto max-w-[52ch] text-sm leading-relaxed text-[#52667E] sm:text-base">
          {copy.subtitle}
        </p>
      </div>

      <div className="mx-auto flex max-w-2xl flex-wrap items-center justify-center gap-2.5">
        <div className="close-pillar inline-flex items-center gap-2 rounded-2xl border border-[#D3E3ED] bg-white px-4 py-2.5 text-sm font-semibold text-[#092354] shadow-[0_6px_16px_-10px_rgba(9,35,84,0.14)]">
          <BookOpen className="h-4 w-4 sm:h-5 sm:w-5 text-[#007D87]" aria-hidden="true" />
          {copy.pillars[0]}
        </div>
        <ArrowRight className="h-4 w-4 text-[#007D87]" aria-hidden="true" />
        <div className="close-pillar inline-flex items-center gap-2 rounded-2xl border border-[#D3E3ED] bg-white px-4 py-2.5 text-sm font-semibold text-[#092354] shadow-[0_6px_16px_-10px_rgba(9,35,84,0.14)]">
          <Briefcase className="h-4 w-4 sm:h-5 sm:w-5 text-[#007D87]" aria-hidden="true" />
          {copy.pillars[1]}
        </div>
        <ArrowRight className="h-4 w-4 text-[#007D87]" aria-hidden="true" />
        <div className="close-pillar inline-flex items-center gap-2 rounded-2xl border border-[#D3E3ED] bg-white px-4 py-2.5 text-sm font-semibold text-[#092354] shadow-[0_6px_16px_-10px_rgba(9,35,84,0.14)]">
          <BarChart3 className="h-4 w-4 sm:h-5 sm:w-5 text-[#007D87]" aria-hidden="true" />
          {copy.pillars[2]}
        </div>
      </div>

      <ul className="mx-auto grid max-w-2xl gap-2 text-left sm:grid-cols-2">
        {copy.takeaways.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2 rounded-xl border border-[#D3E3ED] bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#092354] shadow-[0_6px_16px_-10px_rgba(9,35,84,0.1)]"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#007D87] mt-0.5" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="surface-depth mx-auto max-w-2xl rounded-2xl border border-[#B9DCEB] bg-[#E8F4FA] p-4 text-left space-y-1.5">
        <p className="text-sm font-semibold text-[#00646C]">{copy.nextStepHeading}</p>
        <p className="text-sm leading-relaxed text-[#092354]">
          <LocalizedText text={copy.nextStepBody} locale={state.locale} />
        </p>
        <p className="border-t border-[#C1D7E6] pt-2 text-xs text-[#52667E]">{copy.disclaimer}</p>
        <p className="text-[11px] text-[#52667E]">
          {state.locale === 'ms' ? (
            <>
              Muzik (
              <em lang="en" className="italic">
                NoCopyrightSounds
              </em>
              ):{' '}
            </>
          ) : (
            'Music (NoCopyrightSounds): '
          )}
          {MUSIC_TRACKS.map((track, idx) => (
            <span key={track.id}>
              {idx > 0 ? ' · ' : ''}
              <a
                href={track.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`font-medium text-[#006B74] underline hover:text-[#00555D]${
                  state.locale === 'ms' ? ' italic' : ''
                }`}
              >
                {track.title}
              </a>
            </span>
          ))}
        </p>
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

