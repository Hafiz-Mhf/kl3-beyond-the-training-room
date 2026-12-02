import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Clock, Info, Maximize2, X } from 'lucide-react';
import supervisorEmailImg from '../assets/supervisor/supervisor-email-notification.webp';
import { SUPERVISOR_COPY } from '../content/fictionalFixture';
import { getCopy } from '../content/i18n';
import { useExperience } from '../state/ExperienceContext';
import { playSfx } from '../audio/audioEngine';
import { NavigationBar } from '../components/NavigationBar';
import { KineticHeading } from '../components/KineticHeading';

export function SC06SupervisorSim() {
  const { state, dispatch } = useExperience();
  const [enlarged, setEnlarged] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const fullCopy = getCopy(state.locale);
  const copy = fullCopy.sc06;

  useEffect(() => {
    if (!enlarged) return;
    closeRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setEnlarged(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [enlarged]);

  const closeModal = () => {
    playSfx('click', state.audio.sfxEnabled);
    setEnlarged(false);
    triggerRef.current?.focus();
  };

  return (
    <section aria-labelledby="sc06-heading" className="space-y-4 sm:space-y-5">
      {/* Page Heading & Introduction */}
      <div className="space-y-2">
        <KineticHeading
          id="sc06-heading"
          leadText={copy.leadText}
          accentText={copy.accentText}
          className="text-[1.75rem] leading-tight sm:text-4xl"
        />
        <p className="max-w-[70ch] text-sm sm:text-base leading-relaxed text-[#52667E]">
          {copy.subtitle}
        </p>
      </div>

      {/* Actual Anonymised Supervisor Email Notification Card */}
      <div className="paper-depth rounded-2xl border border-[#D3E3ED] bg-white overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D3E3ED] bg-[#F2F8FC] px-3.5 sm:px-5 py-2.5 text-xs">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#092354]">
            <Info className="h-4 w-4 shrink-0 text-[#007D87]" aria-hidden="true" />
            {copy.refBadge}
          </span>

          <button
            ref={triggerRef}
            type="button"
            onClick={() => {
              playSfx('click', state.audio.sfxEnabled);
              setEnlarged(true);
            }}
            className="inline-flex min-h-[44px] sm:min-h-[36px] items-center gap-1.5 rounded-lg border border-[#C1D7E6] bg-white px-3 py-1.5 text-xs font-semibold text-[#006B74] transition hover:border-[#007D87] hover:bg-[#EDF9FB]"
          >
            <Maximize2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{copy.enlargeBtn}</span>
          </button>
        </div>

        {/* Static Anonymised Actual Screenshot (Non-Interactive Buttons) */}
        <figure className="bg-[#F8FAFC] p-3 sm:p-5">
          <div className="mx-auto max-w-3xl overflow-hidden rounded-xl border border-[#CBD5E1] bg-white shadow-[0_8px_24px_-16px_rgba(9,35,84,0.22)]">
            <img
              src={supervisorEmailImg}
              alt={copy.screenshotAlt}
              width={1181}
              height={875}
              className="block w-full h-auto"
            />
          </div>

          {/* Accessible Text Summary Reproducing Essential Notification Wording Outside Image */}
          <figcaption className="mx-auto mt-3 max-w-3xl rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-xs leading-relaxed text-[#475569]">
            <span className="font-semibold text-[#092354]">{copy.accessibleSummaryLabel}:</span>{' '}
            <span lang="en" className={state.locale === 'ms' ? 'italic' : undefined}>
              &ldquo;{SUPERVISOR_COPY.emailSubject}&rdquo; ({SUPERVISOR_COPY.emailSender}) &mdash;{' '}
              {SUPERVISOR_COPY.instruction}
            </span>
          </figcaption>
        </figure>
      </div>

      {/* Compact Three-Day Reminder Callout */}
      <div className="flex items-start gap-3 rounded-2xl border border-[#B9DCEB] bg-[#E8F4FA]/90 px-4 py-3.5 sm:px-5">
        <div className="rounded-xl bg-white p-2 text-[#007D87] border border-[#D3E3ED] shrink-0">
          <Clock className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="space-y-1 min-w-0">
          <p className="inline-flex items-center gap-2 text-sm font-bold text-[#005B63]">
            <span>{copy.reminderTitle}</span>
          </p>
          <p className="text-xs sm:text-sm leading-relaxed text-[#092354]">{copy.reminderBody}</p>
        </div>
      </div>

      {/* Accessible Full-Size Screenshot Viewer Modal (Portaled above sticky header) */}
      {enlarged &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={copy.dialogAria}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#092354]/75 p-3 sm:p-6 backdrop-blur-xs"
          >
            <button
              type="button"
              tabIndex={-1}
              aria-hidden="true"
              onClick={closeModal}
              className="fixed inset-0 h-full w-full cursor-default bg-transparent"
            />
            <div className="relative z-10 w-full max-w-5xl max-h-[90dvh] flex flex-col overflow-hidden rounded-2xl border border-[#D3E3ED] bg-white shadow-2xl">
              <div className="flex items-center justify-between gap-3 border-b border-[#D3E3ED] bg-[#F2F8FC] px-4 py-2.5">
                <p className="text-xs sm:text-sm font-semibold text-[#092354] truncate">
                  {copy.refBadge}
                </p>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={closeModal}
                  aria-label={copy.closeEnlargeAria}
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#092354] transition hover:bg-[#E8F4FA]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              <div className="overflow-auto bg-[#F8FAFC] p-3 sm:p-5">
                <img
                  src={supervisorEmailImg}
                  alt={copy.screenshotAlt}
                  width={1181}
                  height={875}
                  className="mx-auto block w-full h-auto rounded-lg border border-[#CBD5E1]"
                />
              </div>
            </div>
          </div>,
          document.body,
        )}

      {/* Main Navigation Controls — Back to SC05, Continue to SC07 */}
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
