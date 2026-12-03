import type { SceneId } from '../state/experienceTypes';

export interface SceneMeta {
  id: SceneId;
  stepNumber: number;
  act: string;
  title: string;
  shortLabel: string;
}

/**
 * Toggle for Page 3 ("Why KL3 Matters" / SC03Bridge).
 * Kept dormant in source per team direction; flip to `true` to restore the 7-scene flow.
 */
export const INCLUDE_WHY_KL3_SCENE = false;

export const ALL_SCENES: readonly SceneMeta[] = [
  {
    id: 'SC01',
    stepNumber: 1,
    act: 'ACT I · DISCOVER',
    title: 'Beyond the Training Room',
    shortLabel: 'Start',
  },
  {
    id: 'MODEL',
    stepNumber: 2,
    act: 'ACT I · DISCOVER',
    title: 'The Kirkpatrick Model',
    shortLabel: 'Kirkpatrick Model',
  },
  {
    id: 'SC02',
    stepNumber: 3,
    act: 'ACT I · DISCOVER',
    title: 'The Learning Journey',
    shortLabel: 'Journey',
  },
  {
    id: 'SC03',
    stepNumber: 4,
    act: 'ACT I · DISCOVER',
    title: 'Why KL3 Matters',
    shortLabel: 'Why KL3',
  },
  {
    id: 'SC04',
    stepNumber: 5,
    act: 'ACT II · EXPLORE',
    title: 'Learning in Action',
    shortLabel: 'In Action',
  },
  {
    id: 'SC05',
    stepNumber: 6,
    act: 'ACT III · EXPERIENCE',
    title: 'Employee Self-Assessment',
    shortLabel: 'Employee Self-Assessment',
  },
  {
    id: 'SC06',
    stepNumber: 7,
    act: 'ACT III · EXPERIENCE',
    title: 'Supervisor Evaluation',
    shortLabel: 'Supervisor Evaluation',
  },
  {
    id: 'SC07',
    stepNumber: 8,
    act: 'CLOSING',
    title: 'Make Learning Count',
    shortLabel: 'Wrap Up',
  },
] as const;

export const ACTIVE_SCENES: readonly SceneMeta[] = ALL_SCENES.filter(
  (scene) => INCLUDE_WHY_KL3_SCENE || scene.id !== 'SC03',
).map((scene, idx) => ({
  ...scene,
  stepNumber: idx + 1,
}));

export const ACTIVE_SCENE_IDS: readonly SceneId[] = ACTIVE_SCENES.map((scene) => scene.id);

export function getRailInsetPercent(stationCount: number): string {
  return `${(50 / Math.max(1, stationCount)).toFixed(4)}%`;
}
