import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowRight, CheckCircle2, Info, Mail, ShieldCheck, UserCheck } from 'lucide-react';
import { BOMBA_SAMPLE, FICTIONAL_EMPLOYEE, JOTFORM_COPY } from '../content/fictionalFixture';
import { getCopy } from '../content/i18n';
import { useExperience } from '../state/ExperienceContext';
import { playSfx } from '../audio/audioEngine';
import { NavigationBar } from '../components/NavigationBar';
import { KineticHeading } from '../components/KineticHeading';

gsap.registerPlugin(useGSAP);

export function SC06EmployeeSim() {
  const { state, dispatch } = useExperience();
  const bodyRef = useRef<HTMLDivElement>(null);
  const { sc06Step, trainingType, q2Answer, q3Answer } = state;
  const copy = getCopy(state.locale).sc06;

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
    { dependencies: [sc06Step] },
  );

  const selectAnswer = (question: 'q2' | 'q3', value: 'yes' | 'no') => {
    playSfx('select', state.audio.sfxEnabled);
    dispatch({ type: 'SET_ANSWER', payload: { question, value } });
  };

  const canSubmitQuestions = Boolean(q2Answer && q3Answer);

  return (
    <section aria-labelledby="sc06-heading" className="space-y-6">
      <div className="space-y-2">
        <KineticHeading
          id="sc06-heading"
          leadText={copy.leadText}
          accentText={copy.accentText}
          focusKey={sc06Step}
          className="text-3xl sm:text-4xl"
        />
        <p className="text-sm text-[#A8BDD9]">{copy.subtitle}</p>
      </div>

      <ol
        className="grid grid-cols-2 gap-2 sm:grid-cols-4"
        aria-label="Self-assessment simulation steps"
      >
        {copy.steps.map((step) => {
          const active = step.id === sc06Step;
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
          <span className="text-slate-600">{copy.noNetworkNote}</span>
        </div>

        <div ref={bodyRef} className="p-5 sm:p-7">
          {sc06Step === 'email' && (
            <div className="space-y-4">
              <div className="flex items-start gap-3 border-b border-slate-200 pb-4">
                <div className="rounded-xl bg-blue-50 p-2.5 text-[#2563EB]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Kirkpatrick Level 3 Application: Self-Assessment
                  </h2>
                  <p className="text-xs text-slate-600">{copy.emailFromLine}</p>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-slate-700">
                {copy.emailIntroPrefix} <strong>{BOMBA_SAMPLE.courseName}</strong> (
                {BOMBA_SAMPLE.displayDateRange}). {copy.emailIntroSuffix}
              </p>

              <ul className="list-disc space-y-1.5 pl-5 text-sm text-slate-700">
                {BOMBA_SAMPLE.objectives.map((obj) => (
                  <li key={obj}>{obj}</li>
                ))}
              </ul>

              <p className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs text-slate-600">
                {copy.emailLoginNote}
              </p>
            </div>
          )}

          {sc06Step === 'details' && (
            <div className="space-y-6">
              <div className="border-b border-slate-200 pb-3">
                <h2 className="text-xl font-bold text-slate-900">{JOTFORM_COPY.formTitle}</h2>
                <p className="text-sm text-slate-600">{JOTFORM_COPY.formSubtitle}</p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    id: 'emp-id',
                    label: JOTFORM_COPY.employeeIdLabel,
                    value: FICTIONAL_EMPLOYEE.employeeId,
                  },
                  {
                    id: 'emp-name',
                    label: JOTFORM_COPY.fullNameLabel,
                    value: FICTIONAL_EMPLOYEE.fullName,
                  },
                  {
                    id: 'emp-email',
                    label: JOTFORM_COPY.emailLabel,
                    value: FICTIONAL_EMPLOYEE.email,
                  },
                  {
                    id: 'emp-div',
                    label: JOTFORM_COPY.divisionLabel,
                    value: FICTIONAL_EMPLOYEE.division,
                  },
                  {
                    id: 'sup-name',
                    label: JOTFORM_COPY.supervisorNameLabel,
                    value: FICTIONAL_EMPLOYEE.supervisorName,
                  },
                  {
                    id: 'sup-email',
                    label: JOTFORM_COPY.supervisorEmailLabel,
                    value: FICTIONAL_EMPLOYEE.supervisorEmail,
                  },
                ].map((field) => (
                  <div key={field.id} className="space-y-1">
                    <label htmlFor={field.id} className="block text-xs font-semibold text-slate-700">
                      {field.label} <span className="text-red-600">*</span>
                    </label>
                    <input
                      id={field.id}
                      type="text"
                      readOnly
                      value={field.value}
                      className="tabular-nums-ui w-full cursor-not-allowed rounded-lg border border-slate-300 bg-slate-200/80 px-3 py-2 text-sm text-slate-700"
                    />
                  </div>
                ))}
              </div>

              <fieldset className="space-y-2 border-t border-slate-200 pt-4">
                <legend className="text-xs font-semibold text-slate-700">
                  {JOTFORM_COPY.trainingTypeLabel} <span className="text-red-600">*</span>{' '}
                  {copy.branchHint}
                </legend>
                <div className="flex flex-wrap gap-2">
                  {(['internal', 'external'] as const).map((branch) => {
                    const selected = trainingType === branch;
                    return (
                      <button
                        key={branch}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => {
                          playSfx('select', state.audio.sfxEnabled);
                          dispatch({ type: 'SET_TRAINING_TYPE', payload: branch });
                        }}
                        className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition active:scale-[0.98] ${
                          selected
                            ? 'border-[#2563EB] bg-[#2563EB] text-white shadow-[0_4px_12px_-3px_rgba(37,99,235,0.5)]'
                            : 'border-slate-300 bg-white text-blue-950 hover:border-[#2563EB] hover:bg-blue-50'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`inline-flex h-4 w-4 items-center justify-center rounded-full border-2 ${
                            selected ? 'border-white bg-white/20' : 'border-slate-400'
                          }`}
                        >
                          {selected && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                        </span>
                        <span>{branch === 'internal' ? copy.internalBtn : copy.externalBtn}</span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="grid gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2">
                <div className="space-y-1">
                  <label
                    htmlFor="training-date"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    {trainingType === 'internal'
                      ? JOTFORM_COPY.internalDateLabel
                      : JOTFORM_COPY.externalDateLabel}{' '}
                    <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="training-date"
                    type="text"
                    readOnly
                    value={
                      trainingType === 'internal'
                        ? BOMBA_SAMPLE.internalDate
                        : BOMBA_SAMPLE.externalDate
                    }
                    className="tabular-nums-ui w-full cursor-not-allowed rounded-lg border border-slate-300 bg-slate-200/80 px-3 py-2 text-sm text-slate-700"
                  />
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="training-prog"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    {trainingType === 'internal'
                      ? JOTFORM_COPY.internalProgrammeLabel
                      : JOTFORM_COPY.externalProgrammeLabel}{' '}
                    <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="training-prog"
                    type="text"
                    readOnly
                    value={BOMBA_SAMPLE.courseName}
                    className="w-full cursor-not-allowed rounded-lg border border-slate-300 bg-slate-200/80 px-3 py-2 text-sm text-slate-700"
                  />
                </div>

                {trainingType === 'external' && (
                  <div className="space-y-1 sm:col-span-2">
                    <label
                      htmlFor="external-other"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      {JOTFORM_COPY.externalIfNotListedLabel} {copy.optionalTag}
                    </label>
                    <input
                      id="external-other"
                      type="text"
                      readOnly
                      value={BOMBA_SAMPLE.externalOtherProgramme}
                      className="w-full cursor-not-allowed rounded-lg border border-slate-300 bg-slate-200/80 px-3 py-2 text-sm text-slate-700"
                    />
                  </div>
                )}

                <div className="space-y-1 sm:col-span-2">
                  <label
                    htmlFor="training-obj"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    {JOTFORM_COPY.learningObjectivesLabel} <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="training-obj"
                    readOnly
                    rows={2}
                    value={BOMBA_SAMPLE.objectivesSummary}
                    className="w-full resize-none cursor-not-allowed rounded-lg border border-slate-300 bg-slate-200/80 px-3 py-2 text-sm text-slate-700"
                  />
                </div>
              </div>
            </div>
          )}

          {sc06Step === 'questions' && (
            <div className="space-y-6">
              <div className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-xs text-blue-950">
                <strong>{copy.honestyBannerLead}</strong> {copy.honestyBannerBody}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="q1-input" className="block text-sm font-semibold text-slate-900">
                  {JOTFORM_COPY.q1Label} <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="q1-input"
                  readOnly
                  rows={2}
                  value={copy.q1Sample}
                  className="w-full resize-none cursor-not-allowed rounded-lg border border-slate-300 bg-slate-200/80 px-3 py-2 text-sm text-slate-700"
                />
              </div>

              <fieldset className="space-y-2.5 border-t border-slate-200 pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <legend className="text-sm font-semibold text-slate-900">
                    {JOTFORM_COPY.q2Label} <span className="text-red-600">*</span>
                  </legend>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                      q2Answer
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                        : 'border-blue-200 bg-blue-50 text-blue-950'
                    }`}
                  >
                    {q2Answer ? copy.answeredBadge : copy.selectOneBadge}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2.5 max-w-sm">
                  {(['yes', 'no'] as const).map((val) => {
                    const selected = q2Answer === val;
                    return (
                      <button
                        key={val}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => selectAnswer('q2', val)}
                        className={`inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition hover:-translate-y-0.5 active:scale-[0.98] ${
                          selected
                            ? 'border-[#2563EB] bg-[#2563EB] text-white shadow-[0_6px_14px_-4px_rgba(37,99,235,0.55)]'
                            : 'border-[#2563EB]/40 bg-white text-blue-950 shadow-[0_2px_8px_-2px_rgba(15,23,42,0.12)] hover:border-[#2563EB] hover:bg-blue-50'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 ${
                            selected ? 'border-white bg-white/20' : 'border-[#2563EB]/60'
                          }`}
                        >
                          {selected && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                        </span>
                        <span>{val === 'yes' ? copy.yesBtn : copy.noBtn}</span>
                      </button>
                    );
                  })}
                </div>
                <div aria-live="polite" className="space-y-1">
                  <p className="text-xs font-semibold text-slate-700">
                    {JOTFORM_COPY.elaborateLabel} <span className="text-red-600">*</span>
                  </p>
                  <div className="cursor-not-allowed rounded-lg border border-slate-300 bg-slate-200/80 px-3 py-2.5 text-sm text-slate-700">
                    {q2Answer ? copy.elaborations.q2[q2Answer] : copy.elaboratePlaceholder}
                  </div>
                </div>
              </fieldset>

              <fieldset className="space-y-2.5 border-t border-slate-200 pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <legend className="text-sm font-semibold text-slate-900">
                    {JOTFORM_COPY.q3Label} <span className="text-red-600">*</span>
                  </legend>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                      q3Answer
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                        : 'border-blue-200 bg-blue-50 text-blue-950'
                    }`}
                  >
                    {q3Answer ? copy.answeredBadge : copy.selectOneBadge}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2.5 max-w-sm">
                  {(['yes', 'no'] as const).map((val) => {
                    const selected = q3Answer === val;
                    return (
                      <button
                        key={val}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => selectAnswer('q3', val)}
                        className={`inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition hover:-translate-y-0.5 active:scale-[0.98] ${
                          selected
                            ? 'border-[#2563EB] bg-[#2563EB] text-white shadow-[0_6px_14px_-4px_rgba(37,99,235,0.55)]'
                            : 'border-[#2563EB]/40 bg-white text-blue-950 shadow-[0_2px_8px_-2px_rgba(15,23,42,0.12)] hover:border-[#2563EB] hover:bg-blue-50'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 ${
                            selected ? 'border-white bg-white/20' : 'border-[#2563EB]/60'
                          }`}
                        >
                          {selected && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                        </span>
                        <span>{val === 'yes' ? copy.yesBtn : copy.noBtn}</span>
                      </button>
                    );
                  })}
                </div>
                <div aria-live="polite" className="space-y-1">
                  <p className="text-xs font-semibold text-slate-700">
                    {JOTFORM_COPY.elaborateLabel} <span className="text-red-600">*</span>
                  </p>
                  <div className="cursor-not-allowed rounded-lg border border-slate-300 bg-slate-200/80 px-3 py-2.5 text-sm text-slate-700">
                    {q3Answer ? copy.elaborations.q3[q3Answer] : copy.elaboratePlaceholder}
                  </div>
                </div>
              </fieldset>
            </div>
          )}

          {sc06Step === 'handoff' && (
            <div className="space-y-5">
              <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-600" aria-hidden="true" />
                <div className="space-y-1">
                  <h2 className="text-lg font-bold text-emerald-950">{copy.handoffTitle}</h2>
                  <p className="text-sm text-emerald-950">
                    {copy.handoffBody(FICTIONAL_EMPLOYEE.supervisorName)}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-900">
                  <UserCheck className="h-5 w-5 text-[#2563EB]" aria-hidden="true" />
                  <span>{FICTIONAL_EMPLOYEE.fullName}</span>
                </div>
                <div className="relative flex-1 h-1.5 rounded-full bg-slate-200 overflow-hidden">
                  <div className="animate-pulse-sweep h-full w-1/2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#22D3EE]" />
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-900">
                  <ArrowRight className="h-4 w-4 text-[#2563EB] hidden sm:block" aria-hidden="true" />
                  <ShieldCheck className="h-5 w-5 text-[#2563EB]" aria-hidden="true" />
                  <span>{FICTIONAL_EMPLOYEE.supervisorName}</span>
                </div>
              </div>

              <dl className="grid gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm sm:grid-cols-3">
                <div>
                  <dt className="text-xs font-semibold text-slate-600">{copy.summaryBranch}</dt>
                  <dd className="font-semibold text-slate-900">{copy.branchLabel(trainingType)}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-slate-600">{copy.summaryQ2}</dt>
                  <dd className="font-semibold text-slate-900">{copy.yesNoWord(q2Answer)}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-slate-600">{copy.summaryQ3}</dt>
                  <dd className="font-semibold text-slate-900">{copy.yesNoWord(q3Answer)}</dd>
                </div>
              </dl>

              <p className="text-xs text-slate-600">{copy.handoffDisclaimer}</p>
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
          sc06Step === 'email'
            ? copy.ctaEmail
            : sc06Step === 'details'
              ? copy.ctaDetails
              : sc06Step === 'questions'
                ? copy.ctaQuestions
                : copy.ctaHandoff
        }
        primaryDisabled={sc06Step === 'questions' && !canSubmitQuestions}
        lockedHint={sc06Step === 'questions' && !canSubmitQuestions ? copy.lockedHint : undefined}
        onPrimary={() => {
          playSfx(sc06Step === 'questions' ? 'complete' : 'click', state.audio.sfxEnabled);
          dispatch({ type: 'NEXT' });
        }}
      />
    </section>
  );
}
