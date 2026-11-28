import { useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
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
import { useMediaQuery } from '../hooks/useMediaQuery';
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

const AREA_CHIP_STYLES: Record<ApplicationAreaId, string> = {
  'knowledge-sharing': 'border-[#99E6EE] bg-[#E0F7FA] text-[#00646C]',
  'work-improvement': 'border-[#BFDBFE] bg-[#E6F0FF] text-[#1D4ED8]',
  'problem-solving': 'border-[#FDE68A] bg-[#FEF3C7] text-[#B45309]',
  'collaboration-innovation': 'border-[#C7D2FE] bg-[#ECEBFF] text-[#4338CA]',
};

type MoveKind = 'passive' | 'transfer';

export function SC04Action() {
  const { state, dispatch } = useExperience();
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const [expandedAreaId, setExpandedAreaId] = useState<ApplicationAreaId | null>(
    state.sc04SelectedArea,
  );
  const [choicesByArea, setChoicesByArea] = useState<Partial<Record<ApplicationAreaId, MoveKind>>>(
    {},
  );
  const [burstKey, setBurstKey] = useState(0);
  const cardRefs = useRef<Partial<Record<ApplicationAreaId, HTMLDivElement | null>>>({});

  const fullCopy = getCopy(state.locale);
  const copy = fullCopy.sc04;

  const selectedArea =
    copy.areas.find((a) => a.id === state.sc04SelectedArea) ?? copy.areas[0]!;

  const handleSelectDesktopArea = (id: ApplicationAreaId) => {
    playSfx('select', state.audio.sfxEnabled);
    dispatch({ type: 'SELECT_AREA', payload: id });
    setExpandedAreaId(id);
  };

  const handleToggleMobileCard = (id: ApplicationAreaId) => {
    playSfx('select', state.audio.sfxEnabled);
    const willExpand = expandedAreaId !== id;
    setExpandedAreaId(willExpand ? id : null);
    if (willExpand) {
      dispatch({ type: 'SELECT_AREA', payload: id });
      window.requestAnimationFrame(() => {
        const el = cardRefs.current[id];
        if (!el || typeof el.scrollIntoView !== 'function') return;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest' });
      });
    }
  };

  const handleMove = (areaId: ApplicationAreaId, kind: MoveKind) => {
    setChoicesByArea((prev) => ({ ...prev, [areaId]: kind }));
    if (kind === 'transfer') {
      playSfx('spark', state.audio.sfxEnabled);
      setBurstKey((k) => k + 1);
      dispatch({ type: 'SOLVE_CHALLENGE' });
    } else {
      playSfx('nudge', state.audio.sfxEnabled);
    }
  };

  const renderScenarioBody = (area: (typeof copy.areas)[number], compactMobile: boolean) => {
    const choicePicked = choicesByArea[area.id] ?? null;

    return (
      <div className={compactMobile ? 'space-y-3.5' : 'flex flex-col justify-between gap-4 h-full'}>
        <div className="space-y-1.5">
          {!compactMobile && (
            <h2 className="text-2xl font-bold text-[#00737D]">{area.title}</h2>
          )}
          <p className="text-sm sm:text-base text-[#092354] leading-relaxed">
            {area.scenarioPrompt}
          </p>
        </div>

        <div className="space-y-2.5">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00737D]">
            <MousePointerClick className="h-3.5 w-3.5 text-[#007D87]" aria-hidden="true" />
            <span>{copy.chooseMoveLabel}</span>
          </p>

          <div className="grid gap-2.5">
            <button
              type="button"
              aria-pressed={choicePicked === 'passive'}
              onClick={() => handleMove(area.id, 'passive')}
              className={`group flex min-h-[52px] w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left text-sm font-medium transition hover:-translate-y-0.5 active:scale-[0.99] ${
                choicePicked === 'passive'
                  ? 'border-[#D97706] bg-[#FFFBEB] text-[#78350F]'
                  : 'border-[#C1D7E6] bg-[#F8FCFF] text-[#092354] shadow-[0_4px_12px_-6px_rgba(9,35,84,0.14)] hover:border-[#007D87] hover:bg-[#EDF9FB]'
              }`}
            >
              <span
                aria-hidden="true"
                className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-bold transition ${
                  choicePicked === 'passive'
                    ? 'border-[#D97706] bg-[#D97706] text-white'
                    : 'border-[#B9DCEB] bg-[#E8F4FA] text-[#00646C] group-hover:border-[#007D87] group-hover:bg-[#007D87] group-hover:text-white'
                }`}
              >
                A
              </span>
              <span className="flex-1 leading-snug">{area.passiveChoice}</span>
              <ChevronRight
                aria-hidden="true"
                className={`h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 ${
                  choicePicked === 'passive'
                    ? 'text-[#B45309]'
                    : 'text-[#52667E] group-hover:text-[#007D87]'
                }`}
              />
            </button>

            <button
              type="button"
              aria-pressed={choicePicked === 'transfer'}
              onClick={() => handleMove(area.id, 'transfer')}
              className={`group flex min-h-[52px] w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left text-sm font-medium transition hover:-translate-y-0.5 active:scale-[0.99] ${
                choicePicked === 'transfer'
                  ? 'border-[#0F766E] bg-[#ECFDF5] text-[#064E3B]'
                  : 'border-[#C1D7E6] bg-[#F8FCFF] text-[#092354] shadow-[0_4px_12px_-6px_rgba(9,35,84,0.14)] hover:border-[#007D87] hover:bg-[#EDF9FB]'
              }`}
            >
              <span
                aria-hidden="true"
                className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-bold transition ${
                  choicePicked === 'transfer'
                    ? 'border-[#0F766E] bg-[#0F766E] text-white'
                    : 'border-[#B9DCEB] bg-[#E8F4FA] text-[#00646C] group-hover:border-[#007D87] group-hover:bg-[#007D87] group-hover:text-white'
                }`}
              >
                B
              </span>
              <span className="flex-1 leading-snug">{area.transferChoice}</span>
              <ChevronRight
                aria-hidden="true"
                className={`h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 ${
                  choicePicked === 'transfer'
                    ? 'text-[#0F766E]'
                    : 'text-[#52667E] group-hover:text-[#007D87]'
                }`}
              />
            </button>
          </div>
        </div>

        <div
          aria-live="polite"
          className={`rounded-xl border px-4 py-3 text-sm leading-relaxed transition ${
            choicePicked === 'transfer'
              ? 'border-[#A7F3D0] bg-[#ECFDF5] text-[#064E3B]'
              : choicePicked === 'passive'
                ? 'border-[#FDE68A] bg-[#FFFBEB] text-[#78350F]'
                : 'border-[#D3E3ED] bg-[#F4F9FC] text-[#52667E]'
          }`}
        >
          {choicePicked === 'transfer' ? (
            <p className="flex items-start gap-2">
              <CheckCircle2
                className="h-5 w-5 shrink-0 text-[#0F766E] mt-0.5"
                aria-hidden="true"
              />
              <span>
                <strong>{copy.successLead}</strong> {area.example}
              </span>
            </p>
          ) : choicePicked === 'passive' ? (
            <p>{area.coachingTip}</p>
          ) : (
            <p className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 shrink-0 text-[#007D87]" aria-hidden="true" />
              <span>{copy.idleHint}</span>
            </p>
          )}
        </div>
      </div>
    );
  };

  return (
    <section aria-labelledby="sc04-heading" className="space-y-4 sm:space-y-5">
      <ParticleBurst trigger={burstKey} count={22} />

      <div className="space-y-1.5 sm:space-y-2 text-left sm:text-center">
        <KineticHeading
          id="sc04-heading"
          leadText={copy.leadText}
          accentText={copy.accentText}
          className="text-[1.875rem] leading-tight sm:text-4xl lg:text-[2.65rem]"
        />
        <p className="sm:mx-auto max-w-[56ch] text-sm sm:text-base text-[#52667E]">
          {copy.subtitle}
        </p>
      </div>

      {isDesktop ? (
        /* Desktop (>=1024px): Preserved 2-column split experience */
        <div className="grid gap-4 lg:grid-cols-12 items-stretch">
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-6">
            {copy.areas.map((area) => {
              const Icon = AREA_ICONS[area.id];
              const selected = selectedArea.id === area.id;
              const solved = choicesByArea[area.id] === 'transfer';
              return (
                <button
                  key={area.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => handleSelectDesktopArea(area.id)}
                  className={`group flex min-h-[116px] flex-col justify-between rounded-2xl border p-4 text-left transition hover:-translate-y-0.5 active:scale-[0.99] ${
                    selected
                      ? 'border-[#007D87] bg-[#F4FBFD] ring-1 ring-[#007D87]/20 surface-depth'
                      : 'border-[#D3E3ED] bg-white hover:border-[#007D87]/55 hover:bg-[#F8FCFF] shadow-[0_6px_18px_-10px_rgba(9,35,84,0.12)]'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${AREA_CHIP_STYLES[area.id]}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span
                      aria-hidden="true"
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition ${
                        solved
                          ? 'bg-[#ECFDF5] text-[#065F46]'
                          : selected
                            ? 'bg-[#E0F7FA] text-[#005B63]'
                            : 'text-[#52667E] group-hover:text-[#00737D]'
                      }`}
                    >
                      {solved ? (
                        <>
                          <CheckCircle2 className="h-3 w-3" />
                          <span>{copy.completedBadge}</span>
                        </>
                      ) : selected ? (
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
                    <h2 className="text-base font-bold text-[#092354]">{area.title}</h2>
                    <p className="text-xs leading-snug text-[#52667E]">{area.tagline}</p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-6 surface-depth rounded-2xl border border-[#007D87]/30 bg-white p-5">
            {renderScenarioBody(selectedArea, false)}
          </div>
        </div>
      ) : (
        /* Mobile & Tablet (<1024px): Single-open inline accordion */
        <div className="space-y-3">
          {copy.areas.map((area) => {
            const Icon = AREA_ICONS[area.id];
            const isExpanded = expandedAreaId === area.id;
            const solved = choicesByArea[area.id] === 'transfer';
            const panelId = `sc04-panel-${area.id}`;

            return (
              <div
                key={area.id}
                ref={(node) => {
                  cardRefs.current[area.id] = node;
                }}
                className={`scroll-mt-36 rounded-2xl border transition ${
                  isExpanded
                    ? 'border-[#007D87] bg-[#F4FBFD] surface-depth'
                    : 'border-[#D3E3ED] bg-white hover:border-[#007D87]/55 shadow-[0_6px_16px_-10px_rgba(9,35,84,0.1)]'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls={panelId}
                  onClick={() => handleToggleMobileCard(area.id)}
                  className="flex w-full min-h-[68px] items-center gap-3.5 p-4 text-left"
                >
                  <span
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition ${AREA_CHIP_STYLES[area.id]}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>

                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex items-center gap-2">
                      <h2 className="text-base font-bold text-[#092354] leading-snug">
                        {area.title}
                      </h2>
                      {solved && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2 py-0.5 text-[11px] font-semibold text-[#065F46]">
                          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                          <span>{copy.completedBadge}</span>
                        </span>
                      )}
                    </div>
                    <p className="text-xs leading-snug text-[#52667E]">{area.tagline}</p>
                  </div>

                  <ChevronDown
                    aria-hidden="true"
                    className={`h-5 w-5 shrink-0 text-[#52667E] transition-transform duration-200 ${
                      isExpanded ? 'rotate-180 text-[#007D87]' : ''
                    }`}
                  />
                </button>

                {isExpanded && (
                  <div
                    id={panelId}
                    className="border-t border-[#007D87]/20 bg-white px-4 pb-4 pt-3.5 rounded-b-2xl"
                  >
                    {renderScenarioBody(area, true)}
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
