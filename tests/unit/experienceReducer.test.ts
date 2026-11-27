import { describe, it, expect } from 'vitest';
import {
  experienceReducer,
  initialExperienceState,
} from '../../src/state/experienceReducer';
import {
  EXPERIENCE_STORAGE_KEY,
  loadExperienceState,
  saveExperienceState,
} from '../../src/state/experienceStorage';
import type { ExperienceState } from '../../src/state/experienceTypes';

describe('experienceReducer (8 scenes + SC04 challenge)', () => {
  it('progresses SC01 -> SC02 -> SC03 -> SC04 -> SC05 with meaningful interaction guards', () => {
    let state: ExperienceState = experienceReducer(initialExperienceState, { type: 'NEXT' });
    expect(state.sceneId).toBe('SC02');

    state = experienceReducer(state, { type: 'NEXT' });
    expect(state.sceneId).toBe('SC03');

    // Guard on SC03 bridge
    expect(experienceReducer(state, { type: 'NEXT' }).sceneId).toBe('SC03');
    state = experienceReducer(state, { type: 'INTERACT_BRIDGE' });
    state = experienceReducer(state, { type: 'NEXT' });
    expect(state.sceneId).toBe('SC04');

    // Guard on SC04 challenge completion
    expect(experienceReducer(state, { type: 'NEXT' }).sceneId).toBe('SC04');
    state = experienceReducer(state, { type: 'SELECT_AREA', payload: 'work-improvement' });
    expect(experienceReducer(state, { type: 'NEXT' }).sceneId).toBe('SC04');
    state = experienceReducer(state, { type: 'SOLVE_CHALLENGE' });
    state = experienceReducer(state, { type: 'NEXT' });
    expect(state.sceneId).toBe('SC05');
  });

  it('prevents double navigation while transitioning', () => {
    const transitioning = experienceReducer(initialExperienceState, {
      type: 'SET_TRANSITIONING',
      payload: true,
    });
    expect(experienceReducer(transitioning, { type: 'NEXT' }).sceneId).toBe('SC01');
  });

  it('carries SC06 choices into SC07, supports SC08 + Back preservation, and resets on Replay', () => {
    let state: ExperienceState = {
      ...initialExperienceState,
      sceneId: 'SC06',
      sc03BridgeConnected: true,
      sc04SelectedArea: 'knowledge-sharing',
      sc04ChallengeSolved: true,
      audio: { sfxEnabled: true, musicEnabled: false, musicAvailable: false },
    };

    state = experienceReducer(state, { type: 'NEXT' });
    expect(state.sc06Step).toBe('details');
    state = experienceReducer(state, { type: 'SET_TRAINING_TYPE', payload: 'external' });
    state = experienceReducer(state, { type: 'NEXT' });
    expect(state.sc06Step).toBe('questions');

    state = experienceReducer(state, {
      type: 'SET_ANSWER',
      payload: { question: 'q2', value: 'no' },
    });
    state = experienceReducer(state, {
      type: 'SET_ANSWER',
      payload: { question: 'q3', value: 'yes' },
    });
    state = experienceReducer(state, { type: 'NEXT' });
    expect(state.sc06Step).toBe('handoff');

    state = experienceReducer(state, { type: 'NEXT' });
    expect(state.sceneId).toBe('SC07');
    expect(state.sc07Step).toBe('notification');
    state = experienceReducer(state, { type: 'NEXT' });
    expect(state.sc07Step).toBe('review');
    state = experienceReducer(state, { type: 'NEXT' });
    expect(state.sc07Step).toBe('responsibilities');
    state = experienceReducer(state, { type: 'NEXT' });
    expect(state.sceneId).toBe('SC08');

    state = experienceReducer(state, { type: 'BACK' });
    expect(state.sceneId).toBe('SC07');
    expect(state.sc07Step).toBe('responsibilities');
    expect(state.q2Answer).toBe('no');
    expect(state.q3Answer).toBe('yes');
    expect(state.trainingType).toBe('external');

    state = experienceReducer(state, { type: 'REPLAY' });
    expect(state.sceneId).toBe('SC01');
    expect(state.sc03BridgeConnected).toBe(false);
    expect(state.sc04ChallengeSolved).toBe(false);
    expect(state.q2Answer).toBeNull();
    expect(state.q3Answer).toBeNull();
    expect(state.audio.sfxEnabled).toBe(true);
  });

  it('persists and restores state across reload while resetting isTransitioning', () => {
    const saved: ExperienceState = {
      ...initialExperienceState,
      locale: 'ms',
      sceneId: 'SC06',
      sc06Step: 'questions',
      trainingType: 'external',
      q2Answer: 'no',
      q3Answer: 'yes',
      isTransitioning: true,
    };
    saveExperienceState(saved);
    const restored = loadExperienceState();
    expect(restored.locale).toBe('ms');
    expect(restored.sceneId).toBe('SC06');
    expect(restored.sc06Step).toBe('questions');
    expect(restored.trainingType).toBe('external');
    expect(restored.q2Answer).toBe('no');
    expect(restored.q3Answer).toBe('yes');
    expect(restored.isTransitioning).toBe(false);

    window.sessionStorage.setItem(EXPERIENCE_STORAGE_KEY, '{invalid-json');
    expect(loadExperienceState()).toEqual(initialExperienceState);
  });
});
