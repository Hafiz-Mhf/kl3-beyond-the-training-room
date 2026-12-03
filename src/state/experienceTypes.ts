export type Locale = 'en' | 'ms';

export type SceneId = 'SC01' | 'MODEL' | 'SC02' | 'SC03' | 'SC04' | 'SC05' | 'SC06' | 'SC07';

export type EmployeeSimStep = 'email' | 'jotform';
export type SupervisorSimStep = 'notification' | 'review' | 'responsibilities';
export type TrainingType = 'internal' | 'external';
export type BinaryChoice = 'yes' | 'no' | null;
export type ApplicationAreaId =
  | 'knowledge-sharing'
  | 'work-improvement'
  | 'problem-solving'
  | 'collaboration-innovation';

export interface AudioState {
  sfxEnabled: boolean;
  musicEnabled: boolean;
  musicAvailable: boolean;
  musicVolume: number;
  musicTrackIndex: number;
}

export interface ExperienceState {
  locale: Locale;
  sceneId: SceneId;
  visitedScenes: SceneId[];
  completedScenes: SceneId[];
  sc03BridgeConnected: boolean;
  sc04SelectedArea: ApplicationAreaId;
  employeeStep: EmployeeSimStep;
  supervisorStep: SupervisorSimStep;
  trainingType: TrainingType;
  q2Answer: BinaryChoice;
  q3Answer: BinaryChoice;
  isTransitioning: boolean;
  navigationCount: number;
  audio: AudioState;
}

export type ExperienceAction =
  | { type: 'SET_LOCALE'; payload: Locale }
  | { type: 'GO_HOME' }
  | { type: 'GO_TO_SCENE'; payload: SceneId }
  | { type: 'NEXT' }
  | { type: 'BACK' }
  | { type: 'INTERACT_BRIDGE' }
  | { type: 'SELECT_AREA'; payload: ApplicationAreaId }
  | { type: 'SET_EMPLOYEE_TAB'; payload: EmployeeSimStep }
  | { type: 'SET_TRAINING_TYPE'; payload: TrainingType }
  | { type: 'SET_ANSWER'; payload: { question: 'q2' | 'q3'; value: 'yes' | 'no' } }
  | { type: 'REPLAY' }
  | {
      type: 'SET_AUDIO';
      payload: Partial<
        Pick<AudioState, 'sfxEnabled' | 'musicEnabled' | 'musicVolume' | 'musicTrackIndex'>
      >;
    }
  | { type: 'SET_TRANSITIONING'; payload: boolean };
