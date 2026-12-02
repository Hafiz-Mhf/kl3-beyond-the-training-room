import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import mrantiLogo from '../assets/brand/mranti-logo.png';
import { useExperience } from '../state/ExperienceContext';
import { ACTIVE_SCENES } from '../content/scenes';
import { getCopy } from '../content/i18n';
import { playSfx } from '../audio/audioEngine';
import { AmbientBackdrop } from './AmbientBackdrop';
import { AudioControls } from './AudioControls';
import { LanguageToggle } from './LanguageToggle';
import { ProgressBar } from './ProgressBar';
import type { SceneId } from '../state/experienceTypes';

interface SceneShellProps {
  children: ReactNode;
}

export function SceneShell({ children }: SceneShellProps) {
  const { state, dispatch } = useExperience();
  const copy = getCopy(state.locale).shell;
  const stageRef = useRef<HTMLDivElement>(null);
  const sceneIndex = Math.max(
    0,
    ACTIVE_SCENES.findIndex((s) => s.id === state.sceneId),
  );
  const prevSceneIndexRef = useRef(sceneIndex);

  useEffect(() => {
    document.documentElement.lang = state.locale;
  }, [state.locale]);

  useLayoutEffect(() => {
    const prevIdx = prevSceneIndexRef.current;
    prevSceneIndexRef.current = sceneIndex;
    if (prevIdx === sceneIndex || !stageRef.current) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const direction = sceneIndex > prevIdx ? 1 : -1;
    const tween = gsap.fromTo(
      stageRef.current,
      { x: direction * 34, opacity: 0.88 },
      {
        x: 0,
        opacity: 1,
        duration: 0.46,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      },
    );

    return () => {
      tween.kill();
    };
  }, [sceneIndex]);

  const handleGoHome = () => {
    playSfx('click', state.audio.sfxEnabled);
    if (state.sceneId === 'SC01') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    dispatch({ type: 'GO_HOME' });
  };

  const handleSelectScene = (targetScene: SceneId) => {
    if (targetScene === state.sceneId) return;
    playSfx('click', state.audio.sfxEnabled);
    dispatch({ type: 'GO_TO_SCENE', payload: targetScene });
  };

  return (
    <div className="relative min-h-[100dvh] flex flex-col bg-[linear-gradient(180deg,#F8FCFF_0%,#EFF7FC_48%,#E8F4FA_100%)] text-[#092354]">
      <AmbientBackdrop />

      <a
        href="#main-stage"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#007D87] focus:px-4 focus:py-2 focus:font-semibold focus:text-white"
      >
        {copy.skipToContent}
      </a>

      <header className="shell-header sticky top-0 z-20 border-b border-[#D3E3ED] bg-[#F8FCFF]/92 pt-[env(safe-area-inset-top)] backdrop-blur-xl shadow-[0_10px_28px_-18px_rgba(9,35,84,0.16)]">
        {/* Top luminous Learning-in-Motion ribbon hairline */}
        <div
          aria-hidden="true"
          className="h-[3px] w-full bg-gradient-to-r from-[#B5B8F5]/75 via-[#38D5E5] to-[#007D87]"
        />

        <div className="mx-auto flex max-w-5xl items-center justify-between gap-1.5 sm:gap-2 px-2.5 min-[375px]:px-3 sm:px-4 py-1 sm:py-1.5">
          {/* Interactive Native Brand Mark -> Home */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={handleGoHome}
              aria-label={copy.homeAria}
              className="group inline-flex min-h-[44px] shrink-0 items-center rounded-xl px-1 min-[375px]:px-1.5 sm:px-2.5 py-1 transition hover:bg-[#E8F4FA]/90 active:scale-[0.98]"
            >
              <img
                src={mrantiLogo}
                alt="MRANTI 30 Years"
                width={154}
                height={36}
                className="h-5 min-[375px]:h-7 sm:h-8 lg:h-9 w-auto block transition-transform group-hover:scale-[1.02]"
              />
            </button>

            <div className="hidden sm:flex items-center gap-2.5 min-w-0">
              <span aria-hidden="true" className="h-6 w-px bg-[#D3E3ED] shrink-0" />
              <div className="flex items-baseline gap-1.5 truncate">
                <span className="font-[var(--font-display)] text-[15px] font-extrabold tracking-wide text-[#00737D]">
                  KL3
                </span>
                <span className="text-[13px] font-semibold text-[#52667E] truncate">
                  {copy.guideSubtitle}
                </span>
              </div>
            </div>
          </div>

          {/* Unified Light Capsule Control Deck */}
          <div className="inline-flex min-h-[44px] items-center gap-1 sm:gap-1.5 rounded-full border border-[#D3E3ED] bg-white/95 p-1 shadow-[0_6px_16px_-10px_rgba(9,35,84,0.18)] shrink-0">
            <LanguageToggle />
            <span aria-hidden="true" className="h-5 w-px bg-[#D3E3ED] mx-0.5" />
            <AudioControls />
          </div>
        </div>

        <ProgressBar
          currentSceneId={state.sceneId}
          visitedScenes={state.visitedScenes}
          completedScenes={state.completedScenes}
          locale={state.locale}
          onSelectScene={handleSelectScene}
        />
      </header>

      <main
        id="main-stage"
        tabIndex={-1}
        className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col overflow-x-clip px-4 py-4 sm:py-6 outline-none"
      >
        <div ref={stageRef} className="my-auto w-full">
          {children}
        </div>
      </main>

      <footer className="relative z-10 border-t border-[#D3E3ED] bg-white/85 backdrop-blur-sm px-3 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <ul
          aria-label={copy.taglineAria}
          className="mx-auto flex max-w-5xl flex-nowrap items-center justify-center gap-x-2 sm:gap-x-3.5 font-[var(--font-display)] text-[9.5px] sm:text-xs font-bold tracking-[0.05em] sm:tracking-[0.16em] text-[#092354]"
        >
          <li className="whitespace-nowrap">WIN TOGETHER</li>
          <li aria-hidden="true" className="h-2.5 sm:h-3 w-px shrink-0 bg-[#007D87]/60" />
          <li className="whitespace-nowrap">BE THE CHANGE</li>
          <li aria-hidden="true" className="h-2.5 sm:h-3 w-px shrink-0 bg-[#007D87]/60" />
          <li className="whitespace-nowrap">ACCELERATE IMPACT</li>
        </ul>
      </footer>
    </div>
  );
}
