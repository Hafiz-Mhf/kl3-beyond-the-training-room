import { useState } from 'react';
import { ArrowRight, Eye, EyeOff, Info, ShieldCheck } from 'lucide-react';
import mrantiLogo from '../../assets/brand/mranti-logo.png';
import {
  COMMUNICATION_SAMPLE,
  FICTIONAL_EMPLOYEE,
  JOTFORM_COPY,
} from '../../content/fictionalFixture';
import { getCopy } from '../../content/i18n';
import { useExperience } from '../../state/ExperienceContext';
import { playSfx } from '../../audio/audioEngine';
import type { Locale } from '../../state/experienceTypes';

interface JotformPreviewProps {
  locale: Locale;
}

type OptionalChoice = 'yes' | 'no' | null;

export function JotformPreview({ locale }: JotformPreviewProps) {
  const { state } = useExperience();
  const sfxEnabled = state.audio.sfxEnabled;
  const copy = getCopy(locale).sc05;

  // Ephemeral local-only exploration state (never saved to sessionStorage or submitted)
  const [q1ShowSample, setQ1ShowSample] = useState(false);
  const [q2Choice, setQ2Choice] = useState<OptionalChoice>(null);
  const [q2ShowSample, setQ2ShowSample] = useState(false);
  const [q3Choice, setQ3Choice] = useState<OptionalChoice>(null);
  const [q3ShowSample, setQ3ShowSample] = useState(false);

  const toggleQ2 = (val: 'yes' | 'no') => {
    if (q2Choice === val) {
      playSfx('click', sfxEnabled);
      setQ2Choice(null);
      setQ2ShowSample(false);
      return;
    }
    playSfx('select', sfxEnabled);
    setQ2Choice(val);
  };

  const toggleQ3 = (val: 'yes' | 'no') => {
    if (q3Choice === val) {
      playSfx('click', sfxEnabled);
      setQ3Choice(null);
      setQ3ShowSample(false);
      return;
    }
    playSfx('select', sfxEnabled);
    setQ3Choice(val);
  };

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
      {/* Consolidated Interactive Preview Jotform Card */}
      <div className="paper-depth rounded-2xl border border-[#D3E3ED] bg-white text-[#092354] overflow-hidden">
        {/* Top Interactive Preview Indicator Strip */}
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
          {/* 1. Employee Information (Read-Only) */}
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

          {/* 2. Training Information (Read-Only) */}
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

          {/* 3. Learning Objectives (Read-Only) */}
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

          {/* 4. Self-Assessment Questions (Optionally Interactive — Temporary Local Preview) */}
          <section aria-labelledby="jf-sec-questions" className="space-y-5">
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

            {/* Question 1 — Optional Show/Hide Sample Response */}
            <div className="space-y-2">
              <p className="text-sm font-semibold text-[#092354] leading-snug">
                {JOTFORM_COPY.q1Label} <span className="text-red-600">*</span>
              </p>

              <div aria-live="polite" className="space-y-2">
                {q1ShowSample ? (
                  <div className="rounded-lg border border-[#B9DCEB] bg-[#F4FBFD] px-3.5 py-2.5 space-y-1 transition-colors duration-150">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-[#006B74]">
                      {copy.illustrativeBadge}
                    </p>
                    <p className="text-sm text-[#092354] leading-relaxed">{copy.commSamples.q1}</p>
                  </div>
                ) : (
                  <div className="rounded-lg border border-dashed border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm italic text-[#52667E] leading-relaxed">
                    {copy.q1Placeholder}
                  </div>
                )}

                <div>
                  <button
                    type="button"
                    aria-expanded={q1ShowSample}
                    onClick={() => {
                      playSfx('click', sfxEnabled);
                      setQ1ShowSample((prev) => !prev);
                    }}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#C1D7E6] bg-white px-3.5 py-2 text-xs font-semibold text-[#006B74] transition-colors duration-150 hover:border-[#007D87] hover:bg-[#EDF9FB]"
                  >
                    {q1ShowSample ? (
                      <EyeOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    ) : (
                      <Eye className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    )}
                    <span>{q1ShowSample ? copy.hideSampleBtn : copy.showSampleBtn}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Question 2 — Optional Yes/No + In-Place Elaboration + Optional Sample Toggle */}
            <fieldset className="space-y-2.5 border-t border-[#E2E8F0] pt-4">
              <legend className="text-sm font-semibold text-[#092354] leading-snug">
                {JOTFORM_COPY.q2Label} <span className="text-red-600">*</span>
              </legend>

              <div className="space-y-1.5">
                <div className="grid grid-cols-2 max-w-sm overflow-hidden rounded-lg border border-[#B9DCEB] bg-white">
                  {(['yes', 'no'] as const).map((val, idx) => {
                    const selected = q2Choice === val;
                    return (
                      <button
                        key={val}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => toggleQ2(val)}
                        className={`inline-flex min-h-[44px] items-center justify-center gap-2 px-4 py-2 text-sm font-semibold transition-colors duration-150 ${
                          idx === 0 ? 'border-r border-[#B9DCEB]' : ''
                        } ${
                          selected
                            ? 'bg-[#007D87] text-white'
                            : 'bg-white text-[#092354] hover:bg-[#EDF9FB]'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border-2 ${
                            selected ? 'border-white bg-white/25' : 'border-[#52667E]/60'
                          }`}
                        >
                          {selected && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                        </span>
                        <span>{val === 'yes' ? copy.yesBtn : copy.noBtn}</span>
                      </button>
                    );
                  })}
                </div>
                <p className="text-[11px] text-[#52667E]">{copy.selectPromptNote}</p>
              </div>

              <div aria-live="polite" className="space-y-2">
                <p className="text-xs font-semibold text-[#334155]">
                  {JOTFORM_COPY.elaborateLabel} <span className="text-red-600">*</span>
                </p>

                {q2Choice && q2ShowSample ? (
                  <div className="rounded-lg border border-[#B9DCEB] bg-[#F4FBFD] px-3.5 py-2.5 space-y-1 transition-colors duration-150">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-[#006B74]">
                      {copy.illustrativeBadgeChoice(q2Choice)}
                    </p>
                    <p className="text-sm text-[#092354] leading-relaxed">
                      {copy.commSamples.q2[q2Choice]}
                    </p>
                  </div>
                ) : (
                  <div className="rounded-lg border border-dashed border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm italic text-[#52667E] leading-relaxed">
                    {copy.q2Placeholder}
                  </div>
                )}

                {q2Choice && (
                  <div>
                    <button
                      type="button"
                      aria-expanded={q2ShowSample}
                      onClick={() => {
                        playSfx('click', sfxEnabled);
                        setQ2ShowSample((prev) => !prev);
                      }}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#C1D7E6] bg-white px-3.5 py-2 text-xs font-semibold text-[#006B74] transition-colors duration-150 hover:border-[#007D87] hover:bg-[#EDF9FB]"
                    >
                      {q2ShowSample ? (
                        <EyeOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      ) : (
                        <Eye className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      )}
                      <span>{q2ShowSample ? copy.hideSampleBtn : copy.showSampleBtn}</span>
                    </button>
                  </div>
                )}
              </div>
            </fieldset>

            {/* Question 3 — Optional Yes/No + In-Place Elaboration + Optional Sample Toggle */}
            <fieldset className="space-y-2.5 border-t border-[#E2E8F0] pt-4">
              <legend className="text-sm font-semibold text-[#092354] leading-snug">
                {JOTFORM_COPY.q3Label} <span className="text-red-600">*</span>
              </legend>

              <div className="space-y-1.5">
                <div className="grid grid-cols-2 max-w-sm overflow-hidden rounded-lg border border-[#B9DCEB] bg-white">
                  {(['yes', 'no'] as const).map((val, idx) => {
                    const selected = q3Choice === val;
                    return (
                      <button
                        key={val}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => toggleQ3(val)}
                        className={`inline-flex min-h-[44px] items-center justify-center gap-2 px-4 py-2 text-sm font-semibold transition-colors duration-150 ${
                          idx === 0 ? 'border-r border-[#B9DCEB]' : ''
                        } ${
                          selected
                            ? 'bg-[#007D87] text-white'
                            : 'bg-white text-[#092354] hover:bg-[#EDF9FB]'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border-2 ${
                            selected ? 'border-white bg-white/25' : 'border-[#52667E]/60'
                          }`}
                        >
                          {selected && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                        </span>
                        <span>{val === 'yes' ? copy.yesBtn : copy.noBtn}</span>
                      </button>
                    );
                  })}
                </div>
                <p className="text-[11px] text-[#52667E]">{copy.selectPromptNote}</p>
              </div>

              <div aria-live="polite" className="space-y-2">
                <p className="text-xs font-semibold text-[#334155]">
                  {JOTFORM_COPY.elaborateLabel} <span className="text-red-600">*</span>
                </p>

                {q3Choice && q3ShowSample ? (
                  <div className="rounded-lg border border-[#B9DCEB] bg-[#F4FBFD] px-3.5 py-2.5 space-y-1 transition-colors duration-150">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-[#006B74]">
                      {copy.illustrativeBadgeChoice(q3Choice)}
                    </p>
                    <p className="text-sm text-[#092354] leading-relaxed">
                      {copy.commSamples.q3[q3Choice]}
                    </p>
                  </div>
                ) : (
                  <div className="rounded-lg border border-dashed border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm italic text-[#52667E] leading-relaxed">
                    {copy.q3Placeholder}
                  </div>
                )}

                {q3Choice && (
                  <div>
                    <button
                      type="button"
                      aria-expanded={q3ShowSample}
                      onClick={() => {
                        playSfx('click', sfxEnabled);
                        setQ3ShowSample((prev) => !prev);
                      }}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#C1D7E6] bg-white px-3.5 py-2 text-xs font-semibold text-[#006B74] transition-colors duration-150 hover:border-[#007D87] hover:bg-[#EDF9FB]"
                    >
                      {q3ShowSample ? (
                        <EyeOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      ) : (
                        <Eye className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      )}
                      <span>{q3ShowSample ? copy.hideSampleBtn : copy.showSampleBtn}</span>
                    </button>
                  </div>
                )}
              </div>
            </fieldset>
          </section>
        </div>
      </div>

      {/* Concise Supervisor Handoff Explanation */}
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
