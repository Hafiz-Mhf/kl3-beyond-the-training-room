import { initialExperienceState } from './experienceReducer';
import { DEFAULT_MUSIC_VOLUME, normalizeTrackIndex } from '../audio/audioEngine';
import { ACTIVE_SCENE_IDS } from '../content/scenes';
import type {
  ApplicationAreaId,
  BinaryChoice,
  EmployeeSimStep,
  ExperienceState,
  Locale,
  SceneId,
  SupervisorSimStep,
  TrainingType,
} from './experienceTypes';

export const EXPERIENCE_STORAGE_KEY = 'mranti-kl3-experience-v3';

const VALID_LOCALES: readonly Locale[] = ['en', 'ms'];
const VALID_SCENES: readonly SceneId[] = ACTIVE_SCENE_IDS;
const VALID_AREAS: readonly ApplicationAreaId[] = [
  'knowledge-sharing',
  'work-improvement',
  'problem-solving',
  'collaboration-innovation',
];
const VALID_EMPLOYEE_STEPS: readonly EmployeeSimStep[] = ['email', 'jotform'];
const LEGACY_JOTFORM_STEPS = new Set(['details', 'questions', 'handoff']);
const VALID_SUPERVISOR_STEPS: readonly SupervisorSimStep[] = [
  'notification',
  'review',
  'responsibilities',
];
const VALID_TRAINING_TYPES: readonly TrainingType[] = ['internal', 'external'];

function isBinaryChoice(value: unknown): value is BinaryChoice {
  return value === 'yes' || value === 'no' || value === null;
}

function sanitizeSceneList(raw: unknown): SceneId[] {
  if (!Array.isArray(raw)) return [];
  const unique: SceneId[] = [];
  for (const item of raw) {
    if (VALID_SCENES.includes(item as SceneId) && !unique.includes(item as SceneId)) {
      unique.push(item as SceneId);
    }
  }
  return unique;
}

export function loadExperienceState(): ExperienceState {
  if (typeof window === 'undefined') return initialExperienceState;

  try {
    const raw = window.sessionStorage.getItem(EXPERIENCE_STORAGE_KEY);
    if (!raw) return initialExperienceState;

    const parsed = JSON.parse(raw) as Partial<ExperienceState> | null;
    if (!parsed || typeof parsed !== 'object') return initialExperienceState;

    const locale = VALID_LOCALES.includes(parsed.locale as Locale)
      ? (parsed.locale as Locale)
      : initialExperienceState.locale;
    const sceneId = VALID_SCENES.includes(parsed.sceneId as SceneId)
      ? (parsed.sceneId as SceneId)
      : parsed.sceneId === 'SC03'
        ? 'SC02'
        : initialExperienceState.sceneId;
    const sc04SelectedArea = VALID_AREAS.includes(parsed.sc04SelectedArea as ApplicationAreaId)
      ? (parsed.sc04SelectedArea as ApplicationAreaId)
      : initialExperienceState.sc04SelectedArea;
    const employeeStep: EmployeeSimStep = VALID_EMPLOYEE_STEPS.includes(
      parsed.employeeStep as EmployeeSimStep,
    )
      ? (parsed.employeeStep as EmployeeSimStep)
      : LEGACY_JOTFORM_STEPS.has(String(parsed.employeeStep))
        ? 'jotform'
        : initialExperienceState.employeeStep;
    const supervisorStep = VALID_SUPERVISOR_STEPS.includes(
      parsed.supervisorStep as SupervisorSimStep,
    )
      ? (parsed.supervisorStep as SupervisorSimStep)
      : initialExperienceState.supervisorStep;
    const trainingType = VALID_TRAINING_TYPES.includes(parsed.trainingType as TrainingType)
      ? (parsed.trainingType as TrainingType)
      : initialExperienceState.trainingType;
    const rawVisited = sanitizeSceneList(parsed.visitedScenes);
    const visitedScenes = rawVisited.includes(sceneId) ? rawVisited : [...rawVisited, sceneId];
    const completedScenes = sanitizeSceneList(parsed.completedScenes);

    return {
      locale,
      sceneId,
      visitedScenes,
      completedScenes,
      sc03BridgeConnected:
        typeof parsed.sc03BridgeConnected === 'boolean'
          ? parsed.sc03BridgeConnected
          : initialExperienceState.sc03BridgeConnected,
      sc04SelectedArea,
      employeeStep,
      supervisorStep,
      trainingType,
      q2Answer: isBinaryChoice(parsed.q2Answer) ? parsed.q2Answer : initialExperienceState.q2Answer,
      q3Answer: isBinaryChoice(parsed.q3Answer) ? parsed.q3Answer : initialExperienceState.q3Answer,
      isTransitioning: false,
      navigationCount: 0,
      audio: {
        sfxEnabled:
          typeof parsed.audio?.sfxEnabled === 'boolean'
            ? parsed.audio.sfxEnabled
            : initialExperienceState.audio.sfxEnabled,
        musicEnabled:
          typeof parsed.audio?.musicEnabled === 'boolean' &&
          initialExperienceState.audio.musicAvailable
            ? parsed.audio.musicEnabled
            : initialExperienceState.audio.musicEnabled,
        musicAvailable: initialExperienceState.audio.musicAvailable,
        musicVolume:
          typeof parsed.audio?.musicVolume === 'number' &&
          Number.isFinite(parsed.audio.musicVolume)
            ? Math.min(1, Math.max(0, parsed.audio.musicVolume))
            : DEFAULT_MUSIC_VOLUME,
        musicTrackIndex:
          typeof parsed.audio?.musicTrackIndex === 'number'
            ? normalizeTrackIndex(parsed.audio.musicTrackIndex)
            : initialExperienceState.audio.musicTrackIndex,
      },
    };
  } catch {
    return initialExperienceState;
  }
}

export function saveExperienceState(state: ExperienceState): void {
  if (typeof window === 'undefined') return;
  try {
    const serializable: ExperienceState = {
      ...state,
      isTransitioning: false,
      navigationCount: 0,
    };
    window.sessionStorage.setItem(EXPERIENCE_STORAGE_KEY, JSON.stringify(serializable));
  } catch {
    // Ignore storage quota or private-mode restriction errors gracefully
  }
}
