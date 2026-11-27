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

export function SC06SupervisorSim() {
  const { state, dispatch } = useExperience();
  const bodyRef = useRef<HTMLDivElement>(null);
  const { supervisorStep, trainingType, q2Answer, q3Answer } = state;
  const fullCopy = getCopy(state.locale);
  const copy = fullCopy.sc06;
  const empCopy = fullCopy.sc05;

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
    { dependencies: [supervisorStep] },
  );

  const resolvedQ2 = q2Answer ?? 'yes';
  const resolvedQ3 = q3Answer ?? 'yes';

  return (
    <section aria-labelledby="sc06-heading" className="space-y-5 sm:space-y-6">
      <div className="space-y-1.5 sm:space-y-2">
        <KineticHeading
          id="sc06-heading"
          leadText={copy.leadText}
          accentText={copy.accentText}
          focusKey={supervisorStep}
          className="text-[1.75rem] leading-tight sm:text-4xl"
        />
        <p className="text-sm sm:text-base text-[#52667E]">{copy.subtitle}</p>
      </div>

      <ol
        className="grid grid-cols-3 gap-1.5 sm:gap-2"
        aria-label="Supervisor assessment simulation steps"
      >
        {copy.steps.map((step) => {
          const active = step.id === supervisorStep;
          return (
            <li
              key={step.id}
              aria-current={active ? 'step' : undefined}
              className={`tabular-nums-ui flex items-center rounded-xl border px-2 sm:px-3 py-2 text-[11px] sm:text-xs font-semibold leading-snug ${
                active
                  ? 'border-[#007D87] bg-[#007D87] text-white shadow-[0_6px_14px_-6px_rgba(0,125,135,0.45)]'
                  : 'border-[#D3E3ED] bg-white text-[#52667E]'
              }`}
            >
              {step.label}
            </li>
          );
        })}
      </ol>

      <div className="paper-depth rounded-2xl border border-[#D3E3ED] bg-white text-[#092354] overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D3E3ED] bg-[#F2F8FC] px-4 py-2.5 text-xs font-semibold text-[#092354]">
          <span className="inline-flex items-center gap-1.5">
            <Info className="h-4 w-4 text-[#007D87]" aria-hidden="true" />
            {copy.simBadge}
          </span>
          <span className="text-[#52667E]">{copy.conceptualTag}</span>
        </div>

        <div ref={bodyRef} className="p-5 sm:p-7">
          {supervisorStep === 'notification' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#D3E3ED] pb-4">
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-[#E8F4FA] p-2.5 text-[#007D87]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-0.5">
                    <h2 className="text-lg font-bold text-[#092354]">
                      {SUPERVISOR_COPY.emailSubject}
                    </h2>
                    <p className="text-xs text-[#52667E]">From: {SUPERVISOR_COPY.emailSender}</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F4FA] px-2.5 py-1 text-xs font-semibold text-[#005B63]">
                  <span className="h-2 w-2 rounded-full bg-[#007D87]" aria-hidden="true" />
                  {copy.slaBadge}
                </span>
              </div>

              <div className="rounded-xl border border-[#D3E3ED] bg-[#F4F9FC] p-5 space-y-4">
                <p className="text-sm font-medium text-[#092354]">{SUPERVISOR_COPY.instruction}</p>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      playSfx('click', state.audio.sfxEnabled);
                      dispatch({ type: 'NEXT' });
                    }}
                    className="group btn-primary-depth inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#007D87] px-6 py-2.5 text-sm font-semibold text-white ring-2 ring-[#38D5E5]/45 ring-offset-2 ring-offset-[#F4F9FC] transition hover:bg-[#00646C] hover:-translate-y-0.5 active:scale-[0.98]"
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
                    className="min-h-[46px] rounded-xl border border-[#C1D7E6] bg-white px-5 py-2 text-sm font-medium text-[#52667E] cursor-not-allowed"
                  >
                    {copy.goToInboxBtn}
                  </button>
                </div>
              </div>

              <p className="text-xs text-[#52667E]">{copy.emailHelper}</p>
            </div>
          )}

          {supervisorStep === 'review' && (
            <div className="space-y-5">
              <div className="rounded-xl border border-[#D3E3ED] overflow-hidden">
                <div className="h-1.5 bg-orange-500" />
                <div className="p-4 sm:p-5 space-y-4">
                  <h2 className="text-lg font-bold text-[#092354]">{JOTFORM_COPY.formTitle}</h2>

                  <dl className="grid gap-3 text-sm sm:grid-cols-2 border-b border-[#D3E3ED] pb-4">
                    <div>
                      <dt className="text-xs font-semibold text-[#52667E]">
                        {JOTFORM_COPY.employeeIdLabel}
                      </dt>
                      <dd className="tabular-nums-ui font-medium text-[#092354]">
                        {FICTIONAL_EMPLOYEE.employeeId}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-[#52667E]">
                        {JOTFORM_COPY.fullNameLabel}
                      </dt>
                      <dd className="font-medium text-[#092354]">{FICTIONAL_EMPLOYEE.fullName}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-[#52667E]">
                        {JOTFORM_COPY.divisionLabel}
                      </dt>
                      <dd className="inline-flex rounded bg-[#E0F7FA] px-2 py-0.5 text-xs font-semibold text-[#005B63]">
                        {FICTIONAL_EMPLOYEE.division}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-[#52667E]">
                        {copy.trainingFieldLabel}
                      </dt>
                      <dd className="font-medium text-[#092354]">
                        {BOMBA_SAMPLE.courseName} ({empCopy.branchLabel(trainingType)})
                      </dd>
                    </div>
                  </dl>

                  <div className="space-y-3 text-sm">
                    <div>
                      <p className="text-xs font-semibold text-[#52667E]">{copy.q1SummaryLabel}</p>
                      <p className="text-[#092354]">{empCopy.q1Sample}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#52667E]">
                        {copy.q2SummaryLabel}{' '}
                        <span className="uppercase text-[#00737D]">
                          {empCopy.yesNoWord(resolvedQ2)}
                        </span>
                      </p>
                      <p className="text-[#092354]">{empCopy.elaborations.q2[resolvedQ2]}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#52667E]">
                        {copy.q3SummaryLabel}{' '}
                        <span className="uppercase text-[#00737D]">
                          {empCopy.yesNoWord(resolvedQ3)}
                        </span>
                      </p>
                      <p className="text-[#092354]">{empCopy.elaborations.q3[resolvedQ3]}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {supervisorStep === 'responsibilities' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-6 w-6 text-[#007D87]" aria-hidden="true" />
                <h2 className="text-lg font-bold text-[#092354]">{copy.respHeading}</h2>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {copy.responsibilities.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-[#D3E3ED] bg-[#F4F9FC] p-4 space-y-1.5"
                  >
                    <p className="flex items-center gap-1.5 text-sm font-bold text-[#092354]">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#0F766E]"
                        aria-hidden="true"
                      />
                      {item.title}
                    </p>
                    <p className="text-sm text-[#334155]">{item.detail}</p>
                  </div>
                ))}
              </div>

              <p className="rounded-xl border border-[#B9DCEB] bg-[#E8F4FA] p-3 text-xs text-[#092354]">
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
          supervisorStep === 'notification'
            ? undefined
            : supervisorStep === 'review'
              ? copy.ctaReview
              : copy.ctaResp
        }
        lockedHint={supervisorStep === 'notification' ? copy.lockedHint : undefined}
        onPrimary={
          supervisorStep === 'notification'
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

