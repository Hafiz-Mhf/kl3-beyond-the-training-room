import { useState } from 'react';
import {
  BarChart3,
  BookOpen,
  Briefcase,
  CalendarClock,
  ChevronRight,
  RotateCw,
} from 'lucide-react';
import { getCopy } from '../content/i18n';
import { useExperience } from '../state/ExperienceContext';
import { playSfx } from '../audio/audioEngine';
import { NavigationBar } from '../components/NavigationBar';
import { KineticHeading } from '../components/KineticHeading';

const PILLAR_ICONS = [BookOpen, Briefcase, BarChart3] as const;

export function SC05Assessment() {
  const { state, dispatch } = useExperience();
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [activeMonthIdx, setActiveMonthIdx] = useState(0);
  const fullCopy = getCopy(state.locale);
  const copy = fullCopy.sc05;

  const toggleFlip = (id: string) => {
    playSfx('flip', state.audio.sfxEnabled);
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const exploredCount = Object.values(flippedIds).filter(Boolean).length;
  const activeMonth = copy.months[activeMonthIdx] ?? copy.months[0]!;

  return (
    <section aria-labelledby="sc05-heading" className="space-y-8">
      <div className="space-y-3 text-center">
        <KineticHeading
          id="sc05-heading"
          leadText={copy.leadText}
          accentText={copy.accentText}
          className="text-3xl sm:text-5xl"
        />
        <p className="mx-auto max-w-[56ch] text-base text-[#A8BDD9] sm:text-lg">{copy.subtitle}</p>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs text-[#A8BDD9] px-1">
          <span>{copy.flipHint}</span>
          <span className="tabular-nums-ui font-semibold text-[#22D3EE]">
            {copy.flippedCounter(exploredCount, copy.pillars.length)}
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {copy.pillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx]!;
            const isFlipped = Boolean(flippedIds[pillar.id]);
            return (
              <div key={pillar.id} className="flip-scene">
                <button
                  type="button"
                  aria-pressed={isFlipped}
                  aria-label={`${pillar.title}: ${pillar.prompt}`}
                  onClick={() => toggleFlip(pillar.id)}
                  className="group block w-full text-left rounded-2xl focus-visible:outline-3"
                >
                  <div className={`flip-card-inner ${isFlipped ? 'is-flipped' : ''}`}>
                    <div className="flip-face surface-depth flex flex-col justify-between rounded-2xl border border-white/15 bg-gradient-to-br from-[#0F2454] to-[#081636] p-5 transition group-hover:border-[#22D3EE]/70">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#22D3EE]/35 bg-[#06112E] text-[#22D3EE]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="tabular-nums-ui text-xs font-semibold text-[#A8BDD9]">
                          {pillar.step}
                        </span>
                      </div>

                      <div className="space-y-1">
                        <h2 className="text-2xl font-bold text-[#F8FAFC]">{pillar.title}</h2>
                        <p className="text-sm text-[#A8BDD9]">{pillar.prompt}</p>
                      </div>

                      <span className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-[#22D3EE]/40 bg-[#22D3EE]/10 px-2.5 py-1 text-xs font-semibold text-[#67E8F9] transition group-hover:bg-[#22D3EE]/20 group-hover:border-[#22D3EE]">
                        <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                        {copy.flipFrontCta}
                      </span>
                    </div>

                    <div className="flip-face flip-face-back surface-depth flex flex-col justify-between rounded-2xl border border-[#22D3EE]/70 bg-gradient-to-br from-[#10306B] to-[#0B1D45] p-5">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-[#22D3EE]">{pillar.title}</span>
                        <span className="tabular-nums-ui text-xs text-[#A8BDD9]">
                          {pillar.step}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed text-[#F8FAFC]">{pillar.guidance}</p>
                      <span className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-white/15 bg-[#06112E]/70 px-2.5 py-1 text-xs font-medium text-[#CBD5E1] transition group-hover:border-[#22D3EE]/60 group-hover:text-[#F8FAFC]">
                        <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                        {copy.flipBackCta}
                      </span>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <div className="surface-depth rounded-2xl border border-white/15 bg-[#0B1D45]/90 p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="flex items-center gap-2 text-sm font-semibold text-[#F8FAFC]">
            <CalendarClock className="h-5 w-5 text-[#22D3EE]" aria-hidden="true" />
            {copy.windowTitle}
          </p>
          <span className="text-xs text-[#67E8F9]">{copy.monthTapHint}</span>
        </div>

        <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#22D3EE] transition-all duration-300"
            style={{ width: `${((activeMonthIdx + 1) / copy.months.length) * 100}%` }}
          />
        </div>

        <div className="grid grid-cols-3 gap-2">
          {copy.months.map((m, idx) => {
            const active = idx === activeMonthIdx;
            return (
              <button
                key={m.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  playSfx('select', state.audio.sfxEnabled);
                  setActiveMonthIdx(idx);
                }}
                className={`group flex min-h-[52px] items-center justify-between gap-1 rounded-xl border px-3 py-2 text-left transition hover:-translate-y-0.5 active:scale-[0.98] ${
                  active
                    ? 'border-[#22D3EE] bg-[#102657] text-[#F8FAFC]'
                    : 'border-white/20 bg-[#071638] text-[#CBD5E1] hover:border-[#22D3EE]/65 hover:bg-[#0D2150]'
                }`}
              >
                <span className="min-w-0">
                  <span className="block text-xs font-bold text-[#22D3EE]">{m.label}</span>
                  <span className="block text-xs sm:text-sm font-semibold truncate">{m.phase}</span>
                </span>
                <ChevronRight
                  aria-hidden="true"
                  className={`h-4 w-4 shrink-0 transition-transform ${
                    active
                      ? 'text-[#22D3EE]'
                      : 'text-[#A8BDD9] group-hover:translate-x-0.5 group-hover:text-[#67E8F9]'
                  }`}
                />
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p aria-live="polite" className="text-sm leading-relaxed text-[#F8FAFC]">
            <strong className="text-[#22D3EE]">
              {activeMonth.label} · {activeMonth.phase}:
            </strong>{' '}
            {activeMonth.detail}
          </p>
          <span className="text-xs text-[#A8BDD9]">{copy.windowNote}</span>
        </div>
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
