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

describe('experienceReducer (7 active scenes + email-only SC05 + single-page SC06)', () => {
  it('progresses SC01 -> MODEL -> SC02 -> SC04 -> SC05 (defaults to email) and preserves Back navigation', () => {
    let state: ExperienceState = experienceReducer(initialExperienceState, { type: 'NEXT' });
    expect(state.sceneId).toBe('MODEL');

    state = experienceReducer(state, { type: 'NEXT' });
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

    // Preserved tab action remains functional when employee simulation flag is enabled
    state = experienceReducer(state, { type: 'SET_EMPLOYEE_TAB', payload: 'jotform' });
    expect(state.employeeStep).toBe('jotform');

    // Back from SC05 returns directly to SC04 regardless of active tab
    const backToSc04 = experienceReducer(state, { type: 'BACK' });
    expect(backToSc04.sceneId).toBe('SC04');

    // Re-entering SC05 from SC04 always resets to default email view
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

  it('advances directly SC05 -> SC06 -> SC07 (single-page SC06) and resets cleanly on Replay', () => {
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

    // Continue directly from SC05 to single-page SC06
    state = experienceReducer(state, { type: 'NEXT' });
    expect(state.sceneId).toBe('SC06');
    expect(state.supervisorStep).toBe('notification');

    // Back from SC06 returns cleanly to SC05 email view
    const backToSc05 = experienceReducer(state, { type: 'BACK' });
    expect(backToSc05.sceneId).toBe('SC05');
    expect(backToSc05.employeeStep).toBe('email');

    // Single Continue on SC06 advances directly to SC07 (no multi-step supervisor simulation)
    state = experienceReducer(state, { type: 'NEXT' });
    expect(state.sceneId).toBe('SC07');

    // Back from SC07 returns directly to single-page SC06
    state = experienceReducer(state, { type: 'BACK' });
    expect(state.sceneId).toBe('SC06');
    expect(state.supervisorStep).toBe('notification');

    state = experienceReducer(state, { type: 'REPLAY' });
    expect(state.sceneId).toBe('SC01');
    expect(state.employeeStep).toBe('email');
    expect(state.sc03BridgeConnected).toBe(false);
    expect(state.audio.sfxEnabled).toBe(true);
  });

  it('persists and restores valid state and migrates legacy 4-step values safely', () => {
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

  it('keeps skipped stations unvisited and uncompleted on direct jump while preserving completed stations on Back', () => {
    // Advance Step 1 -> Step 2 (SC01 completed, MODEL current + visited)
    let state: ExperienceState = experienceReducer(initialExperienceState, { type: 'NEXT' });
    expect(state.sceneId).toBe('MODEL');
    expect(state.completedScenes).toEqual(['SC01']);
    expect(state.visitedScenes).toEqual(['SC01', 'MODEL']);

    // Direct jump from Step 2 (MODEL) to Step 6 (SC06): SC02, SC04, and SC05 stay unvisited & uncompleted
    state = experienceReducer(state, { type: 'GO_TO_SCENE', payload: 'SC06' });
    expect(state.sceneId).toBe('SC06');
    expect(state.visitedScenes).toEqual(['SC01', 'MODEL', 'SC06']);
    expect(state.completedScenes).toEqual(['SC01']);
    expect(state.visitedScenes).not.toContain('SC02');
    expect(state.visitedScenes).not.toContain('SC04');
    expect(state.visitedScenes).not.toContain('SC05');
    expect(state.completedScenes).not.toContain('SC02');
    expect(state.completedScenes).not.toContain('SC04');
    expect(state.completedScenes).not.toContain('SC05');

    // Advance SC06 -> SC07 marks SC06 completed; navigating BACK preserves SC01 & SC06 completed
    state = experienceReducer(state, { type: 'NEXT' });
    expect(state.sceneId).toBe('SC07');
    expect(state.completedScenes).toEqual(['SC01', 'SC06']);

    state = experienceReducer(state, { type: 'BACK' });
    expect(state.sceneId).toBe('SC06');
    expect(state.completedScenes).toEqual(['SC01', 'SC06']);

    // Replay resets visitedScenes and completedScenes cleanly
    state = experienceReducer(state, { type: 'REPLAY' });
    expect(state.sceneId).toBe('SC01');
    expect(state.visitedScenes).toEqual(['SC01']);
    expect(state.completedScenes).toEqual([]);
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
