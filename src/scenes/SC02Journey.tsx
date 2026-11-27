import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  Briefcase,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  GraduationCap,
  ShieldCheck,
} from 'lucide-react';
import { getCopy } from '../content/i18n';
import { useExperience } from '../state/ExperienceContext';
import { playSfx } from '../audio/audioEngine';
import { NavigationBar } from '../components/NavigationBar';
import { KineticHeading } from '../components/KineticHeading';

gsap.registerPlugin(useGSAP);

const STAGE_ICONS = [GraduationCap, Briefcase, ClipboardCheck, ShieldCheck] as const;

export function SC02Journey() {
  const { state, dispatch } = useExperience();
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
      });
    },
    { scope: containerRef },
  );

  const selectedStage = copy.stages.find((s) => s.id === selectedStageId) ?? copy.stages[0];

  return (
    <section ref={containerRef} aria-labelledby="sc02-heading" className="space-y-8">
      <div className="space-y-3 text-center">
        <KineticHeading
          id="sc02-heading"
          leadText={copy.leadText}
          accentText={copy.accentText}
          className="text-3xl sm:text-5xl"
        />
        <p className="mx-auto max-w-[54ch] text-base text-[#A8BDD9] sm:text-lg">{copy.subtitle}</p>
      </div>

      <div className="relative">
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-11 left-[10%] right-[10%] h-1 overflow-hidden rounded-full bg-white/10"
        >
          <div className="animate-pulse-sweep h-full w-1/3 rounded-full bg-gradient-to-r from-transparent via-[#22D3EE] to-transparent" />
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
                  playSfx('select', state.audio.sfxEnabled);
                  setSelectedStageId(stage.id);
                }}
                className={`group journey-node relative z-10 flex min-h-[164px] flex-col items-start justify-between rounded-2xl border p-5 text-left transition hover:-translate-y-0.5 active:scale-[0.99] ${
                  isSelected
                    ? 'border-[#22D3EE] bg-[#102657] surface-depth'
                    : 'border-white/15 bg-[#0B1D45]/95 hover:border-[#22D3EE]/60 hover:bg-[#0E2250]'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition ${
                      isSelected
                        ? 'border-[#22D3EE] bg-[#06112E] text-[#22D3EE]'
                        : 'border-white/15 bg-[#06112E]/80 text-[#22D3EE]'
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="tabular-nums-ui text-xs font-semibold text-[#A8BDD9]">
                    0{idx + 1}
                  </span>
                </div>
                <div className="mt-4 space-y-1">
                  <h2 className="text-lg font-bold text-[#F8FAFC]">{stage.title}</h2>
                  <p className="text-sm leading-snug text-[#A8BDD9]">{stage.summary}</p>
                </div>
                <div
                  aria-hidden="true"
                  className={`mt-3 inline-flex items-center gap-1 text-xs font-semibold transition ${
                    isSelected
                      ? 'text-[#22D3EE]'
                      : 'text-[#67E8F9]/85 group-hover:text-[#22D3EE]'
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
        className="rounded-2xl border border-[#22D3EE]/40 bg-[#0B1D45]/90 px-5 py-4 text-sm leading-relaxed text-[#F8FAFC]"
      >
        {selectedStage && (
          <p>
            <strong className="text-[#22D3EE]">{selectedStage.title}:</strong>{' '}
            {selectedStage.detail}
          </p>
        )}
      </div>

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
