import { Suspense, lazy, useEffect } from 'react';
import { ExperienceProvider, useExperience } from './state/ExperienceContext';
import { SceneShell } from './components/SceneShell';
import { SC01Portal } from './scenes/SC01Portal';

const loadModel = () => import('./scenes/SCModelKirkpatrick');
const loadSC02 = () => import('./scenes/SC02Journey');
const loadSC03 = __INCLUDE_WHY_KL3_SCENE__ ? () => import('./scenes/SC03Bridge') : null;
const loadSC04 = () => import('./scenes/SC04Action');
const loadSC05 = () => import('./scenes/SC05EmployeeSim');
const loadSC06 = () => import('./scenes/SC06SupervisorSim');
const loadSC07 = () => import('./scenes/SC07Close');

const SCModelKirkpatrick = lazy(() =>
  loadModel().then((m) => ({ default: m.SCModelKirkpatrick })),
);
const SC02Journey = lazy(() => loadSC02().then((m) => ({ default: m.SC02Journey })));
const SC03Bridge = loadSC03 ? lazy(() => loadSC03().then((m) => ({ default: m.SC03Bridge }))) : null;
const SC04Action = lazy(() => loadSC04().then((m) => ({ default: m.SC04Action })));
const SC05EmployeeSim = lazy(() => loadSC05().then((m) => ({ default: m.SC05EmployeeSim })));
const SC06SupervisorSim = lazy(() => loadSC06().then((m) => ({ default: m.SC06SupervisorSim })));
const SC07Close = lazy(() => loadSC07().then((m) => ({ default: m.SC07Close })));

function SceneFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="mx-auto flex min-h-[280px] w-full max-w-3xl items-center justify-center"
    >
      <span className="h-7 w-7 animate-spin rounded-full border-2 border-[#D3E3ED] border-t-[#007D87]" />
      <span className="sr-only">Loading scene</span>
    </div>
  );
}

function ActiveScene() {
  const { state } = useExperience();

  useEffect(() => {
    const prefetchAll = () => {
      void loadModel();
      void loadSC02();
      if (loadSC03) void loadSC03();
      void loadSC04();
      void loadSC05();
      void loadSC06();
      void loadSC07();
    };
    const w = window as unknown as {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof w.requestIdleCallback === 'function') {
      const id = w.requestIdleCallback(prefetchAll, { timeout: 1500 });
      return () => w.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(prefetchAll, 350);
    return () => window.clearTimeout(timer);
  }, []);

  if (state.sceneId === 'SC01') {
    return <SC01Portal />;
  }

  return (
    <Suspense fallback={<SceneFallback />}>
      {state.sceneId === 'MODEL' && <SCModelKirkpatrick />}
      {state.sceneId === 'SC02' && <SC02Journey />}
      {SC03Bridge && state.sceneId === 'SC03' && <SC03Bridge />}
      {state.sceneId === 'SC04' && <SC04Action />}
      {state.sceneId === 'SC05' && <SC05EmployeeSim />}
      {state.sceneId === 'SC06' && <SC06SupervisorSim />}
      {state.sceneId === 'SC07' && <SC07Close />}
    </Suspense>
  );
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
