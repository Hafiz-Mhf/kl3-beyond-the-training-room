import { Check } from 'lucide-react';
import { ALL_SCENES } from '../content/scenes';
import { getCopy } from '../content/i18n';
import type { Locale, SceneId } from '../state/experienceTypes';

interface ProgressBarProps {
  currentSceneId: SceneId;
  locale: Locale;
}

export function ProgressBar({ currentSceneId, locale }: ProgressBarProps) {
  const copy = getCopy(locale);
  const rawIndex = ALL_SCENES.findIndex((s) => s.id === currentSceneId);
  const currentIndex = rawIndex >= 0 ? rawIndex : 0;
  const currentScene = ALL_SCENES[currentIndex];
  const currentMeta = currentScene ? copy.scenesMeta[currentScene.id] : undefined;
  const progressPct = (currentIndex / (ALL_SCENES.length - 1)) * 100;

  return (
    <nav
      aria-label={copy.shell.progressNavLabel}
      className="w-full max-w-5xl mx-auto overflow-x-clip px-3 sm:px-4 pt-1 pb-3"
    >
      {/* Mobile Header Row */}
      <div className="mb-2 flex items-center justify-between gap-2 text-[11px] font-medium sm:hidden">
        <span className="tabular-nums-ui font-semibold text-[#22D3EE] shrink-0">
          {copy.shell.stepOf(currentScene?.stepNumber ?? 1, ALL_SCENES.length)}
        </span>
        <span className="text-[#E2E8F0] truncate">{currentMeta?.title}</span>
      </div>

      {/* Connected Journey Metro Rail (Display-only) */}
      <div className="relative">
        {/* Continuous horizontal track centered through the 8 milestone nodes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[7px] sm:top-[11px] left-[6.25%] right-[6.25%] h-[2px] rounded-full bg-white/12 overflow-hidden"
        >
          <div
            className="relative h-full rounded-full bg-gradient-to-r from-[#2563EB] via-[#38BDF8] to-[#22D3EE] transition-[width] duration-500 ease-out"
            style={{ width: `${progressPct}%` }}
          >
            {currentIndex > 0 && (
              <div className="animate-pulse-sweep h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-white/75 to-transparent" />
            )}
          </div>
        </div>

        <ol className="relative z-10 grid grid-cols-8">
          {ALL_SCENES.map((scene, idx) => {
            const isComplete = idx < currentIndex;
            const isCurrent = idx === currentIndex;
            const meta = copy.scenesMeta[scene.id];

            return (
              <li
                key={scene.id}
                aria-current={isCurrent ? 'step' : undefined}
                className="relative flex flex-col items-center gap-1.5 min-w-0 px-0.5"
              >
                {/* Milestone Node */}
                <span
                  aria-hidden="true"
                  className={`tabular-nums-ui inline-flex items-center justify-center rounded-full transition-all duration-300 ${
                    isCurrent
                      ? 'h-4 w-4 sm:h-6 sm:w-6 bg-[#06112E] border-2 border-[#22D3EE] text-[#67E8F9] ring-[3px] ring-[#22D3EE]/25 shadow-[0_4px_12px_-2px_rgba(34,211,238,0.55)] text-[10px] font-bold'
                      : isComplete
                        ? 'h-4 w-4 sm:h-6 sm:w-6 bg-[#2563EB] border border-[#60A5FA]/80 text-white shadow-[0_3px_10px_-2px_rgba(37,99,235,0.65)]'
                        : 'h-3.5 w-3.5 sm:h-6 sm:w-6 mt-[1px] sm:mt-0 bg-[#071535] border border-white/20 text-[#94AECB] text-[10px] font-semibold'
                  }`}
                >
                  {isComplete ? (
                    <Check
                      className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5 stroke-[2.75]"
                      aria-hidden="true"
                    />
                  ) : isCurrent ? (
                    <>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE] sm:hidden" />
                      <span className="hidden sm:inline">{scene.stepNumber}</span>
                    </>
                  ) : (
                    <span className="hidden sm:inline">{scene.stepNumber}</span>
                  )}
                </span>

                {/* Desktop Step Label */}
                <span
                  className={`hidden sm:block max-w-full truncate text-center text-[11px] leading-tight transition-colors ${
                    isCurrent
                      ? 'font-bold text-[#22D3EE]'
                      : isComplete
                        ? 'font-medium text-[#CBD5E1]'
                        : 'font-medium text-[#94AECB]'
                  }`}
                >
                  {meta.shortLabel}
                </span>

                {/* Screen-reader full step name on mobile */}
                <span className="sr-only sm:hidden">
                  {scene.stepNumber}. {meta.shortLabel}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
