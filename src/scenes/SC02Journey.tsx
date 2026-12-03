import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  Briefcase,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  GraduationCap,
  ShieldCheck,
} from 'lucide-react';
import { getCopy } from '../content/i18n';
import { useExperience } from '../state/ExperienceContext';
import { playSfx } from '../audio/audioEngine';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { NavigationBar } from '../components/NavigationBar';
import { KineticHeading } from '../components/KineticHeading';
import { LocalizedText } from '../components/LocalizedText';

gsap.registerPlugin(useGSAP);

const STAGE_ICONS = [GraduationCap, Briefcase, ClipboardCheck, ShieldCheck] as const;

export function SC02Journey() {
  const { state, dispatch } = useExperience();
  const isTabletOrDesktop = useMediaQuery('(min-width: 640px)');
  const containerRef = useRef<HTMLElement>(null);
  const [selectedStageId, setSelectedStageId] = useState<string>('train');
  const fullCopy = getCopy(state.locale);
  const copy = fullCopy.sc02;

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;
      gsap.from('.journey-node', {
        y: 14,
        opacity: 0.78,
        duration: 0.5,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    },
    { scope: containerRef },
  );

  const selectedStage = copy.stages.find((s) => s.id === selectedStageId) ?? copy.stages[0];

  return (
    <section ref={containerRef} aria-labelledby="sc02-heading" className="space-y-5 sm:space-y-8">
      <div className="space-y-3 sm:space-y-4 text-center">
        <KineticHeading
          id="sc02-heading"
          leadText={copy.leadText}
          accentText={copy.accentText}
          className="text-[1.875rem] leading-tight sm:text-4xl lg:text-5xl"
        />
        <div className="mx-auto max-w-[60ch] space-y-3.5 text-center text-base leading-relaxed text-[#52667E] sm:text-lg">
          {copy.introParagraphs.map((para) => (
            <p key={para.emphasis} className="text-balance">
              {para.before}
              <strong className="whitespace-nowrap font-semibold text-[#092354]">
                {para.emphasis}
              </strong>
              {para.after}
            </p>
          ))}
        </div>
      </div>

      {isTabletOrDesktop ? (
        <>
          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-11 left-[10%] right-[10%] h-1 overflow-hidden rounded-full bg-[#D3E3ED]"
            >
              <div className="animate-pulse-sweep h-full w-1/3 rounded-full bg-gradient-to-r from-transparent via-[#38D5E5] to-transparent" />
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {copy.stages.map((stage, idx) => {
                const Icon = STAGE_ICONS[idx]!;
                const isSelected = selectedStageId === stage.id;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      if (isSelected) return;
                      playSfx('select', state.audio.sfxEnabled);
                      setSelectedStageId(stage.id);
                    }}
                    className={`group journey-node relative z-10 flex min-h-[164px] flex-col items-start justify-between rounded-2xl border p-5 text-left transition hover:-translate-y-0.5 active:scale-[0.99] ${
                      isSelected
                        ? 'border-[#007D87] bg-[#F2FBFD] ring-1 ring-[#007D87]/20 surface-depth'
                        : 'border-[#D3E3ED] bg-white hover:border-[#007D87]/55 hover:bg-[#F8FCFF] shadow-[0_6px_18px_-10px_rgba(9,35,84,0.12)]'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition ${
                          isSelected
                            ? 'border-[#007D87] bg-[#007D87] text-white'
                            : 'border-[#B9DCEB] bg-[#E8F4FA] text-[#007D87]'
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="tabular-nums-ui text-xs font-semibold text-[#52667E]">
                        0{idx + 1}
                      </span>
                    </div>
                    <div className="mt-4 space-y-1">
                      <span className="block text-lg font-bold text-[#092354]">{stage.title}</span>
                      <span className="block text-sm leading-snug text-[#52667E]">{stage.summary}</span>
                    </div>
                    <div
                      aria-hidden="true"
                      className={`mt-3 inline-flex items-center gap-1 text-xs font-semibold transition ${
                        isSelected
                          ? 'text-[#006B74]'
                          : 'text-[#006B74] group-hover:text-[#00555D]'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>{copy.activeCue}</span>
                        </>
                      ) : (
                        <>
                          <span>{copy.tapCue}</span>
                          <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                        </>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            aria-live="polite"
            className="surface-depth rounded-2xl border border-[#007D87]/30 bg-white px-5 py-4 text-sm leading-relaxed text-[#092354]"
          >
            {selectedStage && (
              <p>
                <strong className="text-[#00737D]">{selectedStage.title}:</strong>{' '}
                <LocalizedText text={selectedStage.detail} locale={state.locale} />
              </p>
            )}
          </div>
        </>
      ) : (
        /* Mobile (<640px): Inline expandable stage cards — zero scrolling past other cards */
        <div className="space-y-2.5">
          {copy.stages.map((stage, idx) => {
            const Icon = STAGE_ICONS[idx]!;
            const isSelected = selectedStageId === stage.id;
            const panelId = `sc02-stage-${stage.id}`;
            return (
              <div
                key={stage.id}
                className={`journey-node rounded-2xl border transition ${
                  isSelected
                    ? 'border-[#007D87] bg-[#F2FBFD] surface-depth'
                    : 'border-[#D3E3ED] bg-white hover:border-[#007D87]/55 shadow-[0_6px_16px_-10px_rgba(9,35,84,0.1)]'
                }`}
              >
                <h2 className="m-0">
                  <button
                    type="button"
                    aria-expanded={isSelected}
                    aria-controls={panelId}
                    onClick={() => {
                      if (isSelected) return;
                      playSfx('select', state.audio.sfxEnabled);
                      setSelectedStageId(stage.id);
                    }}
                    className="flex w-full min-h-[64px] items-center gap-3.5 p-4 text-left"
                  >
                    <span
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition ${
                        isSelected
                          ? 'border-[#007D87] bg-[#007D87] text-white'
                          : 'border-[#B9DCEB] bg-[#E8F4FA] text-[#007D87]'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1 space-y-0.5">
                      <span className="flex items-center gap-2">
                        <span className="tabular-nums-ui text-xs font-semibold text-[#00737D]">
                          0{idx + 1}
                        </span>
                        <span className="text-base font-bold text-[#092354]">{stage.title}</span>
                      </span>
                      <span className="block text-xs font-normal leading-snug text-[#52667E]">
                        {stage.summary}
                      </span>
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-[#52667E] transition-transform duration-200 ${
                        isSelected ? 'rotate-180 text-[#007D87]' : ''
                      }`}
                    />
                  </button>
                </h2>

                {isSelected && (
                  <div
                    id={panelId}
                    className="border-t border-[#007D87]/20 bg-white/85 px-4 pb-4 pt-3 text-sm leading-relaxed text-[#092354] rounded-b-2xl"
                  >
                    <strong className="text-[#00737D]">{stage.title}:</strong>{' '}
                    <LocalizedText text={stage.detail} locale={state.locale} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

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
