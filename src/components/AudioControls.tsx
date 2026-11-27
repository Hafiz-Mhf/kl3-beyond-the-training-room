import { Music, Volume2, VolumeX } from 'lucide-react';
import { useExperience } from '../state/ExperienceContext';
import { playSfx } from '../audio/audioEngine';
import { getCopy } from '../content/i18n';

export function AudioControls() {
  const { state, dispatch } = useExperience();
  const { sfxEnabled, musicEnabled, musicAvailable } = state.audio;
  const copy = getCopy(state.locale).shell;

  const toggleSfx = () => {
    const next = !sfxEnabled;
    dispatch({ type: 'SET_AUDIO', payload: { sfxEnabled: next } });
    if (next) playSfx('click', true);
  };

  const toggleMusic = () => {
    if (!musicAvailable) return;
    dispatch({ type: 'SET_AUDIO', payload: { musicEnabled: !musicEnabled } });
  };

  return (
    <div className="flex items-center gap-1" aria-label="Audio controls">
      <button
        type="button"
        onClick={toggleSfx}
        aria-pressed={sfxEnabled}
        aria-label={sfxEnabled ? copy.sfxMuteAria : copy.sfxEnableAria}
        className={`inline-flex min-h-[44px] min-w-[36px] sm:min-w-[44px] items-center justify-center gap-1.5 rounded-[10px] px-2 sm:px-2.5 text-xs font-semibold transition ${
          sfxEnabled
            ? 'bg-[#E0F7FA] text-[#005F67] ring-1 ring-[#38D5E5]/60'
            : 'text-[#52667E] hover:bg-[#E8F4FA] hover:text-[#092354]'
        }`}
      >
        {sfxEnabled ? (
          <Volume2 className="h-4 w-4 text-[#007D87]" aria-hidden="true" />
        ) : (
          <VolumeX className="h-4 w-4" aria-hidden="true" />
        )}
        <span className="hidden md:inline">{copy.sfxLabel}</span>
      </button>

      <button
        type="button"
        onClick={toggleMusic}
        disabled={!musicAvailable}
        aria-pressed={musicEnabled}
        aria-label={musicAvailable ? copy.musicToggleAria : copy.musicUnavailableAria}
        title={musicAvailable ? copy.musicToggleAria : copy.musicUnavailableTitle}
        className="inline-flex min-h-[44px] min-w-[36px] sm:min-w-[44px] items-center justify-center gap-1.5 rounded-[10px] px-2 sm:px-2.5 text-xs font-semibold text-[#52667E] disabled:cursor-not-allowed disabled:opacity-45"
      >
        <Music className="h-4 w-4" aria-hidden="true" />
        <span className="hidden md:inline">{copy.musicLabel}</span>
      </button>
    </div>
  );
}
