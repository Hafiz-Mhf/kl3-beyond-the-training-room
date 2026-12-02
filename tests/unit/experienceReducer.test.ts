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

describe('experienceReducer (6 active scenes + two-tab unlocked SC05)', () => {
  it('progresses SC01 -> SC02 -> SC04 -> SC05 (defaults to email tab) and preserves Back navigation', () => {
    let state: ExperienceState = experienceReducer(initialExperienceState, { type: 'NEXT' });
    expect(state.sceneId).toBe('SC02');

    state = experienceReducer(state, { type: 'NEXT' });
    expect(state.sceneId).toBe('SC04');

    state = experienceReducer(state, { type: 'SELECT_AREA', payload: 'work-improvement' });

    const backToSc02 = experienceReducer(state, { type: 'BACK' });
    expect(backToSc02.sceneId).toBe('SC02');
    expect(backToSc02.sc04SelectedArea).toBe('work-improvement');

    state = experienceReducer(state, { type: 'NEXT' });
    expect(state.sceneId).toBe('SC05');
    expect(state.employeeStep).toBe('email');

    // Switch freely between email and jotform tabs
    state = experienceReducer(state, { type: 'SET_EMPLOYEE_TAB', payload: 'jotform' });
    expect(state.employeeStep).toBe('jotform');

    // Back from SC05 returns directly to SC04 regardless of active tab
    const backToSc04 = experienceReducer(state, { type: 'BACK' });
    expect(backToSc04.sceneId).toBe('SC04');

    // Re-entering SC05 from SC04 always resets to default email tab
    const reEnterSc05 = experienceReducer(backToSc04, { type: 'NEXT' });
    expect(reEnterSc05.sceneId).toBe('SC05');
    expect(reEnterSc05.employeeStep).toBe('email');
  });

  it('prevents double navigation while transitioning', () => {
    const transitioning = experienceReducer(initialExperienceState, {
      type: 'SET_TRANSITIONING',
      payload: true,
    });
    expect(experienceReducer(transitioning, { type: 'NEXT' }).sceneId).toBe('SC01');
  });

  it('advances directly from SC05 to SC06 without requiring form completion and resets cleanly on Replay', () => {
    let state: ExperienceState = {
      ...initialExperienceState,
      sceneId: 'SC05',
      employeeStep: 'email',
      audio: {
        sfxEnabled: true,
        musicEnabled: false,
        musicAvailable: true,
        musicVolume: 0.5,
        musicTrackIndex: 0,
      },
    };

    // Continue from SC05 email tab directly to SC06 (no mandatory tab switch or answers)
    state = experienceReducer(state, { type: 'NEXT' });
    expect(state.sceneId).toBe('SC06');
    expect(state.supervisorStep).toBe('notification');

    // Back from SC06 notification returns cleanly to SC05 email tab
    const backToSc05 = experienceReducer(state, { type: 'BACK' });
    expect(backToSc05.sceneId).toBe('SC05');
    expect(backToSc05.employeeStep).toBe('email');

    // Continue through SC06 -> SC07 -> Replay
    state = experienceReducer(state, { type: 'NEXT' });
    expect(state.supervisorStep).toBe('review');
    state = experienceReducer(state, { type: 'NEXT' });
    expect(state.supervisorStep).toBe('responsibilities');
    state = experienceReducer(state, { type: 'NEXT' });
    expect(state.sceneId).toBe('SC07');

    state = experienceReducer(state, { type: 'BACK' });
    expect(state.sceneId).toBe('SC06');
    expect(state.supervisorStep).toBe('responsibilities');

    state = experienceReducer(state, { type: 'REPLAY' });
    expect(state.sceneId).toBe('SC01');
    expect(state.employeeStep).toBe('email');
    expect(state.sc03BridgeConnected).toBe(false);
    expect(state.audio.sfxEnabled).toBe(true);
  });

  it('persists and restores valid two-tab SC05 state and migrates legacy 4-step values safely', () => {
    const saved: ExperienceState = {
      ...initialExperienceState,
      locale: 'ms',
      sceneId: 'SC05',
      employeeStep: 'jotform',
      isTransitioning: true,
    };
    saveExperienceState(saved);
    const restored = loadExperienceState();
    expect(restored.locale).toBe('ms');
    expect(restored.sceneId).toBe('SC05');
    expect(restored.employeeStep).toBe('jotform');
    expect(restored.isTransitioning).toBe(false);

    // Legacy 4-step values ('details' | 'questions' | 'handoff') migrate safely to 'jotform'
    for (const legacyStep of ['details', 'questions', 'handoff']) {
      window.sessionStorage.setItem(
        EXPERIENCE_STORAGE_KEY,
        JSON.stringify({ ...initialExperienceState, sceneId: 'SC05', employeeStep: legacyStep }),
      );
      expect(loadExperienceState().employeeStep).toBe('jotform');
    }

    window.sessionStorage.setItem(EXPERIENCE_STORAGE_KEY, '{invalid-json');
    expect(loadExperienceState()).toEqual(initialExperienceState);
  });

  it('remaps stale sessionStorage sceneId SC03 to SC02 while preserving locale and audio', () => {
    window.sessionStorage.setItem(
      EXPERIENCE_STORAGE_KEY,
      JSON.stringify({
        ...initialExperienceState,
        sceneId: 'SC03',
        locale: 'ms',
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
    expect(restored.audio.sfxEnabled).toBe(false);
    expect(restored.audio.musicVolume).toBe(0.45);
  });
});
