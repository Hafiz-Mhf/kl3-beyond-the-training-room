import { ExperienceProvider, useExperience } from './state/ExperienceContext';
import { SceneShell } from './components/SceneShell';
import { SC01Portal } from './scenes/SC01Portal';
import { SC02Journey } from './scenes/SC02Journey';
import { SC03Bridge } from './scenes/SC03Bridge';
import { SC04Action } from './scenes/SC04Action';
import { SC05Assessment } from './scenes/SC05Assessment';
import { SC06EmployeeSim } from './scenes/SC06EmployeeSim';
import { SC07SupervisorSim } from './scenes/SC07SupervisorSim';
import { SC08Close } from './scenes/SC08Close';

function ActiveScene() {
  const { state } = useExperience();
  switch (state.sceneId) {
    case 'SC01':
      return <SC01Portal />;
    case 'SC02':
      return <SC02Journey />;
    case 'SC03':
      return <SC03Bridge />;
    case 'SC04':
      return <SC04Action />;
    case 'SC05':
      return <SC05Assessment />;
    case 'SC06':
      return <SC06EmployeeSim />;
    case 'SC07':
      return <SC07SupervisorSim />;
    case 'SC08':
      return <SC08Close />;
  }
}

export function App() {
  return (
    <ExperienceProvider>
      <SceneShell>
        <ActiveScene />
      </SceneShell>
    </ExperienceProvider>
  );
}
