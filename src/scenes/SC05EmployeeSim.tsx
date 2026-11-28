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

export function SC05EmployeeSim() {
  const { state, dispatch } = useExperience();
  const bodyRef = useRef<HTMLDivElement>(null);
  const { employeeStep, trainingType, q2Answer, q3Answer } = state;
  const copy = getCopy(state.locale).sc05;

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
    { dependencies: [employeeStep] },
  );

  const selectAnswer = (question: 'q2' | 'q3', value: 'yes' | 'no') => {
    playSfx('select', state.audio.sfxEnabled);
    dispatch({ type: 'SET_ANSWER', payload: { question, value } });
  };

  const canSubmitQuestions = Boolean(q2Answer && q3Answer);

  return (
    <section aria-labelledby="sc05-heading" className="space-y-5 sm:space-y-6">
      <div className="space-y-2 sm:space-y-2.5">
        <KineticHeading
          id="sc05-heading"
          leadText={copy.leadText}
          accentText={copy.accentText}
          focusKey={employeeStep}
          className="text-[1.75rem] leading-tight sm:text-4xl"
        />
        <div className="max-w-[68ch] space-y-1.5 text-sm sm:text-base leading-relaxed">
          <p className="text-[#092354] font-medium">{copy.subtitleLead}</p>
          <p className="text-[#52667E]">{copy.subtitleAction}</p>
        </div>
      </div>

      <ol
        className="grid grid-cols-2 gap-1.5 sm:gap-2 sm:grid-cols-4"
        aria-label="Self-assessment simulation steps"
      >
        {copy.steps.map((step) => {
          const active = step.id === employeeStep;
          return (
            <li
              key={step.id}
              aria-current={active ? 'step' : undefined}
              className={`tabular-nums-ui flex items-center rounded-xl border px-2.5 sm:px-3 py-2 text-[11px] sm:text-xs font-semibold leading-snug ${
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
          <span className="text-[#52667E]">{copy.noNetworkNote}</span>
        </div>

        <div ref={bodyRef} className="p-5 sm:p-7">
          {employeeStep === 'email' && (
            <div className="space-y-4">
              <div className="flex items-start gap-3 border-b border-[#D3E3ED] pb-4">
                <div className="rounded-xl bg-[#E8F4FA] p-2.5 text-[#007D87]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-[#092354]">
                    Kirkpatrick Level 3 Application: Self-Assessment
                  </h2>
                  <p className="text-xs text-[#52667E]">{copy.emailFromLine}</p>
                </div>
              </div>

              <div className="rounded-xl border border-[#B9DCEB] bg-[#E8F4FA] px-4 py-3 text-xs leading-relaxed text-[#092354]">
                <strong className="text-[#00646C]">{copy.windowBannerLead}</strong> {copy.windowBannerBody}
              </div>

              <p className="text-sm leading-relaxed text-[#334155]">
                {copy.emailIntroPrefix} <strong className="text-[#092354]">{BOMBA_SAMPLE.courseName}</strong> (
                {BOMBA_SAMPLE.displayDateRange}). {copy.emailIntroSuffix}
              </p>

              <ul className="list-disc space-y-1.5 pl-5 text-sm text-[#334155]">
                {BOMBA_SAMPLE.objectives.map((obj) => (
                  <li key={obj}>{obj}</li>
                ))}
              </ul>

              <p className="rounded-xl bg-[#F4F9FC] border border-[#D3E3ED] p-3 text-xs text-[#52667E]">
                {copy.emailLoginNote}
              </p>
            </div>
          )}

          {employeeStep === 'details' && (
            <div className="space-y-6">
              <div className="border-b border-[#D3E3ED] pb-3">
                <h2 className="text-xl font-bold text-[#092354]">{JOTFORM_COPY.formTitle}</h2>
                <p className="text-sm text-[#52667E]">{JOTFORM_COPY.formSubtitle}</p>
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
                    <label htmlFor={field.id} className="block text-xs font-semibold text-[#334155]">
                      {field.label} <span className="text-red-600">*</span>
                    </label>
                    <input
                      id={field.id}
                      type="text"
                      readOnly
                      value={field.value}
                      className="tabular-nums-ui w-full cursor-not-allowed rounded-lg border border-[#CBDCE7] bg-[#EBF2F7] px-3 py-2 text-sm text-[#334155]"
                    />
                  </div>
                ))}
              </div>

              <fieldset className="space-y-2 border-t border-[#D3E3ED] pt-4">
                <legend className="text-xs font-semibold text-[#334155]">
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
                            ? 'border-[#007D87] bg-[#007D87] text-white shadow-[0_6px_14px_-5px_rgba(0,125,135,0.45)]'
                            : 'border-[#C1D7E6] bg-white text-[#092354] hover:border-[#007D87] hover:bg-[#EDF9FB]'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`inline-flex h-4 w-4 items-center justify-center rounded-full border-2 ${
                            selected ? 'border-white bg-white/20' : 'border-[#52667E]'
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

              <div className="grid gap-4 rounded-xl border border-[#D3E3ED] bg-[#F4F9FC] p-4 sm:grid-cols-2">
                <div className="space-y-1">
                  <label
                    htmlFor="training-date"
                    className="block text-xs font-semibold text-[#334155]"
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
                    className="tabular-nums-ui w-full cursor-not-allowed rounded-lg border border-[#CBDCE7] bg-[#EBF2F7] px-3 py-2 text-sm text-[#334155]"
                  />
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="training-prog"
                    className="block text-xs font-semibold text-[#334155]"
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
                    className="w-full cursor-not-allowed rounded-lg border border-[#CBDCE7] bg-[#EBF2F7] px-3 py-2 text-sm text-[#334155]"
                  />
                </div>

                {trainingType === 'external' && (
                  <div className="space-y-1 sm:col-span-2">
                    <label
                      htmlFor="external-other"
                      className="block text-xs font-semibold text-[#334155]"
                    >
                      {JOTFORM_COPY.externalIfNotListedLabel} {copy.optionalTag}
                    </label>
                    <input
                      id="external-other"
                      type="text"
                      readOnly
                      value={BOMBA_SAMPLE.externalOtherProgramme}
                      className="w-full cursor-not-allowed rounded-lg border border-[#CBDCE7] bg-[#EBF2F7] px-3 py-2 text-sm text-[#334155]"
                    />
                  </div>
                )}

                <div className="space-y-1 sm:col-span-2">
                  <span
                    id="training-obj-label"
                    className="block text-xs font-semibold text-[#334155]"
                  >
                    {JOTFORM_COPY.learningObjectivesLabel} <span className="text-red-600">*</span>
                  </span>
                  <div
                    id="training-obj"
                    role="textbox"
                    aria-readonly="true"
                    aria-multiline="true"
                    aria-labelledby="training-obj-label"
                    className="w-full cursor-not-allowed rounded-lg border border-[#CBDCE7] bg-[#EBF2F7] px-3 py-2 text-sm leading-relaxed text-[#334155]"
                  >
                    {BOMBA_SAMPLE.objectivesSummary}
                  </div>
                </div>
              </div>
            </div>
          )}

          {employeeStep === 'questions' && (
            <div className="space-y-6">
              <div className="rounded-xl border border-[#B9DCEB] bg-[#E8F4FA] px-4 py-3.5 text-[#092354] space-y-1">
                <p className="text-sm font-bold leading-snug text-[#005B63]">
                  {copy.applicationBannerLead}
                </p>
                <p className="text-xs sm:text-sm leading-relaxed text-[#092354]">
                  {copy.applicationBannerBody}
                </p>
              </div>

              <div className="space-y-1.5">
                <span id="q1-label" className="block text-sm font-semibold text-[#092354]">
                  {JOTFORM_COPY.q1Label} <span className="text-red-600">*</span>
                </span>
                <p className="text-xs leading-relaxed text-[#52667E]">{copy.q1Guide}</p>
                <div
                  id="q1-input"
                  role="textbox"
                  aria-readonly="true"
                  aria-multiline="true"
                  aria-labelledby="q1-label"
                  className="w-full cursor-not-allowed rounded-lg border border-[#CBDCE7] bg-[#EBF2F7] px-3 py-2.5 text-sm leading-relaxed text-[#334155]"
                >
                  {copy.q1Sample}
                </div>
              </div>

              <fieldset className="space-y-2.5 border-t border-[#D3E3ED] pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <legend className="text-sm font-semibold text-[#092354]">
                    {JOTFORM_COPY.q2Label} <span className="text-red-600">*</span>
                  </legend>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                      q2Answer
                        ? 'border-[#A7F3D0] bg-[#ECFDF5] text-[#065F46]'
                        : 'border-[#B9DCEB] bg-[#E8F4FA] text-[#005B63]'
                    }`}
                  >
                    {q2Answer ? copy.answeredBadge : copy.selectOneBadge}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[#52667E]">{copy.q2Guide}</p>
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
                            ? 'border-[#007D87] bg-[#007D87] text-white shadow-[0_6px_14px_-4px_rgba(0,125,135,0.45)]'
                            : 'border-[#007D87]/40 bg-white text-[#092354] shadow-[0_2px_8px_-2px_rgba(9,35,84,0.1)] hover:border-[#007D87] hover:bg-[#EDF9FB]'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 ${
                            selected ? 'border-white bg-white/20' : 'border-[#007D87]/60'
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
                  <p className="text-xs font-semibold text-[#334155]">
                    {JOTFORM_COPY.elaborateLabel} <span className="text-red-600">*</span>
                  </p>
                  <div className="cursor-not-allowed rounded-lg border border-[#CBDCE7] bg-[#EBF2F7] px-3 py-2.5 text-sm text-[#334155]">
                    {q2Answer ? copy.elaborations.q2[q2Answer] : copy.elaboratePlaceholder}
                  </div>
                </div>
              </fieldset>

              <fieldset className="space-y-2.5 border-t border-[#D3E3ED] pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <legend className="text-sm font-semibold text-[#092354]">
                    {JOTFORM_COPY.q3Label} <span className="text-red-600">*</span>
                  </legend>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                      q3Answer
                        ? 'border-[#A7F3D0] bg-[#ECFDF5] text-[#065F46]'
                        : 'border-[#B9DCEB] bg-[#E8F4FA] text-[#005B63]'
                    }`}
                  >
                    {q3Answer ? copy.answeredBadge : copy.selectOneBadge}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[#52667E]">{copy.q3Guide}</p>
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
                            ? 'border-[#007D87] bg-[#007D87] text-white shadow-[0_6px_14px_-4px_rgba(0,125,135,0.45)]'
                            : 'border-[#007D87]/40 bg-white text-[#092354] shadow-[0_2px_8px_-2px_rgba(9,35,84,0.1)] hover:border-[#007D87] hover:bg-[#EDF9FB]'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 ${
                            selected ? 'border-white bg-white/20' : 'border-[#007D87]/60'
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
                  <p className="text-xs font-semibold text-[#334155]">
                    {JOTFORM_COPY.elaborateLabel} <span className="text-red-600">*</span>
                  </p>
                  <div className="cursor-not-allowed rounded-lg border border-[#CBDCE7] bg-[#EBF2F7] px-3 py-2.5 text-sm text-[#334155]">
                    {q3Answer ? copy.elaborations.q3[q3Answer] : copy.elaboratePlaceholder}
                  </div>
                </div>
              </fieldset>
            </div>
          )}

          {employeeStep === 'handoff' && (
            <div className="space-y-5">
              <div className="flex items-start gap-3 rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] p-4">
                <CheckCircle2 className="h-6 w-6 shrink-0 text-[#0F766E]" aria-hidden="true" />
                <div className="space-y-1">
                  <h2 className="text-lg font-bold text-[#064E3B]">{copy.handoffTitle}</h2>
                  <p className="text-sm text-[#065F46]">
                    {copy.handoffBody(FICTIONAL_EMPLOYEE.supervisorName)}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-xl border border-[#D3E3ED] bg-[#F4F9FC] px-4 py-3.5">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#092354]">
                  <UserCheck className="h-5 w-5 text-[#007D87]" aria-hidden="true" />
                  <span>{FICTIONAL_EMPLOYEE.fullName}</span>
                </div>
                <div className="relative flex-1 h-1.5 rounded-full bg-[#D3E3ED] overflow-hidden">
                  <div className="animate-pulse-sweep h-full w-1/2 rounded-full bg-gradient-to-r from-[#007D87] to-[#38D5E5]" />
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#092354]">
                  <ArrowRight className="h-4 w-4 text-[#007D87] hidden sm:block" aria-hidden="true" />
                  <ShieldCheck className="h-5 w-5 text-[#007D87]" aria-hidden="true" />
                  <span>{FICTIONAL_EMPLOYEE.supervisorName}</span>
                </div>
              </div>

              <dl className="grid gap-3 rounded-xl border border-[#D3E3ED] bg-[#F4F9FC] p-4 text-sm sm:grid-cols-3">
                <div>
                  <dt className="text-xs font-semibold text-[#52667E]">{copy.summaryBranch}</dt>
                  <dd className="font-semibold text-[#092354]">{copy.branchLabel(trainingType)}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#52667E]">{copy.summaryQ2}</dt>
                  <dd className="font-semibold text-[#092354]">{copy.yesNoWord(q2Answer)}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#52667E]">{copy.summaryQ3}</dt>
                  <dd className="font-semibold text-[#092354]">{copy.yesNoWord(q3Answer)}</dd>
                </div>
              </dl>

              <p className="text-xs text-[#52667E]">{copy.handoffDisclaimer}</p>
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
          employeeStep === 'email'
            ? copy.ctaEmail
            : employeeStep === 'details'
              ? copy.ctaDetails
              : employeeStep === 'questions'
                ? copy.ctaQuestions
                : copy.ctaHandoff
        }
        primaryDisabled={employeeStep === 'questions' && !canSubmitQuestions}
        lockedHint={employeeStep === 'questions' && !canSubmitQuestions ? copy.lockedHint : undefined}
        onPrimary={() => {
          playSfx(employeeStep === 'questions' ? 'complete' : 'click', state.audio.sfxEnabled);
          dispatch({ type: 'NEXT' });
        }}
      />
    </section>
  );
}

