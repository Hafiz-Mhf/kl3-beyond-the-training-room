import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowRight, Briefcase, GraduationCap, Sparkles } from 'lucide-react';
import { useExperience } from '../state/ExperienceContext';
import { playSfx } from '../audio/audioEngine';
import { getCopy } from '../content/i18n';
import { NavigationBar } from '../components/NavigationBar';
import { KineticHeading } from '../components/KineticHeading';
import { ParticleBurst } from '../components/ParticleBurst';

gsap.registerPlugin(useGSAP);

export function SC03Bridge() {
  const { state, dispatch } = useExperience();
  const containerRef = useRef<HTMLElement>(null);
  const orbRef = useRef<SVGCircleElement>(null);
  const [burstKey, setBurstKey] = useState(0);
  const connected = state.sc03BridgeConnected;
  const fullCopy = getCopy(state.locale);
  const copy = fullCopy.sc03;

  useGSAP(
    () => {
      if (!connected) return;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        gsap.set('.bridge-arc', { strokeDashoffset: 0, opacity: 1 });
        gsap.set(orbRef.current, { attr: { cx: 328, cy: 98 }, opacity: 1 });
        return;
      }

      const tl = gsap.timeline();
      tl.fromTo(
        '.bridge-arc',
        { strokeDashoffset: 380, opacity: 0.55 },
        { strokeDashoffset: 0, opacity: 1, duration: 0.72, ease: 'power3.out' },
      );

      const proxy = { t: 0 };
      tl.to(
        proxy,
        {
          t: 1,
          duration: 0.72,
          ease: 'power2.inOut',
          onUpdate: () => {
            if (!orbRef.current) return;
            const t = proxy.t;
            const inv = 1 - t;
            const x = inv * inv * 12 + 2 * inv * t * 170 + t * t * 328;
            const y = inv * inv * 98 + 2 * inv * t * 8 + t * t * 98;
            orbRef.current.setAttribute('cx', x.toFixed(1));
            orbRef.current.setAttribute('cy', y.toFixed(1));
          },
        },
        0.08,
      );
    },
    { scope: containerRef, dependencies: [connected] },
  );

  const handleConnect = () => {
    playSfx('connect', state.audio.sfxEnabled);
    setBurstKey((k) => k + 1);
    dispatch({ type: 'INTERACT_BRIDGE' });
  };

  return (
    <section ref={containerRef} aria-labelledby="sc03-heading" className="space-y-8">
      <ParticleBurst trigger={burstKey} count={28} />

      <div className="space-y-3 text-center">
        <KineticHeading
          id="sc03-heading"
          leadText={copy.leadText}
          accentText={copy.accentText}
          className="text-4xl sm:text-6xl"
        />
        <p className="mx-auto max-w-[54ch] text-base text-[#A8BDD9] sm:text-lg">{copy.subtitle}</p>
      </div>

      <div className="surface-depth rounded-2xl border border-white/15 bg-[radial-gradient(ellipse_at_50%_0%,#132D6B_0%,#0B1D45_65%)] p-6 sm:p-9">
        <div className="grid items-center gap-6 md:grid-cols-[1fr_1.5fr_1fr]">
          <div className="flex flex-col items-center text-center space-y-2">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[#22D3EE]/50 bg-[#06112E]/90 text-[#22D3EE]">
              <GraduationCap className="h-7 w-7" aria-hidden="true" />
            </span>
            <h2 className="text-xl font-bold text-[#F8FAFC]">{copy.trainingTitle}</h2>
            <p className="text-sm text-[#A8BDD9]">{copy.trainingSub}</p>
          </div>

          <div className="flex flex-col items-center justify-center">
            <svg
              viewBox="0 0 340 132"
              role="img"
              aria-label={connected ? copy.bridgeConnectedAria : copy.bridgeGapAria}
              className="w-full max-w-[340px] h-auto"
            >
              <line
                x1="12"
                y1="98"
                x2="328"
                y2="98"
                stroke="rgba(168,189,217,0.28)"
                strokeWidth="3"
                strokeDasharray="6 6"
              />
              {connected && (
                <>
                  <path
                    className="bridge-arc"
                    d="M12 98 Q170 8 328 98"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="5.5"
                    strokeDasharray="380"
                    strokeLinecap="round"
                  />
                  <line
                    x1="90"
                    y1="64"
                    x2="90"
                    y2="98"
                    stroke="#67E8F9"
                    strokeOpacity="0.45"
                    strokeWidth="1.5"
                  />
                  <line
                    x1="170"
                    y1="53"
                    x2="170"
                    y2="98"
                    stroke="#67E8F9"
                    strokeOpacity="0.6"
                    strokeWidth="1.5"
                  />
                  <line
                    x1="250"
                    y1="64"
                    x2="250"
                    y2="98"
                    stroke="#67E8F9"
                    strokeOpacity="0.45"
                    strokeWidth="1.5"
                  />
                  <line
                    className="bridge-arc"
                    x1="12"
                    y1="98"
                    x2="328"
                    y2="98"
                    stroke="#2563EB"
                    strokeWidth="5"
                    strokeDasharray="380"
                    strokeLinecap="round"
                  />
                  <circle
                    ref={orbRef}
                    cx="12"
                    cy="98"
                    r="8"
                    fill="#E0F2FE"
                    stroke="#22D3EE"
                    strokeWidth="3"
                  />
                </>
              )}
            </svg>

            {!connected && (
              <button
                type="button"
                onClick={handleConnect}
                className="group btn-primary-depth mt-3 inline-flex min-h-[50px] items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm sm:text-base font-semibold text-white ring-2 ring-[#22D3EE]/45 ring-offset-2 ring-offset-[#0B1D45] transition hover:bg-[#1D4ED8] hover:-translate-y-0.5 active:scale-[0.98]"
              >
                <Sparkles className="h-4 w-4 text-[#67E8F9]" aria-hidden="true" />
                <span>{copy.connectBtn}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            )}
          </div>

          <div className="flex flex-col items-center text-center space-y-2">
            <span
              className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl border transition ${
                connected
                  ? 'border-[#22D3EE] bg-[#102657] text-[#22D3EE] shadow-[0_0_24px_-4px_rgba(34,211,238,0.6)]'
                  : 'border-white/20 bg-[#06112E]/90 text-[#A8BDD9]'
              }`}
            >
              <Briefcase className="h-7 w-7" aria-hidden="true" />
            </span>
            <h2 className="text-xl font-bold text-[#F8FAFC]">{copy.workplaceTitle}</h2>
            <p className="text-sm text-[#A8BDD9]">{copy.workplaceSub}</p>
          </div>
        </div>

        <div
          aria-live="polite"
          className={`mt-7 border-t pt-5 text-center transition ${
            connected ? 'border-[#22D3EE]/40 text-[#F8FAFC]' : 'border-white/10 text-[#A8BDD9]'
          }`}
        >
          {connected ? (
            <p className="mx-auto max-w-[60ch] text-base leading-relaxed">
              <strong className="text-[#22D3EE]">{copy.definitionPrefix}</strong>{' '}
              {copy.definitionBody}
            </p>
          ) : (
            <p className="text-sm">{copy.promptIdle}</p>
          )}
        </div>
      </div>

      <NavigationBar
        showBack
        onBack={() => {
          playSfx('click', state.audio.sfxEnabled);
          dispatch({ type: 'BACK' });
        }}
        primaryLabel={connected ? fullCopy.shell.continue : undefined}
        lockedHint={!connected ? copy.lockedHint : undefined}
        onPrimary={
          connected
            ? () => {
                playSfx('click', state.audio.sfxEnabled);
                dispatch({ type: 'NEXT' });
              }
            : undefined
        }
      />
    </section>
  );
}
