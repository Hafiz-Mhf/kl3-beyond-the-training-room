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
            className="group inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/20 bg-[#0B1D45]/90 px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition hover:border-[#22D3EE]/70 hover:bg-[#102657] hover:text-[#22D3EE] active:scale-[0.98]"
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
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#22D3EE]/35 bg-[#0C214D]/95 px-3 py-2 text-xs font-medium text-[#67E8F9]">
              <ArrowUp className="h-3.5 w-3.5 shrink-0 text-[#22D3EE]" aria-hidden="true" />
              <span>{lockedHint}</span>
            </span>
          )}
          <button
            type="button"
            onClick={onPrimary}
            disabled={primaryDisabled}
            className="group btn-primary-depth inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1D4ED8] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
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
        <div className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#22D3EE]/45 bg-[#0E2454]/95 px-4 py-2 text-xs sm:text-sm font-semibold text-[#67E8F9]">
          <ArrowUp className="h-4 w-4 shrink-0 text-[#22D3EE]" aria-hidden="true" />
          <span>{lockedHint}</span>
        </div>
      ) : null}
    </div>
  );
}
