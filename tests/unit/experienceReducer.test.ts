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

describe('experienceReducer (6 active scenes: SC02 <-> SC04 direct transition)', () => {
  it('progresses SC01 -> SC02 -> SC04 -> SC05 (Employee) with interaction guards and SC04 -> SC02 Back preservation', () => {
    let state: ExperienceState = experienceReducer(initialExperienceState, { type: 'NEXT' });
    expect(state.sceneId).toBe('SC02');

    // Direct transition from SC02 to SC04 when SC03 is excluded
    state = experienceReducer(state, { type: 'NEXT' });
    expect(state.sceneId).toBe('SC04');

    // Guard on SC04 challenge completion, then direct transition to SC05 Employee POV
    expect(experienceReducer(state, { type: 'NEXT' }).sceneId).toBe('SC04');
    state = experienceReducer(state, { type: 'SELECT_AREA', payload: 'work-improvement' });
    expect(experienceReducer(state, { type: 'NEXT' }).sceneId).toBe('SC04');
    state = experienceReducer(state, { type: 'SOLVE_CHALLENGE' });

    // Back from SC04 returns directly to SC02 while preserving SC04 state
    const backToSc02 = experienceReducer(state, { type: 'BACK' });
    expect(backToSc02.sceneId).toBe('SC02');
    expect(backToSc02.sc04SelectedArea).toBe('work-improvement');
    expect(backToSc02.sc04ChallengeSolved).toBe(true);

    state = experienceReducer(state, { type: 'NEXT' });
    expect(state.sceneId).toBe('SC05');
    expect(state.employeeStep).toBe('email');

    // Back from SC05 email returns directly to SC04
    expect(experienceReducer(state, { type: 'BACK' }).sceneId).toBe('SC04');
  });

  it('prevents double navigation while transitioning', () => {
    const transitioning = experienceReducer(initialExperienceState, {
      type: 'SET_TRANSITIONING',
      payload: true,
    });
    expect(experienceReducer(transitioning, { type: 'NEXT' }).sceneId).toBe('SC01');
  });

  it('carries SC05 employee choices into SC06 supervisor POV, supports SC07 + Back preservation, and resets on Replay', () => {
    let state: ExperienceState = {
      ...initialExperienceState,
      sceneId: 'SC05',
      sc03BridgeConnected: true,
      sc04SelectedArea: 'knowledge-sharing',
      sc04ChallengeSolved: true,
      audio: {
        sfxEnabled: true,
        musicEnabled: false,
        musicAvailable: true,
        musicVolume: 0.5,
        musicTrackIndex: 0,
      },
    };

    state = experienceReducer(state, { type: 'NEXT' });
    expect(state.employeeStep).toBe('details');
    state = experienceReducer(state, { type: 'SET_TRAINING_TYPE', payload: 'external' });
    state = experienceReducer(state, { type: 'NEXT' });
    expect(state.employeeStep).toBe('questions');

    state = experienceReducer(state, {
      type: 'SET_ANSWER',
      payload: { question: 'q2', value: 'no' },
    });
    state = experienceReducer(state, {
      type: 'SET_ANSWER',
      payload: { question: 'q3', value: 'yes' },
    });
    state = experienceReducer(state, { type: 'NEXT' });
    expect(state.employeeStep).toBe('handoff');

    state = experienceReducer(state, { type: 'NEXT' });
    expect(state.sceneId).toBe('SC06');
    expect(state.supervisorStep).toBe('notification');
    state = experienceReducer(state, { type: 'NEXT' });
    expect(state.supervisorStep).toBe('review');
    state = experienceReducer(state, { type: 'NEXT' });
    expect(state.supervisorStep).toBe('responsibilities');
    state = experienceReducer(state, { type: 'NEXT' });
    expect(state.sceneId).toBe('SC07');

    state = experienceReducer(state, { type: 'BACK' });
    expect(state.sceneId).toBe('SC06');
    expect(state.supervisorStep).toBe('responsibilities');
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
      sceneId: 'SC05',
      employeeStep: 'questions',
      trainingType: 'external',
      q2Answer: 'no',
      q3Answer: 'yes',
      isTransitioning: true,
    };
    saveExperienceState(saved);
    const restored = loadExperienceState();
    expect(restored.locale).toBe('ms');
    expect(restored.sceneId).toBe('SC05');
    expect(restored.employeeStep).toBe('questions');
    expect(restored.trainingType).toBe('external');
    expect(restored.q2Answer).toBe('no');
    expect(restored.q3Answer).toBe('yes');
    expect(restored.isTransitioning).toBe(false);

    window.sessionStorage.setItem(EXPERIENCE_STORAGE_KEY, '{invalid-json');
    expect(loadExperienceState()).toEqual(initialExperienceState);
  });

  it('remaps stale sessionStorage sceneId SC03 to SC02 while preserving locale, audio, and answers', () => {
    window.sessionStorage.setItem(
      EXPERIENCE_STORAGE_KEY,
      JSON.stringify({
        ...initialExperienceState,
        sceneId: 'SC03',
        locale: 'ms',
        q2Answer: 'yes',
        audio: {
          ...initialExperienceState.audio,
          sfxEnabled: false,
          musicVolume: 0.45,
        },
      }),
    );

    const restored = loadExperienceState();
    expect(restored.sceneId).toBe('SC02');
    expect(restored.locale).toBe('ms');
    expect(restored.q2Answer).toBe('yes');
    expect(restored.audio.sfxEnabled).toBe(false);
    expect(restored.audio.musicVolume).toBe(0.45);
  });
});
