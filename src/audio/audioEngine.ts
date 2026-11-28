import lighthouseUrl from '../assets/audio/lighthouse-ncs.mp3';
import somebodyLikeMeUrl from '../assets/audio/somebody-like-me-ncs.mp3';

export type SfxKind =
  | 'click'
  | 'connect'
  | 'select'
  | 'complete'
  | 'warp'
  | 'spark'
  | 'nudge'
  | 'fanfare';

export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  provider: string;
  url: string;
  shortUrl: string;
  src: string;
}

export const MUSIC_TRACKS: readonly MusicTrack[] = [
  {
    id: 'lighthouse',
    title: 'Lighthouse',
    artist: 'JJD & Azertion (feat. PhiloSofie)',
    provider: 'NoCopyrightSounds',
    url: 'https://ncs.io/lighthouse',
    shortUrl: 'ncs.io/lighthouse',
    src: lighthouseUrl,
  },
  {
    id: 'somebody-like-me',
    title: 'Somebody Like Me',
    artist: 'JJD, Halvorsen, Division One (KR)',
    provider: 'NoCopyrightSounds',
    url: 'https://ncs.io/jjdsomebody',
    shortUrl: 'ncs.io/jjdsomebody',
    src: somebodyLikeMeUrl,
  },
] as const;

export const DEFAULT_MUSIC_VOLUME = 0.3;

export interface MusicPlaybackSnapshot {
  currentTime: number;
  duration: number;
  isPlaying: boolean;
}

type PlaybackListener = (snapshot: MusicPlaybackSnapshot) => void;
type TrackEndedListener = () => void;

let audioCtx: AudioContext | null = null;
let bgAudio: HTMLAudioElement | null = null;
let currentSrcIndex = -1;
let desiredMusicEnabled = false;
let desiredTrackIndex = 0;
let desiredMusicVolume = DEFAULT_MUSIC_VOLUME;
let unlockArmed = false;
let visibilityWired = false;
let pausedByVisibility = false;
let fadeRafId = 0;

const playbackListeners = new Set<PlaybackListener>();
const endedListeners = new Set<TrackEndedListener>();

function clampVolume(value: number): number {
  if (!Number.isFinite(value)) return DEFAULT_MUSIC_VOLUME;
  return Math.min(1, Math.max(0, value));
}

export function normalizeTrackIndex(index: number): number {
  if (!Number.isFinite(index) || MUSIC_TRACKS.length === 0) return 0;
  const mod = Math.trunc(index) % MUSIC_TRACKS.length;
  return mod < 0 ? mod + MUSIC_TRACKS.length : mod;
}

export function getMusicPlaybackSnapshot(): MusicPlaybackSnapshot {
  if (!bgAudio) {
    return { currentTime: 0, duration: 0, isPlaying: false };
  }
  return {
    currentTime: Number.isFinite(bgAudio.currentTime) ? bgAudio.currentTime : 0,
    duration: Number.isFinite(bgAudio.duration) ? bgAudio.duration : 0,
    isPlaying: !bgAudio.paused && !bgAudio.ended,
  };
}

function emitPlayback(): void {
  const snap = getMusicPlaybackSnapshot();
  for (const listener of playbackListeners) {
    listener(snap);
  }
}

export function subscribeMusicPlayback(listener: PlaybackListener): () => void {
  playbackListeners.add(listener);
  listener(getMusicPlaybackSnapshot());
  return () => {
    playbackListeners.delete(listener);
  };
}

export function subscribeTrackEnded(listener: TrackEndedListener): () => void {
  endedListeners.add(listener);
  return () => {
    endedListeners.delete(listener);
  };
}

function removeUnlockListeners(): void {
  if (!unlockArmed || typeof window === 'undefined') return;
  unlockArmed = false;
  window.removeEventListener('pointerdown', handleFirstInteraction, true);
  window.removeEventListener('keydown', handleFirstInteraction, true);
}

function handleFirstInteraction(event: Event): void {
  removeUnlockListeners();
  if (!desiredMusicEnabled) return;
  const target = event.target as HTMLElement | null;
  if (target?.closest?.('[data-music-island="true"]')) {
    return;
  }
  startBackgroundAudio();
}

