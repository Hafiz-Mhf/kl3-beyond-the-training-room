import { ArrowRight, Info, ShieldCheck } from 'lucide-react';
import mrantiLogo from '../../assets/brand/mranti-logo.png';
import {
  COMMUNICATION_SAMPLE,
  FICTIONAL_EMPLOYEE,
  JOTFORM_COPY,
} from '../../content/fictionalFixture';
import { getCopy } from '../../content/i18n';
import type { Locale } from '../../state/experienceTypes';

interface JotformPreviewProps {
  locale: Locale;
}

export function JotformPreview({ locale }: JotformPreviewProps) {
  const copy = getCopy(locale).sc05;

  const employeeFields = [
    { label: JOTFORM_COPY.employeeIdLabel, value: FICTIONAL_EMPLOYEE.employeeId, tabular: true },
    { label: JOTFORM_COPY.fullNameLabel, value: FICTIONAL_EMPLOYEE.fullName, tabular: false },
    { label: JOTFORM_COPY.emailLabel, value: FICTIONAL_EMPLOYEE.email, tabular: false },
    { label: JOTFORM_COPY.divisionLabel, value: COMMUNICATION_SAMPLE.department, tabular: false },
    {
      label: JOTFORM_COPY.supervisorNameLabel,
      value: COMMUNICATION_SAMPLE.supervisorLabel,
      tabular: false,
    },
    {
      label: JOTFORM_COPY.supervisorEmailLabel,
      value: FICTIONAL_EMPLOYEE.supervisorEmail,
      tabular: false,
    },
  ] as const;

  return (
    <div className="space-y-4">
      {/* Consolidated Read-Only Jotform Preview Card */}
      <div className="paper-depth rounded-2xl border border-[#D3E3ED] bg-white text-[#092354] overflow-hidden">
        {/* Top Reference Strip */}
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-[#D3E3ED] bg-[#F2F8FC] px-3.5 sm:px-5 py-2.5 text-xs">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#092354]">
            <Info className="h-4 w-4 shrink-0 text-[#007D87]" aria-hidden="true" />
            {copy.jotformRefBadge}
          </span>
          <span className="text-[#52667E]">{copy.jotformReadOnlyNote}</span>
        </div>

        {/* Authentic MRANTI Jotform Header Band */}
        <div className="border-b border-[#E2E8F0] bg-[#F7F9FC] px-4 py-5 sm:px-7 sm:py-6 text-center space-y-2.5">
          <img
            src={mrantiLogo}
            alt="MRANTI 30 Years"
            width={154}
            height={36}
            className="mx-auto h-8 sm:h-9 w-auto block"
          />
          <div className="space-y-0.5">
            <h2 className="text-lg sm:text-xl font-bold text-[#1E293B]">{JOTFORM_COPY.formTitle}</h2>
            <p className="text-xs sm:text-sm text-[#475569]">{JOTFORM_COPY.formSubtitle}</p>
          </div>
        </div>

        <div className="p-4 sm:p-7 space-y-6">
          {/* 1. Employee Information */}
          <section aria-labelledby="jf-sec-employee" className="space-y-3">
            <h3
              id="jf-sec-employee"
              className="text-xs font-bold uppercase tracking-wider text-[#006B74] border-b border-[#E2E8F0] pb-1.5"
            >
              {copy.secEmployee}
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {employeeFields.map((field) => (
                <div key={field.label} className="space-y-1">
                  <p className="text-xs font-semibold text-[#334155]">
                    {field.label} <span className="text-red-600">*</span>
                  </p>
                  <div
                    className={`rounded-lg border border-[#CBD5E1] bg-[#F1F5F9] px-3 py-2 text-sm text-[#334155] ${
                      field.tabular ? 'tabular-nums-ui' : ''
                    }`}
                  >
                    {field.value}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 2. Training Information (Internal & External Consolidated Concisely) */}
          <section aria-labelledby="jf-sec-training" className="space-y-3">
            <h3
              id="jf-sec-training"
              className="text-xs font-bold uppercase tracking-wider text-[#006B74] border-b border-[#E2E8F0] pb-1.5"
            >
              {copy.secTraining}
            </h3>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1 sm:col-span-2">
                <p className="text-xs font-semibold text-[#334155]">
                  {JOTFORM_COPY.trainingTypeLabel} <span className="text-red-600">*</span>
                </p>
                <div className="rounded-lg border border-[#CBD5E1] bg-[#F1F5F9] px-3 py-2 text-sm text-[#334155]">
                  {copy.trainingTypeValue}
                </div>
              </div>

              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#334155]">
                  {JOTFORM_COPY.trainingDateCombinedLabel} <span className="text-red-600">*</span>
                </p>
                <div className="tabular-nums-ui rounded-lg border border-[#CBD5E1] bg-[#F1F5F9] px-3 py-2 text-sm text-[#334155]">
                  {COMMUNICATION_SAMPLE.trainingDateInput} ({COMMUNICATION_SAMPLE.trainingDateDisplay})
                </div>
              </div>

              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#334155]">
                  {JOTFORM_COPY.trainingProgrammeCombinedLabel}{' '}
                  <span className="text-red-600">*</span>
                </p>
                <div className="rounded-lg border border-[#CBD5E1] bg-[#F1F5F9] px-3 py-2 text-sm text-[#334155]">
                  {COMMUNICATION_SAMPLE.courseName}
                </div>
              </div>
            </div>

            <p className="rounded-xl border border-[#D3E3ED] bg-[#F4F9FC] px-3.5 py-2.5 text-xs leading-relaxed text-[#475569]">
              <strong className="text-[#092354]">{copy.externalDiffLead}</strong>{' '}
              {copy.externalDiffBody}
            </p>
          </section>

          {/* 3. Learning Objectives */}
          <section aria-labelledby="jf-sec-objectives" className="space-y-2.5">
            <h3
              id="jf-sec-objectives"
              className="text-xs font-bold uppercase tracking-wider text-[#006B74] border-b border-[#E2E8F0] pb-1.5"
            >
              {copy.secObjectives}
            </h3>
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#334155]">
                {JOTFORM_COPY.learningObjectivesLabel} <span className="text-red-600">*</span>
              </p>
              <div className="rounded-lg border border-dashed border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2.5 text-sm italic text-[#52667E]">
                {copy.objectivesPlaceholder}
              </div>
            </div>
          </section>

          {/* 4. Self-Assessment Questions */}
          <section aria-labelledby="jf-sec-questions" className="space-y-4">
            <h3
              id="jf-sec-questions"
              className="text-xs font-bold uppercase tracking-wider text-[#006B74] border-b border-[#E2E8F0] pb-1.5"
            >
              {copy.secQuestions}
            </h3>

            {/* Approved Positive Guidance Banner */}
            <div className="rounded-xl border border-[#B9DCEB] bg-[#E8F4FA] px-4 py-3 text-[#092354] space-y-1">
              <p className="text-sm font-bold leading-snug text-[#005B63]">
                {copy.applicationBannerLead}
              </p>
              <p className="text-xs sm:text-sm leading-relaxed text-[#092354]">
                {copy.applicationBannerBody}
              </p>
            </div>

            {/* Question 1 */}
            <div className="space-y-1.5">
              <p className="text-sm font-semibold text-[#092354] leading-snug">
                {JOTFORM_COPY.q1Label} <span className="text-red-600">*</span>
              </p>
              <div className="rounded-lg border border-dashed border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2.5 text-sm italic text-[#52667E] leading-relaxed">
                {copy.q1Placeholder}
              </div>
            </div>

            {/* Question 2 */}
            <div className="space-y-2 border-t border-[#E2E8F0] pt-4">
              <p className="text-sm font-semibold text-[#092354] leading-snug">
                {JOTFORM_COPY.q2Label} <span className="text-red-600">*</span>
              </p>
              {/* Neutral Read-Only Jotform-Style Segmented Yes | No Options */}
              <div className="space-y-1">
                <div
                  aria-label="Yes or No options (read-only preview)"
                  className="grid grid-cols-2 max-w-sm overflow-hidden rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-center text-sm font-medium text-[#475569]"
                >
                  <span className="border-r border-[#CBD5E1] py-2 select-none">{copy.yesBtn}</span>
                  <span className="py-2 select-none">{copy.noBtn}</span>
                </div>
                <p className="text-[11px] text-[#52667E]">{copy.readOnlyOptionsNote}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#334155]">
                  {JOTFORM_COPY.elaborateLabel} <span className="text-red-600">*</span>
                </p>
                <div className="rounded-lg border border-dashed border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2.5 text-sm italic text-[#52667E] leading-relaxed">
                  {copy.q2Placeholder}
                </div>
              </div>
            </div>

            {/* Question 3 */}
            <div className="space-y-2 border-t border-[#E2E8F0] pt-4">
              <p className="text-sm font-semibold text-[#092354] leading-snug">
                {JOTFORM_COPY.q3Label} <span className="text-red-600">*</span>
              </p>
              {/* Neutral Read-Only Jotform-Style Segmented Yes | No Options */}
              <div className="space-y-1">
                <div
                  aria-label="Yes or No options (read-only preview)"
                  className="grid grid-cols-2 max-w-sm overflow-hidden rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-center text-sm font-medium text-[#475569]"
                >
                  <span className="border-r border-[#CBD5E1] py-2 select-none">{copy.yesBtn}</span>
                  <span className="py-2 select-none">{copy.noBtn}</span>
                </div>
                <p className="text-[11px] text-[#52667E]">{copy.readOnlyOptionsNote}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#334155]">
                  {JOTFORM_COPY.elaborateLabel} <span className="text-red-600">*</span>
                </p>
                <div className="rounded-lg border border-dashed border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2.5 text-sm italic text-[#52667E] leading-relaxed">
                  {copy.q3Placeholder}
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Concise Supervisor Handoff Explanation (Replaces Separate Submission Simulation) */}
      <div className="flex items-start gap-3 rounded-2xl border border-[#B9DCEB] bg-[#E8F4FA]/90 px-4 py-4 sm:px-5">
        <div className="rounded-xl bg-white p-2 text-[#007D87] border border-[#D3E3ED] shrink-0">
          <ShieldCheck className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="space-y-1 min-w-0">
          <p className="inline-flex items-center gap-1.5 text-sm font-bold text-[#092354]">
            <span>{copy.handoffHeading}</span>
            <ArrowRight className="h-4 w-4 text-[#007D87]" aria-hidden="true" />
          </p>
          <p className="text-xs sm:text-sm leading-relaxed text-[#092354]">{copy.handoffBody}</p>
          <p className="text-xs text-[#52667E]">{copy.handoffNote}</p>
        </div>
      </div>
    </div>
  );
}

