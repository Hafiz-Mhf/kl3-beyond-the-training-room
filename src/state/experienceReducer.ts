import { ACTIVE_SCENE_IDS } from '../content/scenes';
import type {
  EmployeeSimStep,
  ExperienceAction,
  ExperienceState,
  SceneId,
  SupervisorSimStep,
} from './experienceTypes';

const SCENE_ORDER: readonly SceneId[] = ACTIVE_SCENE_IDS;
const EMPLOYEE_ORDER: readonly EmployeeSimStep[] = ['email', 'details', 'questions', 'handoff'];
const SUPERVISOR_ORDER: readonly SupervisorSimStep[] = [
  'notification',
  'review',
  'responsibilities',
];

export const initialExperienceState: ExperienceState = {
  locale: 'en',
  sceneId: 'SC01',
  sc03BridgeConnected: false,
  sc04SelectedArea: 'knowledge-sharing',
  sc04ChallengeSolved: false,
  employeeStep: 'email',
  supervisorStep: 'notification',
  trainingType: 'internal',
  q2Answer: null,
  q3Answer: null,
  isTransitioning: false,
  navigationCount: 0,
  audio: {
    sfxEnabled: true,
    musicEnabled: true,
    musicAvailable: true,
    musicVolume: 0.3,
    musicTrackIndex: 0,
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
      return {
        ...state,
        sceneId: 'SC01',
        isTransitioning: false,
        navigationCount: state.navigationCount + 1,
      };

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

      if (state.sceneId === 'SC05') {
        if (state.employeeStep === 'questions' && (!state.q2Answer || !state.q3Answer)) {
          return state;
        }
        const idx = EMPLOYEE_ORDER.indexOf(state.employeeStep);
        const nextSub = EMPLOYEE_ORDER[idx + 1];
        if (nextSub) {
          return { ...state, employeeStep: nextSub, navigationCount: state.navigationCount + 1 };
        }
        return {
          ...state,
          sceneId: 'SC06',
          supervisorStep: 'notification',
          navigationCount: state.navigationCount + 1,
        };
      }

      if (state.sceneId === 'SC06') {
        const idx = SUPERVISOR_ORDER.indexOf(state.supervisorStep);
        const nextSub = SUPERVISOR_ORDER[idx + 1];
        if (nextSub) {
          return { ...state, supervisorStep: nextSub, navigationCount: state.navigationCount + 1 };
        }
        return { ...state, sceneId: 'SC07', navigationCount: state.navigationCount + 1 };
      }

      const sceneIdx = SCENE_ORDER.indexOf(state.sceneId);
      const nextScene = SCENE_ORDER[sceneIdx + 1];
      if (!nextScene) return state;
      return { ...state, sceneId: nextScene, navigationCount: state.navigationCount + 1 };
    }

    case 'BACK': {
      if (state.isTransitioning) return state;

      if (state.sceneId === 'SC05') {
        const idx = EMPLOYEE_ORDER.indexOf(state.employeeStep);
        const prevSub = EMPLOYEE_ORDER[idx - 1];
        if (prevSub) {
          return { ...state, employeeStep: prevSub, navigationCount: state.navigationCount + 1 };
        }
        return { ...state, sceneId: 'SC04', navigationCount: state.navigationCount + 1 };
      }

      if (state.sceneId === 'SC06') {
        const idx = SUPERVISOR_ORDER.indexOf(state.supervisorStep);
        const prevSub = SUPERVISOR_ORDER[idx - 1];
        if (prevSub) {
          return { ...state, supervisorStep: prevSub, navigationCount: state.navigationCount + 1 };
        }
        return {
          ...state,
          sceneId: 'SC05',
          employeeStep: 'handoff',
          navigationCount: state.navigationCount + 1,
        };
      }

      if (state.sceneId === 'SC07') {
        return {
          ...state,
          sceneId: 'SC06',
          supervisorStep: 'responsibilities',
          navigationCount: state.navigationCount + 1,
        };
      }

      const sceneIdx = SCENE_ORDER.indexOf(state.sceneId);
      const prevScene = SCENE_ORDER[sceneIdx - 1];
      if (!prevScene) return state;
      return { ...state, sceneId: prevScene, navigationCount: state.navigationCount + 1 };
    }

    case 'REPLAY':
      return {
        ...initialExperienceState,
        locale: state.locale,
        audio: state.audio,
        navigationCount: state.navigationCount + 1,
      };

    default:
      return state;
  }
}
