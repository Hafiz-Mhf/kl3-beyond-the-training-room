import { Suspense, lazy, useRef, type KeyboardEvent } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowRight, CheckCircle2, FileText, Mail, ShieldCheck } from 'lucide-react';
import { FEATURE_FLAGS } from '../config/featureFlags';
import { getCopy } from '../content/i18n';
import { useExperience } from '../state/ExperienceContext';
import { playSfx } from '../audio/audioEngine';
import { NavigationBar } from '../components/NavigationBar';
import { KineticHeading } from '../components/KineticHeading';
import { LocalizedText } from '../components/LocalizedText';
import { KL3EmailPreview } from '../components/sc05/KL3EmailPreview';
import type { EmployeeSimStep } from '../state/experienceTypes';

gsap.registerPlugin(useGSAP);

// Lazy-loaded so JotformPreview is never fetched, mounted, or initialized when flag is false
const JotformPreview = lazy(() =>
  import('../components/sc05/JotformPreview').then((m) => ({ default: m.JotformPreview })),
);

interface SC05EmployeeSimProps {
  /** Test-only override for verifying both feature flag states cleanly in unit tests */
  simulationFlagOverride?: boolean;
}

export function SC05EmployeeSim({ simulationFlagOverride }: SC05EmployeeSimProps = {}) {
  const { state, dispatch } = useExperience();
  const panelWrapRef = useRef<HTMLDivElement>(null);
  const panelBodyRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<EmployeeSimStep, HTMLButtonElement | null>>({
    email: null,
    jotform: null,
  });

  const simulationEnabled = simulationFlagOverride ?? FEATURE_FLAGS.employeeJotformSimulation;
  const activeTab: EmployeeSimStep =
    simulationEnabled && state.employeeStep === 'jotform' ? 'jotform' : 'email';
  const fullCopy = getCopy(state.locale);
  const copy = fullCopy.sc05;

  useGSAP(
    () => {
      if (!simulationEnabled || !panelBodyRef.current) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      gsap.fromTo(
        panelBodyRef.current,
        { y: 8, opacity: 0.88 },
        { y: 0, opacity: 1, duration: 0.24, ease: 'power2.out', clearProps: 'transform,opacity' },
      );
    },
    { dependencies: [activeTab, simulationEnabled] },
  );

  const selectTab = (nextTab: EmployeeSimStep, scrollToPanel = false) => {
    if (!simulationEnabled || nextTab === activeTab) return;
    playSfx('select', state.audio.sfxEnabled);
    dispatch({ type: 'SET_EMPLOYEE_TAB', payload: nextTab });

    if (scrollToPanel) {
      window.requestAnimationFrame(() => {
        const el = panelWrapRef.current;
        if (!el || typeof el.scrollIntoView !== 'function') return;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      });
    }
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, currentIdx: number) => {
    const order: readonly EmployeeSimStep[] = ['email', 'jotform'];
    let nextIdx = currentIdx;
    if (event.key === 'ArrowRight') nextIdx = (currentIdx + 1) % order.length;
    else if (event.key === 'ArrowLeft') nextIdx = (currentIdx - 1 + order.length) % order.length;
    else if (event.key === 'Home') nextIdx = 0;
    else if (event.key === 'End') nextIdx = order.length - 1;
    else return;

    event.preventDefault();
    const targetTab = order[nextIdx]!;
    selectTab(targetTab, false);
    tabRefs.current[targetTab]?.focus();
  };

  return (
    <section aria-labelledby="sc05-heading" className="space-y-4 sm:space-y-5">
      {/* Page Heading & Mode-Appropriate Introduction */}
      <div className="space-y-2 text-left sm:text-center">
        <KineticHeading
          id="sc05-heading"
          leadText={copy.leadText}
          accentText={copy.accentText}
          className="text-[1.75rem] leading-tight sm:text-4xl"
        />
        <p className="sm:mx-auto max-w-[68ch] text-sm sm:text-base leading-relaxed text-[#52667E]">
          <LocalizedText
            text={simulationEnabled ? copy.subtitle : copy.emailOnlySubtitle}
            locale={state.locale}
          />
        </p>
      </div>

      {simulationEnabled ? (
        /* Restored Two-Tab Interactive Experience (Flag: true) */
        <div ref={panelWrapRef} className="scroll-mt-44 space-y-4">
          <div
            role="tablist"
            aria-label={copy.tablistAria}
            className="grid grid-cols-2 gap-1.5 rounded-2xl border border-[#D3E3ED] bg-[#EAF4FA] p-1.5"
          >
            {copy.tabs.map((tab, idx) => {
              const isSelected = tab.id === activeTab;
              const Icon = tab.id === 'email' ? Mail : FileText;
              return (
                <button
                  key={tab.id}
                  ref={(node) => {
                    tabRefs.current[tab.id] = node;
                  }}
                  id={`sc05-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`sc05-panel-${tab.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => selectTab(tab.id, false)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold transition active:scale-[0.99] ${
                    isSelected
                      ? 'bg-[#007D87] text-white shadow-[0_6px_16px_-6px_rgba(0,125,135,0.5)]'
                      : 'bg-transparent text-[#092354] hover:bg-white/75 hover:text-[#006B74]'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="text-center leading-tight">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div
            ref={panelBodyRef}
            id={`sc05-panel-${activeTab}`}
            role="tabpanel"
            aria-labelledby={`sc05-tab-${activeTab}`}
          >
            {activeTab === 'email' ? (
              <KL3EmailPreview
                locale={state.locale}
                onPreviewJotform={() => selectTab('jotform', true)}
              />
            ) : (
              <Suspense
                fallback={
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex min-h-[200px] items-center justify-center rounded-2xl border border-[#D3E3ED] bg-white"
                  >
                    <span className="h-6 w-6 animate-spin rounded-full border-2 border-[#D3E3ED] border-t-[#007D87]" />
                    <span className="sr-only">Loading form preview</span>
                  </div>
                }
              >
                <JotformPreview locale={state.locale} />
              </Suspense>
            )}
          </div>
        </div>
      ) : (
        /* Active Email-Only Production Experience (Flag: false) */
        <div className="space-y-4">
          {/* Scannable 3-Point Reassurance Summary Above Sample Email */}
          <div className="rounded-2xl border border-[#B9DCEB] bg-[#F4FBFD] px-4 py-3.5 sm:px-5 sm:py-4 space-y-2.5">
            <p className="text-xs sm:text-sm font-bold text-[#005B63]">
              {copy.emailHighlightsHeading}
            </p>
            <ul className="grid gap-2.5 sm:grid-cols-3">
              {copy.emailHighlights.map((item) => (
                <li
                  key={item.label}
                  className="flex items-start gap-2 rounded-xl border border-[#D3E3ED] bg-white px-3 py-2.5 text-xs leading-relaxed text-[#092354]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#007D87]"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-semibold text-[#092354]">{item.label}:</strong>{' '}
                    <LocalizedText text={item.text} locale={state.locale} />
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <KL3EmailPreview locale={state.locale} />

          {/* Compact Transition Guidance Outside Original Email */}
          <div className="flex items-start gap-3 rounded-2xl border border-[#B9DCEB] bg-[#E8F4FA]/90 px-4 py-3.5 sm:px-5">
            <div className="rounded-xl bg-white p-2 text-[#007D87] border border-[#D3E3ED] shrink-0">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="space-y-1 min-w-0">
              <p className="inline-flex items-center gap-1.5 text-sm font-bold text-[#092354]">
                <span>{copy.emailOnlyTransitionHeading}</span>
                <ArrowRight className="h-4 w-4 text-[#007D87]" aria-hidden="true" />
              </p>
              <p className="text-xs sm:text-sm leading-relaxed text-[#092354]">
                {copy.emailOnlyTransition}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Main Navigation Controls — Always Unlocked */}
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
