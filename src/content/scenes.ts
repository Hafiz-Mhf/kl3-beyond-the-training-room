import type { SceneId } from '../state/experienceTypes';

export interface SceneMeta {
  id: SceneId;
  stepNumber: number;
  act: string;
  title: string;
  shortLabel: string;
}

export const ALL_SCENES: readonly SceneMeta[] = [
  {
    id: 'SC01',
    stepNumber: 1,
    act: 'ACT I · DISCOVER',
    title: 'Beyond the Training Room',
    shortLabel: 'Start',
  },
  {
    id: 'SC02',
    stepNumber: 2,
    act: 'ACT I · DISCOVER',
    title: 'The Learning Journey',
    shortLabel: 'Journey',
  },
  {
    id: 'SC03',
    stepNumber: 3,
    act: 'ACT I · DISCOVER',
    title: 'Why KL3 Matters',
    shortLabel: 'Why KL3',
  },
  {
    id: 'SC04',
    stepNumber: 4,
    act: 'ACT II · EXPLORE',
    title: 'Learning in Action',
    shortLabel: 'In Action',
  },
  {
    id: 'SC05',
    stepNumber: 5,
    act: 'ACT III · EXPERIENCE',
    title: 'Self-Assessment by Employee',
    shortLabel: 'Employee Self-Assessment',
  },
  {
    id: 'SC06',
    stepNumber: 6,
    act: 'ACT III · EXPERIENCE',
    title: 'Assessment by Supervisor',
    shortLabel: 'Supervisor Assessment',
  },
  {
    id: 'SC07',
    stepNumber: 7,
    act: 'CLOSING',
    title: 'Make Learning Count',
    shortLabel: 'Wrap Up',
  },
] as const;
