import { ExperienceProvider, useExperience } from './state/ExperienceContext';
import { SceneShell } from './components/SceneShell';
import { SC01Portal } from './scenes/SC01Portal';
import { SC02Journey } from './scenes/SC02Journey';
import { SC03Bridge } from './scenes/SC03Bridge';
import { SC04Action } from './scenes/SC04Action';
import { SC05EmployeeSim } from './scenes/SC05EmployeeSim';
import { SC06SupervisorSim } from './scenes/SC06SupervisorSim';
import { SC07Close } from './scenes/SC07Close';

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
      return <SC05EmployeeSim />;
    case 'SC06':
      return <SC06SupervisorSim />;
    case 'SC07':
      return <SC07Close />;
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
