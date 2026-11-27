import { ALL_SCENES } from '../content/scenes';
import { getCopy } from '../content/i18n';
import type { Locale, SceneId } from '../state/experienceTypes';

interface ProgressBarProps {
  currentSceneId: SceneId;
  locale: Locale;
}

export function ProgressBar({ currentSceneId, locale }: ProgressBarProps) {
  const copy = getCopy(locale);
  const currentIndex = ALL_SCENES.findIndex((s) => s.id === currentSceneId);
  const currentScene = ALL_SCENES[currentIndex];
  const currentMeta = currentScene ? copy.scenesMeta[currentScene.id] : undefined;

  return (
    <nav aria-label={copy.shell.progressNavLabel} className="w-full max-w-5xl mx-auto px-3 sm:px-4 pt-1 pb-2.5">
      <div className="mb-1.5 flex items-center justify-between text-[11px] font-medium sm:hidden">
        <span className="tabular-nums-ui font-semibold text-[#22D3EE]">
          {copy.shell.stepOf(currentScene?.stepNumber ?? 1, ALL_SCENES.length)}
        </span>
        <span className="text-[#CBD5E1] truncate">{currentMeta?.title}</span>
      </div>

      <ol className="grid grid-cols-8 gap-1.5 sm:gap-2">
        {ALL_SCENES.map((scene, idx) => {
          const isComplete = idx < currentIndex;
          const isCurrent = idx === currentIndex;
          const meta = copy.scenesMeta[scene.id];
          return (
            <li
              key={scene.id}
              aria-current={isCurrent ? 'step' : undefined}
              className="flex flex-col gap-1"
            >
              <div
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  isCurrent
                    ? 'bg-[#22D3EE] shadow-[0_0_10px_rgba(34,211,238,0.75)]'
                    : isComplete
                      ? 'bg-[#2563EB]'
                      : 'bg-white/12'
                }`}
              />
              <span
                className={`hidden sm:block text-[11px] font-medium truncate transition-colors ${
                  isCurrent ? 'text-[#22D3EE] font-semibold' : 'text-[#94AECB]'
                }`}
              >
                {scene.stepNumber}. {meta.shortLabel}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
