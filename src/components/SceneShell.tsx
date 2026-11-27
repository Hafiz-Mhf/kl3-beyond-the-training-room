import { useEffect, type ReactNode } from 'react';
import mrantiLogo from '../assets/brand/mranti-logo.png';
import { useExperience } from '../state/ExperienceContext';
import { getCopy } from '../content/i18n';
import { playSfx } from '../audio/audioEngine';
import { AmbientBackdrop } from './AmbientBackdrop';
import { AudioControls } from './AudioControls';
import { LanguageToggle } from './LanguageToggle';
import { ProgressBar } from './ProgressBar';

interface SceneShellProps {
  children: ReactNode;
}

export function SceneShell({ children }: SceneShellProps) {
  const { state, dispatch } = useExperience();
  const copy = getCopy(state.locale).shell;

  useEffect(() => {
    document.documentElement.lang = state.locale;
  }, [state.locale]);

  const handleGoHome = () => {
    playSfx('click', state.audio.sfxEnabled);
    if (state.sceneId === 'SC01') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    dispatch({ type: 'GO_HOME' });
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[radial-gradient(ellipse_90%_55%_at_50%_-10%,#153175_0%,#06112E_58%,#040B1F_100%)] text-[#F8FAFC]">
      <AmbientBackdrop />

      <a
        href="#main-stage"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#22D3EE] focus:px-4 focus:py-2 focus:font-semibold focus:text-[#06112E]"
      >
        {copy.skipToContent}
      </a>

      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#050E26]/90 backdrop-blur-xl shadow-[0_12px_32px_-14px_rgba(2,6,23,0.85)]">
        {/* Top luminous hairline accent */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#22D3EE]/70 to-transparent"
        />

        <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-3 sm:px-4 py-2.5 sm:py-3">
          {/* Interactive Brand Crest -> Home */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={handleGoHome}
              aria-label={copy.homeAria}
              className="group inline-flex min-h-[44px] shrink-0 items-center rounded-xl bg-gradient-to-b from-white to-[#EEF4FF] px-3 sm:px-3.5 py-1.5 ring-1 ring-[#22D3EE]/35 shadow-[0_4px_16px_-4px_rgba(34,211,238,0.35)] transition hover:-translate-y-0.5 hover:ring-[#22D3EE]/80 active:scale-[0.98]"
            >
              <img
                src={mrantiLogo}
                alt="MRANTI 30 Years"
                width={111}
                height={26}
                className="h-4.5 sm:h-6 w-auto block transition-transform group-hover:scale-[1.02]"
              />
            </button>

            <div className="hidden sm:flex items-center gap-2.5 min-w-0">
              <span aria-hidden="true" className="h-5 w-px bg-white/15 shrink-0" />
              <div className="flex items-baseline gap-1.5 truncate">
                <span className="font-[var(--font-display)] text-sm font-bold tracking-wide text-[#22D3EE]">
                  KL3
                </span>
                <span className="text-xs font-medium text-[#CBD5E1] truncate">
                  {copy.guideSubtitle}
                </span>
              </div>
            </div>
          </div>

          {/* Unified Architectural Control Deck */}
          <div className="inline-flex min-h-[44px] items-center gap-1 sm:gap-1.5 rounded-2xl border border-white/12 bg-[#09183B]/90 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] shrink-0">
            <LanguageToggle />
            <span aria-hidden="true" className="h-5 w-px bg-white/12 mx-0.5" />
            <AudioControls />
          </div>
        </div>

        <ProgressBar currentSceneId={state.sceneId} locale={state.locale} />
      </header>

      <main
        id="main-stage"
        className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-4 py-8 sm:py-12"
      >
        {children}
      </main>

      <footer className="relative z-10 border-t border-white/10 bg-[#040B1F]/80 backdrop-blur-sm px-3 py-4">
        <ul
          aria-label="MRANTI corporate tagline"
          className="mx-auto flex max-w-5xl flex-nowrap items-center justify-center gap-x-2 sm:gap-x-3.5 font-[var(--font-display)] text-[9.5px] sm:text-xs font-semibold tracking-[0.05em] sm:tracking-[0.16em] text-[#E2E8F0]"
        >
          <li className="whitespace-nowrap">WIN TOGETHER</li>
          <li aria-hidden="true" className="h-2.5 sm:h-3 w-px shrink-0 bg-[#22D3EE]/70" />
          <li className="whitespace-nowrap">BE THE CHANGE</li>
          <li aria-hidden="true" className="h-2.5 sm:h-3 w-px shrink-0 bg-[#22D3EE]/70" />
          <li className="whitespace-nowrap">ACCELERATE IMPACT</li>
        </ul>
      </footer>
    </div>
  );
}
