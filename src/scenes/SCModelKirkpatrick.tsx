import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { BookOpen, Briefcase, MessageSquare, Target, TrendingUp } from 'lucide-react';
import { getCopy } from '../content/i18n';
import { useExperience } from '../state/ExperienceContext';
import { playSfx } from '../audio/audioEngine';
import { NavigationBar } from '../components/NavigationBar';
import { KineticHeading } from '../components/KineticHeading';
import { LocalizedText } from '../components/LocalizedText';

gsap.registerPlugin(useGSAP);

const LEVEL_ICONS = [MessageSquare, BookOpen, Briefcase, TrendingUp] as const;

export function SCModelKirkpatrick() {
  const { state, dispatch } = useExperience();
  const containerRef = useRef<HTMLElement>(null);
  const fullCopy = getCopy(state.locale);
  const copy = fullCopy.model;

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out', clearProps: 'transform,opacity' },
      });

      tl.from('.model-level-card', {
        y: 12,
        opacity: 0.82,
        duration: 0.42,
        stagger: 0.06,
      }).from(
        '.model-focus-callout',
        {
          y: 10,
          opacity: 0.85,
          duration: 0.4,
        },
        '-=0.22',
      );
    },
    { scope: containerRef },
  );

  return (
    <section
      ref={containerRef}
      aria-labelledby="model-heading"
      className="mx-auto max-w-4xl space-y-5 sm:space-y-6"
    >
      {/* Page Heading & Framework Introduction */}
      <div className="space-y-2 sm:space-y-2.5 text-left sm:text-center">
        <KineticHeading
          id="model-heading"
          leadText={copy.leadText}
          accentText={copy.accentText}
          className="text-[1.875rem] leading-tight sm:text-4xl lg:text-[2.75rem]"
        />
        <p className="sm:mx-auto max-w-[62ch] text-balance text-sm leading-relaxed text-[#52667E] sm:text-base">
          {copy.subtitle}
        </p>
      </div>

      {/* Four Kirkpatrick Levels — 2x2 Desktop Grid, Responsive Stacking on Mobile */}
      <ol className="grid gap-3 sm:gap-3.5 sm:grid-cols-2">
        {copy.levels.map((level, idx) => {
          const Icon = LEVEL_ICONS[idx]!;
          const isFocus = level.isFocus;
          return (
            <li
              key={level.number}
              data-kirkpatrick-level={level.number}
              className={`model-level-card relative flex flex-col justify-between rounded-2xl border p-4 sm:p-5 transition ${
                isFocus
                  ? 'border-[#007D87] bg-[#F2FBFD] ring-1 ring-[#007D87]/25 surface-depth'
                  : 'border-[#D3E3ED] bg-white shadow-[0_6px_18px_-10px_rgba(9,35,84,0.12)]'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2.5">
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                        isFocus
                          ? 'border-[#007D87] bg-[#007D87] text-white shadow-[0_6px_14px_-6px_rgba(0,125,135,0.55)]'
                          : 'border-[#B9DCEB] bg-[#E8F4FA] text-[#007D87]'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <span
                        className={`tabular-nums-ui block text-[11px] font-bold uppercase tracking-wider ${
                          isFocus ? 'text-[#006B74]' : 'text-[#52667E]'
                        }`}
                      >
                        {level.levelLabel}
                      </span>
                      <h2 className="text-base sm:text-lg font-bold leading-snug text-[#092354]">
                        {level.title}
                      </h2>
                    </div>
                  </div>

                  {isFocus && (
                    <span className="inline-flex shrink-0 items-center rounded-full bg-[#007D87] px-2.5 py-1 text-[11px] font-bold tracking-wide text-white shadow-[0_4px_10px_-4px_rgba(0,125,135,0.55)]">
                      {copy.focusBadge}
                    </span>
                  )}
                </div>

                <div className="space-y-1.5">
                  <p
                    className={`text-sm font-semibold leading-snug ${
                      isFocus ? 'text-[#005B63]' : 'text-[#092354]'
                    }`}
                  >
                    {level.question}
                  </p>
                  <p className="text-[13.5px] sm:text-sm leading-relaxed text-[#3B506B]">
                    {level.description}
                  </p>
                </div>
              </div>

              <p
                className={`mt-3 border-t pt-2.5 text-xs leading-relaxed ${
                  isFocus
                    ? 'border-[#B9DCEB] text-[#3B506B]'
                    : 'border-[#E6EFF5] text-[#52667E]'
                }`}
              >
                <span className="font-semibold text-[#006B74]">{copy.examplePrefix}:</span>{' '}
                {level.example}
              </p>
            </li>
          );
        })}
      </ol>

      {/* Level 3 at MRANTI Explanation Callout */}
      <div className="model-focus-callout surface-depth flex items-start gap-3 sm:gap-3.5 rounded-2xl border border-[#B9DCEB] bg-[#E8F4FA]/95 p-4 sm:p-5 text-left">
        <div className="rounded-xl border border-[#D3E3ED] bg-white p-2 text-[#007D87] shrink-0">
          <Target className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="min-w-0 space-y-1.5">
          <h2 className="text-sm sm:text-[15px] font-bold text-[#005B63]">{copy.mrantiHeading}</h2>
          <p className="text-[13.5px] sm:text-sm leading-relaxed text-[#092354]">
            <LocalizedText text={copy.mrantiBody1} locale={state.locale} />
          </p>
          <p className="text-[13.5px] sm:text-sm leading-relaxed text-[#3B506B]">
            <LocalizedText text={copy.mrantiBody2} locale={state.locale} />
          </p>
        </div>
      </div>

      {/* Existing Back / Continue Controls */}
      <NavigationBar
        showBack
        onBack={() => {
          playSfx('click', state.audio.sfxEnabled);
          dispatch({ type: 'BACK' });
        }}
        primaryLabel={fullCopy.shell.continue}
        onPrimary={() => {
          playSfx('click', state.audio.sfxEnabled);
          dispatch({ type: 'NEXT' });
        }}
      />
    </section>
  );
}

