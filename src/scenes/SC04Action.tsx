import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  Briefcase,
  ChevronDown,
  ChevronRight,
  Lightbulb,
  Share2,
  TrendingUp,
  Users,
} from 'lucide-react';
import { getCopy } from '../content/i18n';
import { useExperience } from '../state/ExperienceContext';
import { playSfx } from '../audio/audioEngine';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { NavigationBar } from '../components/NavigationBar';
import { KineticHeading } from '../components/KineticHeading';
import { LocalizedText } from '../components/LocalizedText';
import type { ApplicationAreaId } from '../state/experienceTypes';

gsap.registerPlugin(useGSAP);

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

export function SC04Action() {
  const { state, dispatch } = useExperience();
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const [expandedAreaId, setExpandedAreaId] = useState<ApplicationAreaId>(state.sc04SelectedArea);
  const desktopPanelRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Partial<Record<ApplicationAreaId, HTMLDivElement | null>>>({});

  const fullCopy = getCopy(state.locale);
  const copy = fullCopy.sc04;

  const selectedArea =
    copy.areas.find((a) => a.id === state.sc04SelectedArea) ?? copy.areas[0]!;
  const SelectedIcon = AREA_ICONS[selectedArea.id];

  useGSAP(
    () => {
      if (!isDesktop || !desktopPanelRef.current) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      gsap.fromTo(
        desktopPanelRef.current,
        { y: 8, opacity: 0.72 },
        { y: 0, opacity: 1, duration: 0.24, ease: 'power2.out', clearProps: 'transform,opacity' },
      );
    },
    { dependencies: [selectedArea.id, isDesktop] },
  );

  const handleSelectDesktopArea = (id: ApplicationAreaId) => {
    playSfx('select', state.audio.sfxEnabled);
    dispatch({ type: 'SELECT_AREA', payload: id });
    setExpandedAreaId(id);
  };

  const handleSelectMobileArea = (id: ApplicationAreaId) => {
    if (expandedAreaId === id) return;
    playSfx('select', state.audio.sfxEnabled);
    setExpandedAreaId(id);
    dispatch({ type: 'SELECT_AREA', payload: id });

    window.requestAnimationFrame(() => {
      const el = cardRefs.current[id];
      if (!el || typeof el.scrollIntoView !== 'function') return;
      const rect = el.getBoundingClientRect();
      const headerHeight = document.querySelector('header')?.getBoundingClientRect().height ?? 0;
      const topHidden = rect.top < headerHeight + 8;
      const bottomHidden = rect.bottom > window.innerHeight - 12;
      if (!topHidden && !bottomHidden) return;

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest' });
    });
  };

  return (
    <section aria-labelledby="sc04-heading" className="space-y-3 sm:space-y-5">
      <div className="space-y-1 sm:space-y-2 text-left sm:text-center">
        <KineticHeading
          id="sc04-heading"
          leadText={copy.leadText}
          accentText={copy.accentText}
          className="text-[1.75rem] leading-tight sm:text-4xl lg:text-[2.65rem]"
        />
        <p className="sm:mx-auto max-w-[56ch] text-sm sm:text-base text-[#52667E]">
          {copy.subtitle}
        </p>
      </div>

      {isDesktop ? (
        /* Desktop (>=1024px): Balanced 2-column split (categories left, direct example right) */
        <div className="grid gap-4 lg:grid-cols-12 items-stretch">
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-6">
            {copy.areas.map((area) => {
              const Icon = AREA_ICONS[area.id];
              const selected = selectedArea.id === area.id;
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
                        selected
                          ? 'bg-[#E0F7FA] text-[#005B63]'
                          : 'text-[#52667E] group-hover:text-[#00737D]'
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
                    <span className="block text-base font-bold text-[#092354]">{area.title}</span>
                    <span className="block text-xs leading-snug text-[#52667E]">{area.tagline}</span>
                  </div>
                </button>
              );
            })}
          </div>

          <div
            data-sc04-example-panel
            aria-live="polite"
            className="lg:col-span-6 surface-depth flex flex-col justify-center rounded-2xl border border-[#007D87]/30 bg-white p-6"
          >
            <div ref={desktopPanelRef} className="space-y-4">
              <div className="flex items-center gap-3">
                <span
                  className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${AREA_CHIP_STYLES[selectedArea.id]}`}
                >
                  <SelectedIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#00737D]">
                    {copy.exampleLabel}
                  </p>
                  <h2 className="text-2xl font-bold text-[#092354] leading-snug">
                    {selectedArea.title}
                  </h2>
                </div>
              </div>

              <div className="rounded-xl border border-[#B9DCEB] bg-[#F4FBFD] p-5">
                <p className="flex items-start gap-3 text-base leading-relaxed text-[#092354]">
                  <Briefcase
                    className="mt-1 h-5 w-5 shrink-0 text-[#007D87]"
                    aria-hidden="true"
                  />
                  <span>
                    <LocalizedText text={selectedArea.example} locale={state.locale} />
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Mobile & Tablet (<1024px): Compact single-open inline accordion */
        <div className="space-y-2">
          {copy.areas.map((area) => {
            const Icon = AREA_ICONS[area.id];
            const isExpanded = expandedAreaId === area.id;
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
                <h2 className="m-0">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                    onClick={() => handleSelectMobileArea(area.id)}
                    className="flex w-full min-h-[54px] items-center gap-3 px-3.5 py-2.5 text-left"
                  >
                    <span
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition ${AREA_CHIP_STYLES[area.id]}`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block text-[15px] font-bold text-[#092354] leading-snug">
                        {area.title}
                      </span>
                      {!isExpanded && (
                        <span className="block text-xs font-normal leading-snug text-[#52667E] line-clamp-1">
                          {area.tagline}
                        </span>
                      )}
                    </span>

                    <ChevronDown
                      aria-hidden="true"
                      className={`h-4 w-4 shrink-0 text-[#52667E] transition-transform duration-200 ${
                        isExpanded ? 'rotate-180 text-[#007D87]' : ''
                      }`}
                    />
                  </button>
                </h2>

                {isExpanded && (
                  <div
                    id={panelId}
                    className="rounded-b-2xl border-t border-[#007D87]/20 bg-white px-3.5 pb-3 pt-2.5"
                  >
                    <p className="mb-1 text-[11px] font-bold uppercase tracking-wider text-[#00737D]">
                      {copy.exampleLabel}
                    </p>
                    <p className="text-sm leading-relaxed text-[#092354]">
                      <LocalizedText text={area.example} locale={state.locale} />
                    </p>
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
