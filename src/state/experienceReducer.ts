import type {
  ExperienceAction,
  ExperienceState,
  Sc06Step,
  Sc07Step,
  SceneId,
} from './experienceTypes';

const SCENE_ORDER: readonly SceneId[] = [
  'SC01',
  'SC02',
  'SC03',
  'SC04',
  'SC05',
  'SC06',
  'SC07',
  'SC08',
];
const SC06_ORDER: readonly Sc06Step[] = ['email', 'details', 'questions', 'handoff'];
const SC07_ORDER: readonly Sc07Step[] = ['notification', 'review', 'responsibilities'];

export const initialExperienceState: ExperienceState = {
  locale: 'en',
  sceneId: 'SC01',
  sc03BridgeConnected: false,
  sc04SelectedArea: 'knowledge-sharing',
  sc04ChallengeSolved: false,
  sc06Step: 'email',
  sc07Step: 'notification',
  trainingType: 'internal',
  q2Answer: null,
  q3Answer: null,
  isTransitioning: false,
  audio: {
    sfxEnabled: false,
    musicEnabled: false,
    musicAvailable: false,
  },
};

export function experienceReducer(
  state: ExperienceState,
  action: ExperienceAction,
): ExperienceState {
  switch (action.type) {
    case 'SET_LOCALE':
      return { ...state, locale: action.payload };

    case 'GO_HOME':
      return { ...state, sceneId: 'SC01', isTransitioning: false };

    case 'SET_TRANSITIONING':
      return { ...state, isTransitioning: action.payload };

    case 'INTERACT_BRIDGE':
      return { ...state, sc03BridgeConnected: true };

    case 'SELECT_AREA':
      return { ...state, sc04SelectedArea: action.payload };

    case 'SOLVE_CHALLENGE':
      return { ...state, sc04ChallengeSolved: true };

    case 'SET_TRAINING_TYPE':
      return { ...state, trainingType: action.payload };

    case 'SET_ANSWER':
      if (action.payload.question === 'q2') {
        return { ...state, q2Answer: action.payload.value };
      }
      return { ...state, q3Answer: action.payload.value };

    case 'SET_AUDIO':
      return {
        ...state,
        audio: {
          ...state.audio,
          ...action.payload,
        },
      };

    case 'NEXT': {
      if (state.isTransitioning) return state;

      if (state.sceneId === 'SC03' && !state.sc03BridgeConnected) {
        return state;
      }

      if (state.sceneId === 'SC04' && !state.sc04ChallengeSolved) {
        return state;
      }

      if (state.sceneId === 'SC06') {
        if (state.sc06Step === 'questions' && (!state.q2Answer || !state.q3Answer)) {
          return state;
        }
        const idx = SC06_ORDER.indexOf(state.sc06Step);
        const nextSub = SC06_ORDER[idx + 1];
        if (nextSub) {
          return { ...state, sc06Step: nextSub };
        }
        return { ...state, sceneId: 'SC07', sc07Step: 'notification' };
      }

      if (state.sceneId === 'SC07') {
        const idx = SC07_ORDER.indexOf(state.sc07Step);
        const nextSub = SC07_ORDER[idx + 1];
        if (nextSub) {
          return { ...state, sc07Step: nextSub };
        }
        return { ...state, sceneId: 'SC08' };
      }

      const sceneIdx = SCENE_ORDER.indexOf(state.sceneId);
      const nextScene = SCENE_ORDER[sceneIdx + 1];
      if (!nextScene) return state;
      return { ...state, sceneId: nextScene };
    }

    case 'BACK': {
      if (state.isTransitioning) return state;

      if (state.sceneId === 'SC06') {
        const idx = SC06_ORDER.indexOf(state.sc06Step);
        const prevSub = SC06_ORDER[idx - 1];
        if (prevSub) {
          return { ...state, sc06Step: prevSub };
        }
        return { ...state, sceneId: 'SC05' };
      }

      if (state.sceneId === 'SC07') {
        const idx = SC07_ORDER.indexOf(state.sc07Step);
        const prevSub = SC07_ORDER[idx - 1];
        if (prevSub) {
          return { ...state, sc07Step: prevSub };
        }
        return { ...state, sceneId: 'SC06', sc06Step: 'handoff' };
      }

      if (state.sceneId === 'SC08') {
        return { ...state, sceneId: 'SC07', sc07Step: 'responsibilities' };
      }

      const sceneIdx = SCENE_ORDER.indexOf(state.sceneId);
      const prevScene = SCENE_ORDER[sceneIdx - 1];
      if (!prevScene) return state;
      return { ...state, sceneId: prevScene };
    }

    case 'REPLAY':
      return {
        ...initialExperienceState,
        locale: state.locale,
        audio: state.audio,
      };

    default:
      return state;
  }
}
