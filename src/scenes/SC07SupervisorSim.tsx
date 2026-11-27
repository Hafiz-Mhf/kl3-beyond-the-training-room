import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowRight, CheckCircle2, Info, Mail, ShieldCheck } from 'lucide-react';
import {
  BOMBA_SAMPLE,
  FICTIONAL_EMPLOYEE,
  JOTFORM_COPY,
  SUPERVISOR_COPY,
} from '../content/fictionalFixture';
import { getCopy } from '../content/i18n';
import { useExperience } from '../state/ExperienceContext';
import { playSfx } from '../audio/audioEngine';
import { NavigationBar } from '../components/NavigationBar';
import { KineticHeading } from '../components/KineticHeading';

gsap.registerPlugin(useGSAP);

export function SC07SupervisorSim() {
  const { state, dispatch } = useExperience();
  const bodyRef = useRef<HTMLDivElement>(null);
  const { sc07Step, trainingType, q2Answer, q3Answer } = state;
  const fullCopy = getCopy(state.locale);
  const copy = fullCopy.sc07;
  const sc06Copy = fullCopy.sc06;

  useGSAP(
    () => {
      if (!bodyRef.current) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      gsap.fromTo(
        bodyRef.current,
        { x: 12, opacity: 0.85 },
        { x: 0, opacity: 1, duration: 0.28, ease: 'power3.out' },
      );
    },
    { dependencies: [sc07Step] },
  );

  const resolvedQ2 = q2Answer ?? 'yes';
  const resolvedQ3 = q3Answer ?? 'yes';

  return (
    <section aria-labelledby="sc07-heading" className="space-y-6">
      <div className="space-y-2">
        <KineticHeading
          id="sc07-heading"
          leadText={copy.leadText}
          accentText={copy.accentText}
          focusKey={sc07Step}
          className="text-3xl sm:text-4xl"
        />
        <p className="text-sm text-[#A8BDD9]">{copy.subtitle}</p>
      </div>

      <ol className="grid grid-cols-3 gap-2" aria-label="Supervisor validation simulation steps">
        {copy.steps.map((step) => {
          const active = step.id === sc07Step;
          return (
            <li
              key={step.id}
              aria-current={active ? 'step' : undefined}
              className={`tabular-nums-ui rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                active
                  ? 'border-[#22D3EE] bg-[#102657] text-[#22D3EE]'
                  : 'border-white/15 bg-[#0B1D45]/60 text-[#A8BDD9]'
              }`}
            >
              {step.label}
            </li>
          );
        })}
      </ol>

      <div className="paper-depth rounded-2xl border border-slate-200 bg-white text-slate-900 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-100/90 px-4 py-2.5 text-xs font-semibold text-slate-700">
          <span className="inline-flex items-center gap-1.5">
            <Info className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
            {copy.simBadge}
          </span>
          <span className="text-slate-600">{copy.conceptualTag}</span>
        </div>

        <div ref={bodyRef} className="p-5 sm:p-7">
          {sc07Step === 'notification' && (
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-4">
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-blue-50 p-2.5 text-[#2563EB]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-0.5">
                    <h2 className="text-lg font-bold text-slate-900">
                      {SUPERVISOR_COPY.emailSubject}
                    </h2>
                    <p className="text-xs text-slate-600">From: {SUPERVISOR_COPY.emailSender}</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-950">
                  <span className="h-2 w-2 rounded-full bg-[#2563EB]" aria-hidden="true" />
                  {copy.slaBadge}
                </span>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-4">
                <p className="text-sm font-medium text-slate-900">{SUPERVISOR_COPY.instruction}</p>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      playSfx('click', state.audio.sfxEnabled);
                      dispatch({ type: 'NEXT' });
                    }}
                    className="group btn-primary-depth inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-2.5 text-sm font-semibold text-white ring-2 ring-[#2563EB]/30 ring-offset-2 ring-offset-slate-50 transition hover:bg-[#1D4ED8] hover:-translate-y-0.5 active:scale-[0.98]"
                  >
                    <span>{copy.viewTaskBtn}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                  <button
                    type="button"
                    disabled
                    title={copy.goToInboxTitle}
                    className="min-h-[46px] rounded-xl border border-slate-300 bg-white px-5 py-2 text-sm font-medium text-slate-600 cursor-not-allowed"
                  >
                    {copy.goToInboxBtn}
                  </button>
                </div>
              </div>

              <p className="text-xs text-slate-600">{copy.emailHelper}</p>
            </div>
          )}

          {sc07Step === 'review' && (
            <div className="space-y-5">
              <div className="rounded-xl border border-slate-200 overflow-hidden">
                <div className="h-1.5 bg-orange-500" />
                <div className="p-4 sm:p-5 space-y-4">
                  <h2 className="text-lg font-bold text-slate-900">{JOTFORM_COPY.formTitle}</h2>

                  <dl className="grid gap-3 text-sm sm:grid-cols-2 border-b border-slate-200 pb-4">
                    <div>
                      <dt className="text-xs font-semibold text-slate-600">
                        {JOTFORM_COPY.employeeIdLabel}
                      </dt>
                      <dd className="tabular-nums-ui font-medium text-slate-900">
                        {FICTIONAL_EMPLOYEE.employeeId}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-slate-600">
                        {JOTFORM_COPY.fullNameLabel}
                      </dt>
                      <dd className="font-medium text-slate-900">{FICTIONAL_EMPLOYEE.fullName}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-slate-600">
                        {JOTFORM_COPY.divisionLabel}
                      </dt>
                      <dd className="inline-flex rounded bg-sky-100 px-2 py-0.5 text-xs font-semibold text-sky-950">
                        {FICTIONAL_EMPLOYEE.division}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-slate-600">
                        {copy.trainingFieldLabel}
                      </dt>
                      <dd className="font-medium text-slate-900">
                        {BOMBA_SAMPLE.courseName} ({sc06Copy.branchLabel(trainingType)})
                      </dd>
                    </div>
                  </dl>

                  <div className="space-y-3 text-sm">
                    <div>
                      <p className="text-xs font-semibold text-slate-600">{copy.q1SummaryLabel}</p>
                      <p className="text-slate-800">{sc06Copy.q1Sample}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-600">
                        {copy.q2SummaryLabel}{' '}
                        <span className="uppercase text-[#2563EB]">
                          {sc06Copy.yesNoWord(resolvedQ2)}
                        </span>
                      </p>
                      <p className="text-slate-800">{sc06Copy.elaborations.q2[resolvedQ2]}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-600">
                        {copy.q3SummaryLabel}{' '}
                        <span className="uppercase text-[#2563EB]">
                          {sc06Copy.yesNoWord(resolvedQ3)}
                        </span>
                      </p>
                      <p className="text-slate-800">{sc06Copy.elaborations.q3[resolvedQ3]}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {sc07Step === 'responsibilities' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-6 w-6 text-[#2563EB]" aria-hidden="true" />
                <h2 className="text-lg font-bold text-slate-900">{copy.respHeading}</h2>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {copy.responsibilities.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1.5"
                  >
                    <p className="flex items-center gap-1.5 text-sm font-bold text-slate-900">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-emerald-600"
                        aria-hidden="true"
                      />
                      {item.title}
                    </p>
                    <p className="text-sm text-slate-700">{item.detail}</p>
                  </div>
                ))}
              </div>

              <p className="rounded-xl border border-blue-200 bg-blue-50 p-3 text-xs text-blue-950">
                {copy.conceptualNote}
              </p>
            </div>
          )}
        </div>
      </div>

      <NavigationBar
        showBack
        onBack={() => {
          playSfx('click', state.audio.sfxEnabled);
          dispatch({ type: 'BACK' });
        }}
        primaryLabel={
          sc07Step === 'notification'
            ? undefined
            : sc07Step === 'review'
              ? copy.ctaReview
              : copy.ctaResp
        }
        lockedHint={sc07Step === 'notification' ? copy.lockedHint : undefined}
        onPrimary={
          sc07Step === 'notification'
            ? undefined
            : () => {
                playSfx('click', state.audio.sfxEnabled);
                dispatch({ type: 'NEXT' });
              }
        }
      />
    </section>
  );
}
