import { ACTIVE_SCENE_IDS } from '../content/scenes';
import type { ExperienceAction, ExperienceState, SceneId } from './experienceTypes';

const SCENE_ORDER: readonly SceneId[] = ACTIVE_SCENE_IDS;

function addUniqueScene(list: readonly SceneId[], id: SceneId): SceneId[] {
  return list.includes(id) ? [...list] : [...list, id];
}

export const initialExperienceState: ExperienceState = {
  locale: 'en',
  sceneId: 'SC01',
  visitedScenes: ['SC01'],
  completedScenes: [],
  sc03BridgeConnected: false,
  sc04SelectedArea: 'knowledge-sharing',
  employeeStep: 'email',
  supervisorStep: 'notification',
  trainingType: 'internal',
  q2Answer: null,
  q3Answer: null,
  isTransitioning: false,
  navigationCount: 0,
  audio: {
    sfxEnabled: true,
    musicEnabled: false,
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
        visitedScenes: addUniqueScene(state.visitedScenes, 'SC01'),
        isTransitioning: false,
        navigationCount: state.navigationCount + 1,
      };

    case 'GO_TO_SCENE': {
      if (state.isTransitioning) return state;
      if (!SCENE_ORDER.includes(action.payload) || action.payload === state.sceneId) {
        return state;
      }
      // Direct jump visits only the destination; skipped intermediate stations remain unvisited & uncompleted.
      return {
        ...state,
        sceneId: action.payload,
        visitedScenes: addUniqueScene(state.visitedScenes, action.payload),
        employeeStep: 'email',
        supervisorStep: 'notification',
        isTransitioning: false,
        navigationCount: state.navigationCount + 1,
      };
    }

    case 'SET_TRANSITIONING':
      return { ...state, isTransitioning: action.payload };

    case 'INTERACT_BRIDGE':
      return { ...state, sc03BridgeConnected: true };

    case 'SELECT_AREA':
      return { ...state, sc04SelectedArea: action.payload };

    case 'SET_EMPLOYEE_TAB':
      return { ...state, employeeStep: action.payload };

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

      const nextCompleted = addUniqueScene(state.completedScenes, state.sceneId);

      if (state.sceneId === 'SC04') {
        return {
          ...state,
          sceneId: 'SC05',
          visitedScenes: addUniqueScene(state.visitedScenes, 'SC05'),
          completedScenes: nextCompleted,
          employeeStep: 'email',
          navigationCount: state.navigationCount + 1,
        };
      }

      if (state.sceneId === 'SC05') {
        return {
          ...state,
          sceneId: 'SC06',
          visitedScenes: addUniqueScene(state.visitedScenes, 'SC06'),
          completedScenes: nextCompleted,
          supervisorStep: 'notification',
          navigationCount: state.navigationCount + 1,
        };
      }

      if (state.sceneId === 'SC06') {
        return {
          ...state,
          sceneId: 'SC07',
          visitedScenes: addUniqueScene(state.visitedScenes, 'SC07'),
          completedScenes: nextCompleted,
          navigationCount: state.navigationCount + 1,
        };
      }

      const sceneIdx = SCENE_ORDER.indexOf(state.sceneId);
      const nextScene = SCENE_ORDER[sceneIdx + 1];
      if (!nextScene) return state;
      return {
        ...state,
        sceneId: nextScene,
        visitedScenes: addUniqueScene(state.visitedScenes, nextScene),
        completedScenes: nextCompleted,
        navigationCount: state.navigationCount + 1,
      };
    }

    case 'BACK': {
      if (state.isTransitioning) return state;

      // Navigating backwards preserves previously completed stations.
      if (state.sceneId === 'SC05') {
        return {
          ...state,
          sceneId: 'SC04',
          visitedScenes: addUniqueScene(state.visitedScenes, 'SC04'),
          navigationCount: state.navigationCount + 1,
        };
      }

      if (state.sceneId === 'SC06') {
        return {
          ...state,
          sceneId: 'SC05',
          visitedScenes: addUniqueScene(state.visitedScenes, 'SC05'),
          employeeStep: 'email',
          navigationCount: state.navigationCount + 1,
        };
      }

      if (state.sceneId === 'SC07') {
        return {
          ...state,
          sceneId: 'SC06',
          visitedScenes: addUniqueScene(state.visitedScenes, 'SC06'),
          supervisorStep: 'notification',
          navigationCount: state.navigationCount + 1,
        };
      }

      const sceneIdx = SCENE_ORDER.indexOf(state.sceneId);
      const prevScene = SCENE_ORDER[sceneIdx - 1];
      if (!prevScene) return state;
      return {
        ...state,
        sceneId: prevScene,
        visitedScenes: addUniqueScene(state.visitedScenes, prevScene),
        navigationCount: state.navigationCount + 1,
      };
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
