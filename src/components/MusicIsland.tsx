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

  const isActive = musicEnabled && musicVolume > 0;
  const progressRatio =
    playback.duration > 0 ? Math.min(1, Math.max(0, playback.currentTime / playback.duration)) : 0;
  const volumePct = Math.round(musicVolume * 100);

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
    const nextEnabled = nextVol > 0 ? true : false;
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
      {/* Collapsed Header-Anchored Deep Navy Dynamic Island Pill */}
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        aria-controls="music-island-panel"
        aria-label={`${copy.musicIslandAria}: ${activeTrack.title}`}
        title={`${activeTrack.title} — ${activeTrack.artist} (${volumePct}%)`}
        className={`group inline-flex min-h-[44px] items-center gap-1 min-[375px]:gap-1.5 sm:gap-2 rounded-full border px-2 min-[375px]:px-2.5 sm:px-3 py-1.5 text-xs font-semibold transition-all duration-200 active:scale-[0.97] ${
          expanded
            ? 'border-[#38D5E5] bg-[#092354] text-white shadow-[0_8px_20px_-6px_rgba(9,35,84,0.52)]'
            : 'border-[#1B3A73] bg-[#092354] text-white shadow-[0_6px_16px_-6px_rgba(9,35,84,0.42)] hover:border-[#38D5E5]/75 hover:bg-[#0D2C66]'
        }`}
      >
        {/* Living Aqua Equalizer Bars */}
        <span
          aria-hidden="true"
          className="inline-flex h-3.5 w-3.5 items-end justify-center gap-[2px] shrink-0"
        >
          <span
            className={`w-[2.5px] rounded-full bg-[#38D5E5] origin-bottom ${
              isActive ? 'h-3.5 animate-eq-1' : 'h-1.5 opacity-55'
            }`}
          />
          <span
            className={`w-[2.5px] rounded-full bg-[#38D5E5] origin-bottom ${
              isActive ? 'h-3.5 animate-eq-2' : 'h-2.5 opacity-55'
            }`}
          />
          <span
            className={`w-[2.5px] rounded-full bg-[#38D5E5] origin-bottom ${
              isActive ? 'h-3.5 animate-eq-3' : 'h-1.5 opacity-55'
            }`}
          />
        </span>

        {/* Compact Now-Playing Track Name on md+ */}
        <span className="hidden md:inline max-w-[108px] truncate text-[11px] font-semibold tracking-tight text-[#E8F4FA]">
          {activeTrack.title}
        </span>

        <ChevronDown
          aria-hidden="true"
          className={`h-3.5 w-3.5 shrink-0 text-[#9CC5DC] transition-transform duration-200 ${
            expanded ? 'rotate-180 text-[#38D5E5]' : 'group-hover:text-white'
          }`}
        />
      </button>

      {/* Expanded Dynamic Music Island Morphing Card */}
      {expanded && (
        <div
          id="music-island-panel"
          role="region"
          aria-label={copy.musicIslandRegionAria}
          className="animate-island-open fixed sm:absolute left-3 right-3 sm:left-auto sm:right-0 top-[76px] sm:top-[calc(100%+10px)] z-40 mx-auto sm:mx-0 w-auto max-w-[344px] sm:w-[336px] rounded-[26px] border border-[#234585] bg-[#092354] p-4 text-white shadow-[0_24px_56px_-14px_rgba(9,35,84,0.62)]"
        >
          {/* Top Track Identity Row */}
          <div className="flex items-center gap-3">
            <div
              aria-hidden="true"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#38D5E5]/35 bg-gradient-to-br from-[#007D87] to-[#0D3566]"
            >
              {isActive ? (
                <span className="inline-flex h-5 items-end gap-[3px]">
                  <span className="w-[3px] h-5 rounded-full bg-[#38D5E5] origin-bottom animate-eq-1" />
                  <span className="w-[3px] h-5 rounded-full bg-[#E8F4FA] origin-bottom animate-eq-2" />
                  <span className="w-[3px] h-5 rounded-full bg-[#38D5E5] origin-bottom animate-eq-3" />
                  <span className="w-[3px] h-5 rounded-full bg-[#B5B8F5] origin-bottom animate-eq-2" />
                </span>
              ) : (
                <Music className="h-5 w-5 text-[#9CC5DC]" />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="font-[var(--font-display)] truncate text-sm font-bold text-white leading-snug">
                  {activeTrack.title}
                </p>
                <span className="tabular-nums-ui shrink-0 rounded-full bg-[#133572] px-2 py-0.5 text-[10px] font-bold text-[#38D5E5]">
                  {trackIdx + 1}/{MUSIC_TRACKS.length}
                </span>
              </div>
              <p className="truncate text-xs text-[#9CC5DC]">{activeTrack.artist}</p>
            </div>

            <button
              type="button"
              onClick={() => setExpanded(false)}
              aria-label={copy.musicCloseAria}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#9CC5DC] transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Interactive Live Scrubber + Time */}
          <div className="mt-3.5 space-y-1.5">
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
                background: `linear-gradient(90deg, #007D87 0%, #38D5E5 ${Math.max(progressRatio * 100, isActive ? 4 : 0)}%, rgba(255,255,255,0.16) ${Math.max(progressRatio * 100, isActive ? 4 : 0)}%, rgba(255,255,255,0.16) 100%)`,
              }}
              className="island-seek-slider w-full"
            />
            <div className="tabular-nums-ui flex items-center justify-between text-[11px] font-medium text-[#9CC5DC]">
              <span>{formatTime(playback.currentTime)}</span>
              <span>{playback.duration > 0 ? formatTime(playback.duration) : '--:--'}</span>
            </div>
          </div>

          {/* Transport Controls */}
          <div className="mt-2.5 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => handleSwitchTrack(trackIdx - 1)}
              aria-label={copy.musicPrevAria}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#C8E4F3] transition hover:bg-white/10 hover:text-white active:scale-95"
            >
              <SkipBack className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleTogglePlay}
              aria-pressed={musicEnabled}
              aria-label={musicEnabled ? copy.musicMuteAria : copy.musicPlayAria}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#38D5E5] text-[#092354] shadow-[0_8px_22px_-6px_rgba(56,213,229,0.5)] transition hover:bg-[#5DE2EF] active:scale-95"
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
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#C8E4F3] transition hover:bg-white/10 hover:text-white active:scale-95"
            >
              <SkipForward className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Direct Track Switcher Pills */}
          <div className="mt-3.5 grid grid-cols-2 gap-1.5" role="group" aria-label={copy.musicPlaylistAria}>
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
                      ? 'border-[#38D5E5]/65 bg-[#123370] text-white'
                      : 'border-white/12 bg-white/5 text-[#A7CBE0] hover:border-white/30 hover:text-white'
                  }`}
                >
                  <span className="tabular-nums-ui text-[10px] font-bold text-[#38D5E5]">
                    0{idx + 1}
                  </span>
                  <span className="truncate">{track.title}</span>
                </button>
              );
            })}
          </div>

          {/* Volume Slider (30% default) */}
          <div className="mt-3 flex items-center gap-2.5 rounded-2xl bg-white/6 px-2.5 py-1.5">
            <button
              type="button"
              onClick={handleQuickMute}
              aria-label={isActive ? copy.musicMuteAria : copy.musicPlayAria}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#C8E4F3] transition hover:bg-white/10 hover:text-white"
            >
              {isActive ? (
                <Volume2 className="h-4 w-4 text-[#38D5E5]" aria-hidden="true" />
              ) : (
                <VolumeX className="h-4 w-4 text-[#9CC5DC]" aria-hidden="true" />
              )}
            </button>

            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={musicEnabled ? volumePct : 0}
              aria-label={copy.musicVolumeAria}
              onChange={(e) => handleVolumeChange(Number(e.target.value))}
              className="island-volume-slider flex-1"
            />

            <span className="tabular-nums-ui w-9 shrink-0 text-right text-[11px] font-semibold text-[#C8E4F3]">
              {musicEnabled ? `${volumePct}%` : '0%'}
            </span>
          </div>

          {/* Discreet NCS Credit */}
          <p className="mt-2.5 text-center text-[10.5px] text-[#9CC5DC]">
            {activeTrack.provider} ·{' '}
            <a
              href={activeTrack.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#38D5E5] underline underline-offset-2 hover:text-white"
            >
              {activeTrack.shortUrl}
            </a>
          </p>
        </div>
      )}
    </div>
  );
}