function armUnlockListeners(): void {
  if (unlockArmed || typeof window === 'undefined') return;
  unlockArmed = true;
  window.addEventListener('pointerdown', handleFirstInteraction, { capture: true, passive: true });
  window.addEventListener('keydown', handleFirstInteraction, { capture: true, passive: true });
}

function cancelFade(): void {
  if (fadeRafId && typeof window !== 'undefined') {
    window.cancelAnimationFrame(fadeRafId);
    fadeRafId = 0;
  }
}

function fadeInVolume(audio: HTMLAudioElement, targetVolume: number, durationMs = 600): void {
  cancelFade();
  if (
    typeof window === 'undefined' ||
    targetVolume <= 0 ||
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  ) {
    audio.volume = targetVolume;
    return;
  }
  const start = window.performance.now();
  audio.volume = 0;
  const step = (now: number) => {
    const progress = Math.min(1, Math.max(0, (now - start) / durationMs));
    audio.volume = clampVolume(Number((targetVolume * progress).toFixed(4)));
    if (progress < 1 && !audio.paused && desiredMusicEnabled) {
      fadeRafId = window.requestAnimationFrame(step);
    } else {
      fadeRafId = 0;
      audio.volume = clampVolume(desiredMusicVolume);
    }
  };
  fadeRafId = window.requestAnimationFrame(step);
}

function handleVisibilityChange(): void {
  if (typeof document === 'undefined' || !bgAudio) return;
  if (document.visibilityState === 'hidden') {
    cancelFade();
    if (!bgAudio.paused || desiredMusicEnabled) {
      pausedByVisibility = desiredMusicEnabled;
      try {
        bgAudio.pause();
      } catch {
        // Ignore JSDOM pause stub errors
      }
      emitPlayback();
    }
  } else if (document.visibilityState === 'visible') {
    if (pausedByVisibility && desiredMusicEnabled) {
      pausedByVisibility = false;
      startBackgroundAudio(true);
    }
  }
}

function handlePageHide(): void {
  if (!bgAudio) return;
  cancelFade();
  if (!bgAudio.paused) {
    pausedByVisibility = desiredMusicEnabled;
    try {
      bgAudio.pause();
    } catch {
      // Ignore JSDOM pause stub errors
    }
    emitPlayback();
  }
}

function ensureVisibilityListeners(): void {
  if (visibilityWired || typeof document === 'undefined' || typeof window === 'undefined') return;
  visibilityWired = true;
  document.addEventListener('visibilitychange', handleVisibilityChange);
  window.addEventListener('pagehide', handlePageHide);
}

function getOrCreateBgAudio(): HTMLAudioElement | null {
  if (typeof window === 'undefined' || typeof Audio === 'undefined') return null;
  ensureVisibilityListeners();
  if (!bgAudio) {
    const initialTrack = MUSIC_TRACKS[normalizeTrackIndex(desiredTrackIndex)]!;
    bgAudio = new Audio(initialTrack.src);
    currentSrcIndex = normalizeTrackIndex(desiredTrackIndex);
    bgAudio.loop = false;
    bgAudio.preload = 'metadata';
    bgAudio.volume = desiredMusicVolume;

    bgAudio.addEventListener('timeupdate', emitPlayback);
    bgAudio.addEventListener('loadedmetadata', emitPlayback);
    bgAudio.addEventListener('play', emitPlayback);
    bgAudio.addEventListener('pause', emitPlayback);
    bgAudio.addEventListener('ended', () => {
      emitPlayback();
      for (const listener of endedListeners) {
        listener();
      }
    });
  }
  return bgAudio;
}

function startBackgroundAudio(useFade = true): void {
  const audio = getOrCreateBgAudio();
  if (!audio) return;
  if (typeof document !== 'undefined' && document.visibilityState === 'hidden') {
    pausedByVisibility = true;
    return;
  }
  pausedByVisibility = false;
  if (!audio.paused) {
    audio.volume = desiredMusicVolume;
    return;
  }

  audio.volume = desiredMusicVolume;
  try {
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          if (useFade && desiredMusicEnabled) {
            fadeInVolume(audio, desiredMusicVolume);
          }
        })
        .catch(() => {
          audio.volume = desiredMusicVolume;
          if (desiredMusicEnabled) {
            armUnlockListeners();
          }
        });
    }
  } catch {
    // Ignore unsupported playback environments (e.g., JSDOM)
  }
}

