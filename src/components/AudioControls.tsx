import { Volume2, VolumeX } from 'lucide-react';
import { useExperience } from '../state/ExperienceContext';
import { playSfx } from '../audio/audioEngine';
import { getCopy } from '../content/i18n';
import { MusicIsland } from './MusicIsland';

export function AudioControls() {
  const { state, dispatch } = useExperience();
  const { sfxEnabled } = state.audio;
  const copy = getCopy(state.locale).shell;

  const toggleSfx = () => {
    const next = !sfxEnabled;
    dispatch({ type: 'SET_AUDIO', payload: { sfxEnabled: next } });
    if (next) playSfx('click', true);
  };

  return (
    <div role="group" className="flex items-center gap-1" aria-label={copy.audioControlsAria}>
      <button
        type="button"
        onClick={toggleSfx}
        aria-pressed={sfxEnabled}
        aria-label={sfxEnabled ? copy.sfxMuteAria : copy.sfxEnableAria}
        className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-full px-2 sm:px-3 text-xs font-semibold transition ${
          sfxEnabled
            ? 'text-[#006B74] hover:bg-[#E8F4FA]'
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

      <MusicIsland />
    </div>
  );
}
