import { createContext, useContext, useEffect, useReducer, type ReactNode } from 'react';
import { experienceReducer } from './experienceReducer';
import { loadExperienceState, saveExperienceState } from './experienceStorage';
import type { ExperienceAction, ExperienceState } from './experienceTypes';

interface ExperienceContextValue {
  state: ExperienceState;
  dispatch: React.Dispatch<ExperienceAction>;
}

const ExperienceContext = createContext<ExperienceContextValue | null>(null);

export function ExperienceProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(experienceReducer, undefined, loadExperienceState);

  useEffect(() => {
    saveExperienceState(state);
  }, [state]);

  return (
    <ExperienceContext.Provider value={{ state, dispatch }}>
      {children}
    </ExperienceContext.Provider>
  );
}

export function useExperience(): ExperienceContextValue {
  const ctx = useContext(ExperienceContext);
  if (!ctx) {
    throw new Error('useExperience must be used inside ExperienceProvider');
  }
  return ctx;
}

