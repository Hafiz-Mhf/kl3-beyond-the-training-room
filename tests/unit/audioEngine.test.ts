import { afterEach, describe, expect, it } from 'vitest';
import {
  DEFAULT_MUSIC_VOLUME,
  getMusicPlaybackSnapshot,
  syncBackgroundMusic,
} from '../../src/audio/audioEngine';

function setVisibilityState(state: DocumentVisibilityState) {
  Object.defineProperty(document, 'visibilityState', {
    configurable: true,
    value: state,
  });
  document.dispatchEvent(new Event('visibilitychange'));
}

describe('audioEngine tab-switch auto-pause', () => {
  afterEach(() => {
    syncBackgroundMusic(false);
    setVisibilityState('visible');
  });

  it('auto-pauses background music when the browser tab becomes hidden and resumes when visible again', () => {
    setVisibilityState('visible');
    syncBackgroundMusic(true, 0, DEFAULT_MUSIC_VOLUME);
    expect(getMusicPlaybackSnapshot().isPlaying).toBe(true);

    setVisibilityState('hidden');
    expect(getMusicPlaybackSnapshot().isPlaying).toBe(false);

    setVisibilityState('visible');
    expect(getMusicPlaybackSnapshot().isPlaying).toBe(true);
  });

  it('does not auto-resume when user manually muted music before switching tabs', () => {
    setVisibilityState('visible');
    syncBackgroundMusic(false, 0, DEFAULT_MUSIC_VOLUME);
    expect(getMusicPlaybackSnapshot().isPlaying).toBe(false);

    setVisibilityState('hidden');
    expect(getMusicPlaybackSnapshot().isPlaying).toBe(false);

    setVisibilityState('visible');
    expect(getMusicPlaybackSnapshot().isPlaying).toBe(false);
  });

  it('pauses music immediately on pagehide', () => {
    setVisibilityState('visible');
    syncBackgroundMusic(true, 0, DEFAULT_MUSIC_VOLUME);
    expect(getMusicPlaybackSnapshot().isPlaying).toBe(true);

    window.dispatchEvent(new Event('pagehide'));
    expect(getMusicPlaybackSnapshot().isPlaying).toBe(false);
  });
});

