import { useState } from 'react';
import {
  CheckCircle2,
  ChevronRight,
  Lightbulb,
  MousePointerClick,
  Share2,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';
import { getCopy } from '../content/i18n';
import { useExperience } from '../state/ExperienceContext';
import { playSfx } from '../audio/audioEngine';
import { NavigationBar } from '../components/NavigationBar';
import { KineticHeading } from '../components/KineticHeading';
import { ParticleBurst } from '../components/ParticleBurst';
import type { ApplicationAreaId } from '../state/experienceTypes';

const AREA_ICONS = {
  'knowledge-sharing': Users,
  'work-improvement': TrendingUp,
  'problem-solving': Lightbulb,
  'collaboration-innovation': Share2,
} as const;

export function SC04Action() {
  const { state, dispatch } = useExperience();
  const [choicePicked, setChoicePicked] = useState<'passive' | 'transfer' | null>(null);
  const [burstKey, setBurstKey] = useState(0);
  const fullCopy = getCopy(state.locale);
  const copy = fullCopy.sc04;

  const selectedArea =
    copy.areas.find((a) => a.id === state.sc04SelectedArea) ?? copy.areas[0]!;

  const handleSelectArea = (id: ApplicationAreaId) => {
    playSfx('select', state.audio.sfxEnabled);
    dispatch({ type: 'SELECT_AREA', payload: id });
    setChoicePicked(null);
  };

  const handleMove = (kind: 'passive' | 'transfer') => {
    setChoicePicked(kind);
    if (kind === 'transfer') {
      playSfx('spark', state.audio.sfxEnabled);
      setBurstKey((k) => k + 1);
      dispatch({ type: 'SOLVE_CHALLENGE' });
    } else {
      playSfx('nudge', state.audio.sfxEnabled);
    }
  };

  return (
    <section aria-labelledby="sc04-heading" className="space-y-8">
      <ParticleBurst trigger={burstKey} count={22} />

      <div className="space-y-3 text-center">
        <KineticHeading
          id="sc04-heading"
          leadText={copy.leadText}
          accentText={copy.accentText}
          className="text-3xl sm:text-5xl"
        />
        <p className="mx-auto max-w-[56ch] text-base text-[#A8BDD9] sm:text-lg">{copy.subtitle}</p>
      </div>

      <div className="grid gap-5 lg:grid-cols-12 items-stretch">
        <div className="grid gap-3 sm:grid-cols-2 lg:col-span-6">
          {copy.areas.map((area) => {
            const Icon = AREA_ICONS[area.id];
            const selected = selectedArea.id === area.id;
            return (
              <button
                key={area.id}
                type="button"
                aria-pressed={selected}
                onClick={() => handleSelectArea(area.id)}
                className={`group flex min-h-[132px] flex-col justify-between rounded-2xl border p-5 text-left transition hover:-translate-y-0.5 active:scale-[0.99] ${
                  selected
                    ? 'border-[#22D3EE] bg-[#102657] surface-depth'
                    : 'border-white/15 bg-[#0B1D45]/90 hover:border-[#22D3EE]/60 hover:bg-[#0E2250]'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <Icon className="h-6 w-6 text-[#22D3EE]" aria-hidden="true" />
                  <span
                    aria-hidden="true"
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold transition ${
                      selected
                        ? 'bg-[#22D3EE]/15 text-[#67E8F9]'
                        : 'text-[#A8BDD9] group-hover:text-[#67E8F9]'
                    }`}
                  >
                    {selected ? (
                      copy.areaActiveCue
                    ) : (
                      <>
                        <span>{copy.areaTapCue}</span>
                        <ChevronRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                      </>
                    )}
                  </span>
                </div>
                <div className="mt-4 space-y-1">
                  <h2 className="text-base font-bold text-[#F8FAFC]">{area.title}</h2>
                  <p className="text-xs leading-snug text-[#A8BDD9]">{area.tagline}</p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-6 surface-depth rounded-2xl border border-[#22D3EE]/45 bg-[#0B1D45]/95 p-6 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-[#22D3EE]">{selectedArea.title}</h2>
            <p className="text-sm sm:text-base text-[#F8FAFC] leading-relaxed">
              {selectedArea.scenarioPrompt}
            </p>
          </div>

          <div className="space-y-2.5">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#67E8F9]">
              <MousePointerClick className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
              <span>{copy.chooseMoveLabel}</span>
            </p>

            <div className="grid gap-2.5">
              <button
                type="button"
                aria-pressed={choicePicked === 'passive'}
                onClick={() => handleMove('passive')}
                className={`group flex min-h-[56px] w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left text-sm font-medium transition hover:-translate-y-0.5 active:scale-[0.99] ${
                  choicePicked === 'passive'
                    ? 'border-[#FBBF24] bg-[#FBBF24]/12 text-[#FEF3C7]'
                    : 'border-[#22D3EE]/35 bg-[#071638] text-[#F8FAFC] shadow-[0_6px_16px_-6px_rgba(2,6,23,0.65)] hover:border-[#22D3EE] hover:bg-[#0C2150]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-bold transition ${
                    choicePicked === 'passive'
                      ? 'border-[#FBBF24] bg-[#FBBF24] text-[#06112E]'
                      : 'border-[#22D3EE]/40 bg-[#0B1D45] text-[#67E8F9] group-hover:border-[#22D3EE] group-hover:bg-[#22D3EE]/15'
                  }`}
                >
                  A
                </span>
                <span className="flex-1 leading-snug">{selectedArea.passiveChoice}</span>
                <ChevronRight
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[#67E8F9]/80 transition-transform group-hover:translate-x-0.5 group-hover:text-[#22D3EE]"
                />
              </button>

              <button
                type="button"
                aria-pressed={choicePicked === 'transfer'}
                onClick={() => handleMove('transfer')}
                className={`group flex min-h-[56px] w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left text-sm font-medium transition hover:-translate-y-0.5 active:scale-[0.99] ${
                  choicePicked === 'transfer'
                    ? 'border-[#22C55E] bg-[#22C55E]/15 text-[#ECFDF5]'
                    : 'border-[#22D3EE]/35 bg-[#071638] text-[#F8FAFC] shadow-[0_6px_16px_-6px_rgba(2,6,23,0.65)] hover:border-[#22D3EE] hover:bg-[#0C2150]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-bold transition ${
                    choicePicked === 'transfer'
                      ? 'border-[#22C55E] bg-[#22C55E] text-[#06112E]'
                      : 'border-[#22D3EE]/40 bg-[#0B1D45] text-[#67E8F9] group-hover:border-[#22D3EE] group-hover:bg-[#22D3EE]/15'
                  }`}
                >
                  B
                </span>
                <span className="flex-1 leading-snug">{selectedArea.transferChoice}</span>
                <ChevronRight
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[#67E8F9]/80 transition-transform group-hover:translate-x-0.5 group-hover:text-[#22D3EE]"
                />
              </button>
            </div>
          </div>

          <div
            aria-live="polite"
            className={`rounded-xl border px-4 py-3 text-sm leading-relaxed transition ${
              choicePicked === 'transfer'
                ? 'border-[#22C55E]/50 bg-[#22C55E]/10 text-[#ECFDF5]'
                : choicePicked === 'passive'
                  ? 'border-[#FBBF24]/50 bg-[#FBBF24]/10 text-[#FEF3C7]'
                  : 'border-white/10 bg-[#06112E]/60 text-[#A8BDD9]'
            }`}
          >
            {choicePicked === 'transfer' ? (
              <p className="flex items-start gap-2">
                <CheckCircle2
                  className="h-5 w-5 shrink-0 text-[#22C55E] mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  <strong>{copy.successLead}</strong> {selectedArea.example}
                </span>
              </p>
            ) : choicePicked === 'passive' ? (
              <p>{selectedArea.coachingTip}</p>
            ) : (
              <p className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 shrink-0 text-[#22D3EE]" aria-hidden="true" />
                <span>{copy.idleHint}</span>
              </p>
            )}
          </div>
        </div>
      </div>

      <NavigationBar
        showBack
        onBack={() => {
          playSfx('click', state.audio.sfxEnabled);
          dispatch({ type: 'BACK' });
        }}
        primaryLabel={fullCopy.shell.continue}
        primaryDisabled={!state.sc04ChallengeSolved}
        lockedHint={!state.sc04ChallengeSolved ? copy.lockedHint : undefined}
        onPrimary={() => {
          playSfx('click', state.audio.sfxEnabled);
          dispatch({ type: 'NEXT' });
        }}
      />
    </section>
  );
}
