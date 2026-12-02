import { useExperience } from '../state/ExperienceContext';
import { playSfx } from '../audio/audioEngine';
import { getCopy } from '../content/i18n';
import type { Locale } from '../state/experienceTypes';

export function LanguageToggle() {
  const { state, dispatch } = useExperience();
  const copy = getCopy(state.locale).shell;

  const selectLocale = (next: Locale) => {
    if (state.locale === next) return;
    playSfx('select', state.audio.sfxEnabled);
    dispatch({ type: 'SET_LOCALE', payload: next });
  };

  return (
    <div
      role="group"
      aria-label={copy.languageSwitcherAria}
      className="inline-flex items-center rounded-full bg-[#E8F4FA] p-0.5"
    >
      <button
        type="button"
        onClick={() => selectLocale('en')}
        aria-pressed={state.locale === 'en'}
        aria-label="ENG — Switch to English"
        className={`min-h-[44px] min-w-[40px] min-[360px]:min-w-[44px] rounded-full px-2 min-[375px]:px-2.5 sm:px-3.5 text-[11px] font-bold tracking-wider transition ${
          state.locale === 'en'
            ? 'bg-[#007D87] text-white shadow-[0_4px_10px_-3px_rgba(0,125,135,0.5)]'
            : 'text-[#52667E] hover:text-[#092354]'
        }`}
      >
        ENG
      </button>
      <button
        type="button"
        onClick={() => selectLocale('ms')}
        aria-pressed={state.locale === 'ms'}
        aria-label="BM — Tukar ke Bahasa Melayu"
        className={`min-h-[44px] min-w-[40px] min-[360px]:min-w-[44px] rounded-full px-2 min-[375px]:px-2.5 sm:px-3.5 text-[11px] font-bold tracking-wider transition ${
          state.locale === 'ms'
            ? 'bg-[#007D87] text-white shadow-[0_4px_10px_-3px_rgba(0,125,135,0.5)]'
            : 'text-[#52667E] hover:text-[#092354]'
        }`}
      >
        BM
      </button>
    </div>
  );
}
