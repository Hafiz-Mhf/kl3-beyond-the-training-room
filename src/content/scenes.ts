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
    shortLabel: 'Discover',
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
    shortLabel: 'KL3 Bridge',
  },
  {
    id: 'SC04',
    stepNumber: 4,
    act: 'ACT II · EXPLORE',
    title: 'Learning in Action',
    shortLabel: 'Action',
  },
  {
    id: 'SC05',
    stepNumber: 5,
    act: 'ACT II · EXPLORE',
    title: 'Your KL3 Assessment',
    shortLabel: '3 Questions',
  },
  {
    id: 'SC06',
    stepNumber: 6,
    act: 'ACT III · EXPERIENCE',
    title: 'Employee POV',
    shortLabel: 'Employee',
  },
  {
    id: 'SC07',
    stepNumber: 7,
    act: 'ACT III · EXPERIENCE',
    title: 'Supervisor POV',
    shortLabel: 'Supervisor',
  },
  {
    id: 'SC08',
    stepNumber: 8,
    act: 'CLOSING',
    title: 'Make Learning Count',
    shortLabel: 'Close',
  },
] as const;
