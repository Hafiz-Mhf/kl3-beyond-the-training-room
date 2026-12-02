import { useRef } from 'react';
import { Check } from 'lucide-react';
import { ACTIVE_SCENES, getRailInsetPercent } from '../content/scenes';
import { getCopy } from '../content/i18n';
import { MetroRailwayTrack } from './MetroRailwayTrack';
import { MetroTrain } from './MetroTrain';
import type { Locale, SceneId } from '../state/experienceTypes';

interface ProgressBarProps {
  currentSceneId: SceneId;
  visitedScenes?: readonly SceneId[];
  completedScenes?: readonly SceneId[];
  locale: Locale;
  onSelectScene?: (sceneId: SceneId) => void;
}

export function ProgressBar({
  currentSceneId,
  visitedScenes = [currentSceneId],
  completedScenes = [],
  locale,
  onSelectScene,
}: ProgressBarProps) {
  const copy = getCopy(locale);
  const rawIndex = ACTIVE_SCENES.findIndex((s) => s.id === currentSceneId);
  const currentIndex = rawIndex >= 0 ? rawIndex : 0;
  const currentScene = ACTIVE_SCENES[currentIndex];
  const currentMeta = currentScene ? copy.scenesMeta[currentScene.id] : undefined;
  const railClipRectRef = useRef<SVGRectElement>(null);
  const railInset = getRailInsetPercent(ACTIVE_SCENES.length);
  const initialWidthPct = `${(currentIndex / Math.max(1, ACTIVE_SCENES.length - 1)) * 100}%`;

  return (
    <nav
      aria-label={copy.shell.progressNavLabel}
      className="w-full max-w-5xl mx-auto overflow-x-clip px-3 sm:px-4 pt-0.5 pb-1 sm:pb-1.5"
    >
      {/* Mobile Progress Row (decoupled from main page heading) */}
      <div className="mb-0.5 flex items-center justify-between gap-2 text-[11px] font-medium sm:hidden">
        <span className="tabular-nums-ui font-bold text-[#00737D] shrink-0">
          {copy.shell.stepOf(currentScene?.stepNumber ?? 1, ACTIVE_SCENES.length)}
        </span>
        <span className="text-[11px] font-bold text-[#52667E] truncate">
          {currentMeta?.shortLabel}
        </span>
      </div>

      {/* MRANTI Express Train Aligned to Shared Railway Geometry */}
      <MetroTrain
        currentIndex={currentIndex}
        totalStations={ACTIVE_SCENES.length}
        railClipRectRef={railClipRectRef}
      />

      <div className="relative">
        {/* Minimalist Responsive SVG Double-Rail & Sleepers Track */}
        <MetroRailwayTrack
          railInset={railInset}
          initialWidthPct={initialWidthPct}
          railClipRectRef={railClipRectRef}
        />

        <ol
          style={{ gridTemplateColumns: `repeat(${ACTIVE_SCENES.length}, minmax(0, 1fr))` }}
          className="relative z-10 grid"
        >
          {ACTIVE_SCENES.map((scene) => {
            const isCurrent = scene.id === currentSceneId;
            const isComplete = completedScenes.includes(scene.id);
            const isVisited = visitedScenes.includes(scene.id);
            const stationState = isCurrent
              ? 'current'
              : isComplete
                ? 'completed'
                : isVisited
                  ? 'visited'
                  : 'upcoming';
            const meta = copy.scenesMeta[scene.id];

            return (
              <li
                key={scene.id}
                data-station-state={stationState}
                className="relative flex flex-col items-center min-w-0 px-0.5"
              >
                <button
                  type="button"
                  aria-current={isCurrent ? 'step' : undefined}
                  onClick={() => onSelectScene?.(scene.id)}
                  className="group flex min-h-[44px] w-full flex-col items-center justify-center sm:justify-start gap-1 rounded-xl sm:pt-1 pb-0.5 transition focus-visible:outline-2 focus-visible:outline-[#007D87]"
                >
                  <span
                    className={`tabular-nums-ui inline-flex items-center justify-center rounded-full transition-all duration-200 ${
                      isCurrent
                        ? 'h-4 w-4 sm:h-6 sm:w-6 bg-white border-2 border-[#007D87] text-[#00737D] ring-[3px] ring-[#38D5E5]/35 shadow-[0_4px_12px_-3px_rgba(0,125,135,0.38)] text-[10px] font-extrabold'
                        : isComplete
                          ? 'h-4 w-4 sm:h-6 sm:w-6 bg-[#007D87] border border-[#00646C] text-white shadow-[0_3px_10px_-2px_rgba(0,125,135,0.45)] group-hover:scale-110 group-hover:bg-[#00646C]'
                          : isVisited
                            ? 'h-4 w-4 sm:h-6 sm:w-6 bg-[#EDF9FB] border-2 border-[#5FA8B0] text-[#006B74] text-[10px] font-bold group-hover:scale-110 group-hover:border-[#007D87]'
                            : 'h-3.5 w-3.5 sm:h-6 sm:w-6 mt-[1px] sm:mt-0 bg-white border border-[#B3CAD5] text-[#52667E] text-[10px] font-semibold group-hover:scale-110 group-hover:border-[#007D87] group-hover:text-[#00737D]'
                    }`}
                  >
                    {isComplete && !isCurrent ? (
                      <>
                        <Check
                          className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5 stroke-[2.75]"
                          aria-hidden="true"
                        />
                        <span className="sr-only">{scene.stepNumber}</span>
                      </>
                    ) : isCurrent ? (
                      <>
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[#007D87] sm:hidden"
                        />
                        <span className="sr-only sm:not-sr-only">{scene.stepNumber}</span>
                      </>
                    ) : (
                      <span className="sr-only sm:not-sr-only">{scene.stepNumber}</span>
                    )}
                  </span>{' '}
                  <span
                    title={meta.shortLabel}
                    className={`sr-only sm:not-sr-only sm:block max-w-full text-center text-[10.5px] lg:text-[11px] leading-[1.12] text-balance transition-colors ${
                      isCurrent
                        ? 'font-bold text-[#00737D]'
                        : isComplete
                          ? 'font-semibold text-[#092354] group-hover:text-[#00737D]'
                          : isVisited
                            ? 'font-semibold text-[#092354]/85 group-hover:text-[#00737D]'
                            : 'font-medium text-[#52667E] group-hover:text-[#092354]'
                    }`}
                  >
                    {meta.shortLabel}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
