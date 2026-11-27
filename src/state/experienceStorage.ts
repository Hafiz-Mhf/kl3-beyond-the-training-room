import { initialExperienceState } from './experienceReducer';
import type {
  ApplicationAreaId,
  BinaryChoice,
  ExperienceState,
  Locale,
  Sc06Step,
  Sc07Step,
  SceneId,
  TrainingType,
} from './experienceTypes';

export const EXPERIENCE_STORAGE_KEY = 'mranti-kl3-experience-v1';

const VALID_LOCALES: readonly Locale[] = ['en', 'ms'];
const VALID_SCENES: readonly SceneId[] = [
  'SC01',
  'SC02',
  'SC03',
  'SC04',
  'SC05',
  'SC06',
  'SC07',
  'SC08',
];
const VALID_AREAS: readonly ApplicationAreaId[] = [
  'knowledge-sharing',
  'work-improvement',
  'problem-solving',
  'collaboration-innovation',
];
const VALID_SC06_STEPS: readonly Sc06Step[] = ['email', 'details', 'questions', 'handoff'];
const VALID_SC07_STEPS: readonly Sc07Step[] = ['notification', 'review', 'responsibilities'];
const VALID_TRAINING_TYPES: readonly TrainingType[] = ['internal', 'external'];

function isBinaryChoice(value: unknown): value is BinaryChoice {
  return value === 'yes' || value === 'no' || value === null;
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
      : initialExperienceState.sceneId;
    const sc04SelectedArea = VALID_AREAS.includes(parsed.sc04SelectedArea as ApplicationAreaId)
      ? (parsed.sc04SelectedArea as ApplicationAreaId)
      : initialExperienceState.sc04SelectedArea;
    const sc06Step = VALID_SC06_STEPS.includes(parsed.sc06Step as Sc06Step)
      ? (parsed.sc06Step as Sc06Step)
      : initialExperienceState.sc06Step;
    const sc07Step = VALID_SC07_STEPS.includes(parsed.sc07Step as Sc07Step)
      ? (parsed.sc07Step as Sc07Step)
      : initialExperienceState.sc07Step;
    const trainingType = VALID_TRAINING_TYPES.includes(parsed.trainingType as TrainingType)
      ? (parsed.trainingType as TrainingType)
      : initialExperienceState.trainingType;

    return {
      locale,
      sceneId,
      sc03BridgeConnected:
        typeof parsed.sc03BridgeConnected === 'boolean'
          ? parsed.sc03BridgeConnected
          : initialExperienceState.sc03BridgeConnected,
      sc04SelectedArea,
      sc04ChallengeSolved:
        typeof parsed.sc04ChallengeSolved === 'boolean'
          ? parsed.sc04ChallengeSolved
          : initialExperienceState.sc04ChallengeSolved,
      sc06Step,
      sc07Step,
      trainingType,
      q2Answer: isBinaryChoice(parsed.q2Answer) ? parsed.q2Answer : initialExperienceState.q2Answer,
      q3Answer: isBinaryChoice(parsed.q3Answer) ? parsed.q3Answer : initialExperienceState.q3Answer,
      isTransitioning: false,
      audio: {
        sfxEnabled:
          typeof parsed.audio?.sfxEnabled === 'boolean'
            ? parsed.audio.sfxEnabled
            : initialExperienceState.audio.sfxEnabled,
        musicEnabled:
          typeof parsed.audio?.musicEnabled === 'boolean' &&
          initialExperienceState.audio.musicAvailable
            ? parsed.audio.musicEnabled
            : false,
        musicAvailable: initialExperienceState.audio.musicAvailable,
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
    };
    window.sessionStorage.setItem(EXPERIENCE_STORAGE_KEY, JSON.stringify(serializable));
  } catch {
    // Ignore storage quota or private-mode restriction errors gracefully
  }
}