export function syncBackgroundMusic(
  enabled: boolean,
  trackIndex: number = desiredTrackIndex,
  volume: number = desiredMusicVolume,
): void {
  const nextIndex = normalizeTrackIndex(trackIndex);
  const wasPlayingSameTrack = Boolean(bgAudio && !bgAudio.paused && currentSrcIndex === nextIndex);
  desiredMusicEnabled = enabled;
  desiredTrackIndex = nextIndex;
  desiredMusicVolume = clampVolume(volume);

  const audio = getOrCreateBgAudio();
  if (!audio) return;

  if (currentSrcIndex !== nextIndex) {
    cancelFade();
    const track = MUSIC_TRACKS[nextIndex]!;
    currentSrcIndex = nextIndex;
    audio.src = track.src;
    try {
      audio.currentTime = 0;
    } catch {
      // Ignore JSDOM currentTime setter errors
    }
    emitPlayback();
  }

  if (wasPlayingSameTrack && enabled) {
    // Immediate live volume drag update without restarting fade
    cancelFade();
    audio.volume = desiredMusicVolume;
    return;
  }

  audio.volume = desiredMusicVolume;

  if (enabled) {
    startBackgroundAudio(true);
  } else {
    cancelFade();
    pausedByVisibility = false;
    removeUnlockListeners();
    try {
      audio.pause();
    } catch {
      // Ignore JSDOM pause stub errors
    }
    emitPlayback();
  }
}

export function seekBackgroundMusic(ratio: number): void {
  const audio = getOrCreateBgAudio();
  if (!audio || !Number.isFinite(audio.duration) || audio.duration <= 0) return;
  const clamped = Math.min(1, Math.max(0, ratio));
  try {
    audio.currentTime = clamped * audio.duration;
  } catch {
    // Ignore unsupported seek in JSDOM
  }
  emitPlayback();
}

export function getBackgroundMusicVolume(): number {
  if (fadeRafId) return desiredMusicVolume;
  return bgAudio ? bgAudio.volume : desiredMusicVolume;
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!audioCtx) {
    audioCtx = new Ctor();
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume();
  }
  return audioCtx;
}

export function playSfx(kind: SfxKind, enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const playTone = (
    freq: number,
    start: number,
    duration: number,
    gainPeak: number,
    type: OscillatorType = 'sine',
    endFreq?: number,
  ) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, start + duration);
    }
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(gainPeak, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  };

  switch (kind) {
    case 'click':
      playTone(520, now, 0.07, 0.045);
      break;
    case 'select':
      playTone(640, now, 0.08, 0.045);
      break;
    case 'warp':
      playTone(260, now, 0.28, 0.05, 'sine', 780);
      playTone(390, now + 0.05, 0.25, 0.035, 'triangle', 1040);
      break;
    case 'spark':
      playTone(660, now, 0.12, 0.05);
      playTone(880, now + 0.07, 0.18, 0.05);
      playTone(1174.66, now + 0.14, 0.24, 0.04);
      break;
    case 'nudge':
      playTone(310, now, 0.14, 0.045, 'triangle', 240);
      break;
    case 'connect':
      playTone(440, now, 0.22, 0.05);
      playTone(659.25, now + 0.09, 0.28, 0.055);
      playTone(880, now + 0.18, 0.35, 0.05);
      break;
    case 'complete':
      playTone(523.25, now, 0.18, 0.05);
      playTone(659.25, now + 0.1, 0.2, 0.05);
      playTone(783.99, now + 0.2, 0.32, 0.055);
      break;
    case 'fanfare':
      playTone(523.25, now, 0.25, 0.045);
      playTone(659.25, now + 0.09, 0.28, 0.045);
      playTone(783.99, now + 0.18, 0.34, 0.05);
      playTone(1046.5, now + 0.28, 0.45, 0.045);
      break;
  }
}
