import { useExperience } from '../state/ExperienceContext';
import { playSfx } from '../audio/audioEngine';
import type { Locale } from '../state/experienceTypes';

export function LanguageToggle() {
  const { state, dispatch } = useExperience();

  const selectLocale = (next: Locale) => {
    if (state.locale === next) return;
    playSfx('select', state.audio.sfxEnabled);
    dispatch({ type: 'SET_LOCALE', payload: next });
  };

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className="inline-flex items-center rounded-xl bg-[#050E26]/90 p-0.5"
    >
      <button
        type="button"
        onClick={() => selectLocale('en')}
        aria-pressed={state.locale === 'en'}
        aria-label="Switch to English"
        className={`min-h-[44px] rounded-[9px] px-2 sm:px-3 text-[11px] font-bold tracking-wider transition ${
          state.locale === 'en'
            ? 'bg-[#2563EB] text-white shadow-[0_2px_10px_-2px_rgba(37,99,235,0.75)]'
            : 'text-[#A8BDD9] hover:text-[#F8FAFC]'
        }`}
      >
        ENG
      </button>
      <button
        type="button"
        onClick={() => selectLocale('ms')}
        aria-pressed={state.locale === 'ms'}
        aria-label="Tukar ke Bahasa Melayu"
        className={`min-h-[44px] rounded-[9px] px-2 sm:px-3 text-[11px] font-bold tracking-wider transition ${
          state.locale === 'ms'
            ? 'bg-[#2563EB] text-white shadow-[0_2px_10px_-2px_rgba(37,99,235,0.75)]'
            : 'text-[#A8BDD9] hover:text-[#F8FAFC]'
        }`}
      >
        BM
      </button>
    </div>
  );
}
