import { ArrowLeft, ArrowRight, ArrowUp, Lock, RotateCcw } from 'lucide-react';
import { useExperience } from '../state/ExperienceContext';
import { getCopy } from '../content/i18n';

interface NavigationBarProps {
  showBack: boolean;
  onBack: () => void;
  primaryLabel?: string;
  onPrimary?: () => void;
  primaryDisabled?: boolean;
  lockedHint?: string;
  isReplay?: boolean;
}

export function NavigationBar({
  showBack,
  onBack,
  primaryLabel,
  onPrimary,
  primaryDisabled = false,
  lockedHint,
  isReplay = false,
}: NavigationBarProps) {
  const { state } = useExperience();
  const backLabel = getCopy(state.locale).shell.back;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pt-4">
      <div>
        {showBack && (
          <button
            type="button"
            onClick={onBack}
            className="group inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#D3E3ED] bg-white px-4 py-2.5 text-sm font-semibold text-[#092354] shadow-[0_3px_10px_-4px_rgba(9,35,84,0.12)] transition hover:border-[#007D87] hover:bg-[#E8F4FA] hover:text-[#00646C] active:scale-[0.98]"
          >
            <ArrowLeft
              className="h-4 w-4 transition-transform group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            {backLabel}
          </button>
        )}
      </div>

      {primaryLabel && onPrimary ? (
        <div className="flex flex-wrap items-center justify-end gap-2.5">
          {primaryDisabled && lockedHint && (
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#007D87]/35 bg-[#E8F4FA] px-3 py-2 text-xs font-semibold text-[#092354]">
              <ArrowUp className="h-3.5 w-3.5 shrink-0 text-[#007D87]" aria-hidden="true" />
              <span>{lockedHint}</span>
            </span>
          )}
          <button
            type="button"
            onClick={onPrimary}
            disabled={primaryDisabled}
            className="group btn-primary-depth inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#007D87] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#00646C] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
          >
            {primaryDisabled ? (
              <Lock className="h-4 w-4" aria-hidden="true" />
            ) : (
              isReplay && <RotateCcw className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{primaryLabel}</span>
            {!isReplay && !primaryDisabled && (
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            )}
          </button>
        </div>
      ) : lockedHint ? (
        <div className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#007D87]/40 bg-[#E8F4FA] px-4 py-2 text-xs sm:text-sm font-semibold text-[#092354] shadow-[0_3px_10px_-4px_rgba(9,35,84,0.1)]">
          <ArrowUp className="h-4 w-4 shrink-0 text-[#007D87]" aria-hidden="true" />
          <span>{lockedHint}</span>
        </div>
      ) : null}
    </div>
  );
}
