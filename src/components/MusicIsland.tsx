import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Music,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useExperience } from '../state/ExperienceContext';
import {
  DEFAULT_MUSIC_VOLUME,
  MUSIC_TRACKS,
  getMusicPlaybackSnapshot,
  normalizeTrackIndex,
  seekBackgroundMusic,
  subscribeMusicPlayback,
  syncBackgroundMusic,
  type MusicPlaybackSnapshot,
} from '../audio/audioEngine';
import { getCopy } from '../content/i18n';

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return '0:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function MusicIsland() {
  const { state, dispatch } = useExperience();
  const { musicEnabled, musicAvailable, musicVolume, musicTrackIndex } = state.audio;
  const copy = getCopy(state.locale).shell;

  const [expanded, setExpanded] = useState(false);
  const [playback, setPlayback] = useState<MusicPlaybackSnapshot>(getMusicPlaybackSnapshot);
  const lastNonZeroVolumeRef = useRef(musicVolume > 0 ? musicVolume : DEFAULT_MUSIC_VOLUME);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const trackIdx = normalizeTrackIndex(musicTrackIndex);
  const activeTrack = MUSIC_TRACKS[trackIdx] ?? MUSIC_TRACKS[0]!;

  useEffect(() => {
    return subscribeMusicPlayback(setPlayback);
  }, []);

  useEffect(() => {
    if (!expanded) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setExpanded(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setExpanded(false);
        triggerRef.current?.focus();
      }
    };

    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [expanded]);

  if (!musicAvailable) return null;

  const isAudioOn = musicEnabled && musicVolume > 0;
  const isActuallyPlaying = isAudioOn && playback.isPlaying;
  const progressRatio =
    playback.duration > 0 ? Math.min(1, Math.max(0, playback.currentTime / playback.duration)) : 0;
  const volumePct = Math.round(musicVolume * 100);

  const closePanel = () => {
    setExpanded(false);
    triggerRef.current?.focus();
  };

  const handleTogglePlay = () => {
    const nextEnabled = !musicEnabled;
    const nextVol =
      nextEnabled && musicVolume === 0 ? lastNonZeroVolumeRef.current || DEFAULT_MUSIC_VOLUME : musicVolume;
    syncBackgroundMusic(nextEnabled, trackIdx, nextVol);
    dispatch({
      type: 'SET_AUDIO',
      payload: { musicEnabled: nextEnabled, musicVolume: nextVol },
    });
  };

  const handleSwitchTrack = (nextIdx: number) => {
    const normalized = normalizeTrackIndex(nextIdx);
    const nextVol = musicVolume === 0 ? lastNonZeroVolumeRef.current || DEFAULT_MUSIC_VOLUME : musicVolume;
    syncBackgroundMusic(true, normalized, nextVol);
    dispatch({
      type: 'SET_AUDIO',
      payload: { musicTrackIndex: normalized, musicEnabled: true, musicVolume: nextVol },
    });
  };

  const handleVolumeChange = (nextPct: number) => {
    const nextVol = Math.min(1, Math.max(0, nextPct / 100));
    if (nextVol > 0) {
      lastNonZeroVolumeRef.current = nextVol;
    }
    const nextEnabled = nextVol > 0;
    syncBackgroundMusic(nextEnabled, trackIdx, nextVol);
    dispatch({
      type: 'SET_AUDIO',
      payload: { musicVolume: nextVol, musicEnabled: nextEnabled },
    });
  };

  const handleQuickMute = () => {
    if (musicEnabled && musicVolume > 0) {
      lastNonZeroVolumeRef.current = musicVolume;
      syncBackgroundMusic(false, trackIdx, musicVolume);
      dispatch({ type: 'SET_AUDIO', payload: { musicEnabled: false } });
    } else {
      const restoreVol = lastNonZeroVolumeRef.current || DEFAULT_MUSIC_VOLUME;
      syncBackgroundMusic(true, trackIdx, restoreVol);
      dispatch({ type: 'SET_AUDIO', payload: { musicEnabled: true, musicVolume: restoreVol } });
    }
  };

  return (
    <div ref={containerRef} data-music-island="true" className="relative">
      {/* Quiet Light-Theme Header Pill (Opt-in Music Control) */}
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        aria-controls="music-island-panel"
        aria-label={`${copy.musicIslandAria}: ${activeTrack.title}`}
        title={`${copy.musicLabel}: ${activeTrack.title} (${isAudioOn ? `${volumePct}%` : copy.musicOffLabel})`}
        className={`group inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1 min-[375px]:gap-1.5 rounded-full border px-2 min-[375px]:px-2.5 sm:px-3 py-1.5 text-xs font-semibold transition-all duration-200 active:scale-[0.97] ${
          isAudioOn
            ? 'border-[#007D87] bg-[#E8F7F9] text-[#005B63] shadow-[0_4px_12px_-6px_rgba(0,125,135,0.35)] hover:bg-[#DCF3F6]'
            : expanded
              ? 'border-[#007D87]/65 bg-[#E8F4FA] text-[#092354]'
              : 'border-[#C1D7E6] bg-[#F4F9FD] text-[#092354] hover:border-[#007D87]/55 hover:bg-[#E8F4FA]'
        }`}
      >
        {isActuallyPlaying ? (
          <span
            aria-hidden="true"
            className="inline-flex h-3.5 w-3.5 items-end justify-center gap-[2px] shrink-0"
          >
            <span className="w-[2.5px] h-3.5 rounded-full bg-[#007D87] origin-bottom animate-eq-1" />
            <span className="w-[2.5px] h-3.5 rounded-full bg-[#007D87] origin-bottom animate-eq-2" />
            <span className="w-[2.5px] h-3.5 rounded-full bg-[#007D87] origin-bottom animate-eq-3" />
          </span>
        ) : (
          <Music
            aria-hidden="true"
            className={`h-4 w-4 shrink-0 ${isAudioOn ? 'text-[#007D87]' : 'text-[#52667E] group-hover:text-[#007D87]'}`}
          />
        )}

        <span className="hidden md:inline max-w-[104px] truncate text-xs font-semibold tracking-tight">
          {isAudioOn ? activeTrack.title : copy.musicLabel}
        </span>

        <ChevronDown
          aria-hidden="true"
          className={`h-3.5 w-3.5 shrink-0 text-[#52667E] transition-transform duration-200 ${
            expanded ? 'rotate-180 text-[#007D87]' : 'group-hover:text-[#092354]'
          }`}
        />
      </button>

      {/* Expanded Light-Theme Music Popover Card */}
      {expanded && (
        <div
          id="music-island-panel"
          role="region"
          aria-label={copy.musicIslandRegionAria}
          className="animate-island-open fixed sm:absolute left-3 right-3 sm:left-auto sm:right-0 top-[70px] sm:top-[calc(100%+10px)] z-40 mx-auto sm:mx-0 w-auto max-w-[344px] sm:w-[336px] rounded-[24px] border border-[#C1D7E6] bg-white p-4 text-[#092354] shadow-[0_22px_50px_-14px_rgba(9,35,84,0.24)]"
        >
          {/* Top Track Identity Row */}
          <div className="flex items-center gap-3">
            <div
              aria-hidden="true"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#B9DCEB] bg-[#E8F4FA] text-[#007D87]"
            >
              {isActuallyPlaying ? (
                <span className="inline-flex h-5 items-end gap-[3px]">
                  <span className="w-[3px] h-5 rounded-full bg-[#007D87] origin-bottom animate-eq-1" />
                  <span className="w-[3px] h-5 rounded-full bg-[#1CA7B5] origin-bottom animate-eq-2" />
                  <span className="w-[3px] h-5 rounded-full bg-[#007D87] origin-bottom animate-eq-3" />
                  <span className="w-[3px] h-5 rounded-full bg-[#1CA7B5] origin-bottom animate-eq-2" />
                </span>
              ) : (
                <Music className="h-5 w-5" />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="font-[var(--font-display)] truncate text-sm font-bold text-[#092354] leading-snug">
                  {activeTrack.title}
                </p>
                <span className="tabular-nums-ui shrink-0 rounded-full bg-[#E8F4FA] px-2 py-0.5 text-[10px] font-bold text-[#006B74]">
                  {trackIdx + 1}/{MUSIC_TRACKS.length}
                </span>
              </div>
              <p className="truncate text-xs text-[#52667E]">{activeTrack.artist}</p>
            </div>

            <button
              type="button"
              onClick={closePanel}
              aria-label={copy.musicCloseAria}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#52667E] transition hover:bg-[#E8F4FA] hover:text-[#092354]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Interactive Live Scrubber + Time */}
          <div className="mt-3 space-y-1">
            <div className="flex items-center py-2">
              <input
                type="range"
                min={0}
                max={1000}
                step={5}
                value={Math.round(progressRatio * 1000)}
                disabled={playback.duration <= 0}
                aria-label={copy.musicSeekAria}
                aria-valuetext={`${formatTime(playback.currentTime)} / ${playback.duration > 0 ? formatTime(playback.duration) : '0:00'}`}
                onChange={(e) => seekBackgroundMusic(Number(e.target.value) / 1000)}
                style={{
                  background: `linear-gradient(90deg, #007D87 0%, #1CA7B5 ${Math.max(progressRatio * 100, isAudioOn ? 4 : 0)}%, #D3E3ED ${Math.max(progressRatio * 100, isAudioOn ? 4 : 0)}%, #D3E3ED 100%)`,
                }}
                className="island-seek-slider w-full"
              />
            </div>
            <div className="tabular-nums-ui flex items-center justify-between text-[11px] font-medium text-[#52667E]">
              <span>{formatTime(playback.currentTime)}</span>
              <span>{playback.duration > 0 ? formatTime(playback.duration) : '--:--'}</span>
            </div>
          </div>

          {/* Transport Controls */}
          <div className="mt-2 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => handleSwitchTrack(trackIdx - 1)}
              aria-label={copy.musicPrevAria}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#52667E] transition hover:bg-[#E8F4FA] hover:text-[#092354] active:scale-95"
            >
              <SkipBack className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleTogglePlay}
              aria-pressed={musicEnabled}
              aria-label={musicEnabled ? copy.musicMuteAria : copy.musicPlayAria}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#007D87] text-white shadow-[0_8px_20px_-6px_rgba(0,125,135,0.45)] transition hover:bg-[#00646C] active:scale-95"
            >
              {musicEnabled ? (
                <Pause className="h-5 w-5 fill-current" aria-hidden="true" />
              ) : (
                <Play className="h-5 w-5 fill-current translate-x-[1px]" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => handleSwitchTrack(trackIdx + 1)}
              aria-label={copy.musicNextAria}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#52667E] transition hover:bg-[#E8F4FA] hover:text-[#092354] active:scale-95"
            >
              <SkipForward className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Direct Track Switcher Pills */}
          <div className="mt-3 grid grid-cols-2 gap-1.5" role="group" aria-label={copy.musicPlaylistAria}>
            {MUSIC_TRACKS.map((track, idx) => {
              const selected = idx === trackIdx;
              return (
                <button
                  key={track.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => handleSwitchTrack(idx)}
                  className={`flex min-h-[44px] items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-left text-[11px] font-semibold transition ${
                    selected
                      ? 'border-[#007D87] bg-[#E8F7F9] text-[#092354]'
                      : 'border-[#D3E3ED] bg-[#F8FCFF] text-[#52667E] hover:border-[#007D87]/50 hover:text-[#092354]'
                  }`}
                >
                  <span className="tabular-nums-ui text-[10px] font-bold text-[#006B74]">
                    0{idx + 1}
                  </span>
                  <span className="truncate">{track.title}</span>
                </button>
              );
            })}
          </div>

          {/* Volume Slider (30% default when turned on) */}
          <div className="mt-3 flex items-center gap-2 rounded-2xl border border-[#E2EEF5] bg-[#F4F9FD] px-2 py-1">
            <button
              type="button"
              onClick={handleQuickMute}
              aria-label={isAudioOn ? copy.musicMuteAria : copy.musicPlayAria}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#52667E] transition hover:bg-[#E8F4FA] hover:text-[#092354]"
            >
              {isAudioOn ? (
                <Volume2 className="h-4 w-4 text-[#007D87]" aria-hidden="true" />
              ) : (
                <VolumeX className="h-4 w-4 text-[#52667E]" aria-hidden="true" />
              )}
            </button>

            <div className="flex flex-1 items-center py-2">
              <input
                type="range"
                min={0}
                max={100}
                step={1}
                value={musicEnabled ? volumePct : 0}
                aria-label={copy.musicVolumeAria}
                onChange={(e) => handleVolumeChange(Number(e.target.value))}
                className="island-volume-slider w-full"
              />
            </div>

            <span className="tabular-nums-ui w-9 shrink-0 text-right text-[11px] font-semibold text-[#52667E]">
              {musicEnabled ? `${volumePct}%` : '0%'}
            </span>
          </div>

          {/* Discreet NCS Credit */}
          <p className="mt-2.5 text-center text-[10.5px] text-[#52667E]">
            {activeTrack.provider} ·{' '}
            <a
              href={activeTrack.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#006B74] underline underline-offset-2 hover:text-[#00555D]"
            >
              {activeTrack.shortUrl}
            </a>
          </p>
        </div>
      )}
    </div>
  );
}
