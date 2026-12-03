import { ArrowRight, Info } from 'lucide-react';
import { COMMUNICATION_SAMPLE } from '../../content/fictionalFixture';
import { getCopy } from '../../content/i18n';
import type { Locale } from '../../state/experienceTypes';

interface KL3EmailPreviewProps {
  locale: Locale;
  onPreviewJotform?: () => void;
}

export function KL3EmailPreview({ locale, onPreviewJotform }: KL3EmailPreviewProps) {
  const copy = getCopy(locale).sc05;

  return (
    <div className="space-y-4">
      {/* Outer Learning in Motion Reference Frame */}
      <div className="paper-depth rounded-2xl border border-[#D3E3ED] bg-white overflow-hidden">
        {/* Reference Label Bar (Outside Original Email Body) */}
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-[#D3E3ED] bg-[#F2F8FC] px-3.5 sm:px-5 py-2.5 text-xs">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#092354]">
            <Info className="h-4 w-4 shrink-0 text-[#007D87]" aria-hidden="true" />
            {copy.emailRefBadge}
          </span>
          <span className="text-[#52667E]">{copy.emailLanguageNote}</span>
        </div>

        {/* Authentic Opened-Gmail Message Surface (English Email Content Preserved in EN & BM) */}
        <article
          lang="en"
          aria-label="Sample KL3 Invitation Email"
          className="bg-white px-4 py-5 sm:px-8 sm:py-7 text-[#111111] font-[Arial,Helvetica,sans-serif]"
        >
          {/* Subject Line */}
          <h2 className="font-[Arial,Helvetica,sans-serif] text-[1.15rem] sm:text-[1.35rem] font-normal leading-snug text-[#1F1F1F] pb-4 border-b border-[#E5E7EB] break-words">
            {COMMUNICATION_SAMPLE.emailSubject}
          </h2>

          {/* Sender Metadata Row */}
          <div className="mt-4 flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#4E8428] text-lg font-normal text-white select-none"
              >
                {COMMUNICATION_SAMPLE.senderAvatar}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-[#1F1F1F] leading-tight">
                  {COMMUNICATION_SAMPLE.senderName}
                </p>
                <p className="text-xs text-[#4B5563] mt-0.5">
                  to {COMMUNICATION_SAMPLE.recipientLabel}
                </p>
              </div>
            </div>
            <p className="text-xs text-[#4B5563] shrink-0 sm:pt-0.5">
              {COMMUNICATION_SAMPLE.emailDate}
            </p>
          </div>

          {/* Complete Original Email Body */}
          <div className="mt-5 space-y-4 text-[13.5px] sm:text-[14px] leading-[1.6] text-[#111111]">
            <p>Dear {COMMUNICATION_SAMPLE.recipientLabel},</p>

            <p>
              In <strong>{COMMUNICATION_SAMPLE.monthYear}</strong>, you completed the{' '}
              <strong>{COMMUNICATION_SAMPLE.courseName}.</strong> We hope the gained insights and
              acquired competencies have been valuable in supporting your daily work and
              professional journey!
            </p>

            <p>
              As part of MRANTI&rsquo;s commitment to building organizational capacity and
              developing talent, we look at the real-world impact of our training in line with
              MRANTI&rsquo;s Corporate KPI for 2026. Moving forward, we are focusing on how
              learning translates into practical workplace behaviors and enhanced job performance,
              adopting the <strong>Level 3 of Kirkpatrick Model.</strong>
            </p>

            <p className="pt-1 font-bold underline underline-offset-2 text-[#111111]">
              Kirkpatrick Level 3 (KL3) in Practice
            </p>

            <p>
              This model focuses on turning learning into action, post-training. The key features
              of the KL3 assessment are as follows:
            </p>

            {/* Table 01 — Desktop / Tablet Faithful 2-Column Blue-Header Black-Border Table */}
            <div className="hidden sm:block pt-1">
              <table className="w-full border-collapse border border-black text-[13.5px] leading-[1.55]">
                <thead>
                  <tr>
                    <th
                      scope="col"
                      className="w-[46%] border border-black bg-[#0000FF] px-3 py-2.5 text-center font-bold text-white"
                    >
                      Evaluation Window
                    </th>
                    <th
                      scope="col"
                      className="w-[54%] border border-black bg-[#0000FF] px-3 py-2.5 text-center font-bold text-white"
                    >
                      Application Areas to Observe
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-black bg-white px-4 py-3 text-center align-middle text-[#111111]">
                      <p className="font-bold">1 - 3 months*</p>
                      <p className="mt-2.5 italic text-[12.5px] leading-snug">
                        *Note: A longer evaluation window of up to 6 months may apply to more
                        complex trainings
                      </p>
                    </td>
                    <td className="border border-black bg-white px-4 py-3 align-top text-[#111111]">
                      <ul className="list-disc space-y-1 pl-5">
                        <li>
                          <strong>Knowledge Sharing:</strong> Sharing insights with teammates.
                        </li>
                        <li>
                          <strong>Work Improvement:</strong> Boosting task efficiency and quality.
                        </li>
                        <li>
                          <strong>Problem Solving:</strong> Applying new concepts to
                          decision-making.
                        </li>
                        <li>
                          <strong>Collaboration &amp; Innovation:</strong> Bringing fresh ideas and
                          strengthening cross-team work.
                        </li>
                      </ul>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Table 01 — Mobile Stacked Vertical Recreation (Zero Horizontal Overflow) */}
            <div className="sm:hidden border border-black text-[13px] leading-[1.55]">
              <div className="bg-[#0000FF] px-3 py-2 text-center font-bold text-white border-b border-black">
                Evaluation Window
              </div>
              <div className="bg-white px-3.5 py-3 text-center border-b border-black">
                <p className="font-bold">1 - 3 months*</p>
                <p className="mt-2 italic text-[12px] leading-snug">
                  *Note: A longer evaluation window of up to 6 months may apply to more complex
                  trainings
                </p>
              </div>
              <div className="bg-[#0000FF] px-3 py-2 text-center font-bold text-white border-b border-black">
                Application Areas to Observe
              </div>
              <div className="bg-white px-3.5 py-3">
                <ul className="list-disc space-y-1.5 pl-4">
                  <li>
                    <strong>Knowledge Sharing:</strong> Sharing insights with teammates.
                  </li>
                  <li>
                    <strong>Work Improvement:</strong> Boosting task efficiency and quality.
                  </li>
                  <li>
                    <strong>Problem Solving:</strong> Applying new concepts to decision-making.
                  </li>
                  <li>
                    <strong>Collaboration &amp; Innovation:</strong> Bringing fresh ideas and
                    strengthening cross-team work.
                  </li>
                </ul>
              </div>
            </div>

            <p className="pt-2 font-bold underline underline-offset-2 text-[#111111]">
              KL3 Assessment via Jotform
            </p>

            <p>
              A few months after you complete a formal training programme, you and your manager
              will need to complete a quick KL3 assessment via Jotform covering the following:
            </p>

            {/* Table 02 — Desktop / Tablet Faithful 3-Column Blue-Header Black-Border Table */}
            <div className="hidden sm:block pt-1">
              <table className="w-full max-w-[680px] border-collapse border border-black text-[13.5px] leading-[1.55]">
                <thead>
                  <tr>
                    <th
                      scope="col"
                      className="w-[21%] border border-black bg-[#0000FF] px-3 py-2 text-center font-bold text-white"
                    >
                      Step
                    </th>
                    <th
                      scope="col"
                      className="w-[21%] border border-black bg-[#0000FF] px-3 py-2 text-center font-bold text-white"
                    >
                      Action By
                    </th>
                    <th
                      scope="col"
                      className="w-[58%] border border-black bg-[#0000FF] px-3 py-2 text-center font-bold text-white"
                    >
                      Action Required
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-black bg-white px-3 py-2.5 align-top">
                      Self Assessment
                    </td>
                    <td className="border border-black bg-white px-3 py-2.5 align-top">Staff</td>
                    <td className="border border-black bg-white px-3 py-2.5 align-top">
                      <p>Reflect and declare:</p>
                      <ol className="list-decimal space-y-0.5 pl-6 mt-1">
                        <li>The knowledge/ skills/ competencies acquired</li>
                        <li>
                          Application of the knowledge/skills/competencies at the workplace
                        </li>
                        <li>Actual impact/improvement to job performance</li>
                      </ol>
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-black bg-white px-3 py-2.5 align-top">
                      Manager Assessment
                    </td>
                    <td className="border border-black bg-white px-3 py-2.5 align-top">
                      Immediate Supervisor
                    </td>
                    <td className="border border-black bg-white px-3 py-2.5 align-top">
                      <p>Confirm and validate:</p>
                      <ol className="list-decimal space-y-0.5 pl-6 mt-1">
                        <li>Demonstration of the knowledge and skills application</li>
                        <li>Actual Improvement in job performance</li>
                      </ol>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Table 02 — Mobile Stacked Vertical Recreation (Zero Horizontal Overflow) */}
            <div className="sm:hidden space-y-3 text-[13px] leading-[1.55]">
              <div className="border border-black">
                <div className="bg-[#0000FF] px-3 py-2 font-bold text-white border-b border-black">
                  Step: Self Assessment
                </div>
                <div className="bg-white px-3.5 py-2 border-b border-black">
                  <strong>Action By:</strong> Staff
                </div>
                <div className="bg-white px-3.5 py-2.5">
                  <p className="font-bold">Action Required:</p>
                  <p className="mt-1">Reflect and declare:</p>
                  <ol className="list-decimal space-y-1 pl-5 mt-1">
                    <li>The knowledge/ skills/ competencies acquired</li>
                    <li>Application of the knowledge/skills/competencies at the workplace</li>
                    <li>Actual impact/improvement to job performance</li>
                  </ol>
                </div>
              </div>

              <div className="border border-black">
                <div className="bg-[#0000FF] px-3 py-2 font-bold text-white border-b border-black">
                  Step: Manager Assessment
                </div>
                <div className="bg-white px-3.5 py-2 border-b border-black">
                  <strong>Action By:</strong> Immediate Supervisor
                </div>
                <div className="bg-white px-3.5 py-2.5">
                  <p className="font-bold">Action Required:</p>
                  <p className="mt-1">Confirm and validate:</p>
                  <ol className="list-decimal space-y-1 pl-5 mt-1">
                    <li>Demonstration of the knowledge and skills application</li>
                    <li>Actual Improvement in job performance</li>
                  </ol>
                </div>
              </div>
            </div>

            {/* Immediate Action Required Section */}
            <p className="pt-2 font-bold text-[#0000FF]">IMMEDIATE ACTION REQUIRED</p>

            <p>
              Following this post-training requirement, we hereby invite you to complete the KL3
              Self-Assessment for the training attended:
            </p>

            <div className="space-y-0.5">
              <p>
                Course Name: <strong>{COMMUNICATION_SAMPLE.courseName}</strong>
              </p>
              <p>
                Date: <strong>{COMMUNICATION_SAMPLE.trainingDateDisplay}</strong>
              </p>
            </div>

            {/* Clear Non-Interactive Reference Chip — Never Exposes Private Jotform URL */}
            <p className="break-words flex flex-wrap items-center gap-1.5">
              <strong>Jotform Link:</strong>
              <span className="inline-flex flex-wrap items-center gap-1.5 rounded-md border border-[#C7DAFF] bg-[#F0F6FF] px-2 py-0.5 font-semibold text-[#1155CC]">
                <span>{COMMUNICATION_SAMPLE.safeJotformLinkLabel}</span>
                <span className="rounded bg-white px-1.5 py-0.5 text-[11px] font-medium text-[#475569] border border-[#D8E5FB]">
                  {copy.sampleLinkNote}
                </span>
              </span>
            </p>

            <p>
              Please complete your self-assessment by the{' '}
              <strong>deadline on {COMMUNICATION_SAMPLE.deadlineDate}, via the Jotform link.</strong>{' '}
              You are required to log in/ sign up for Jotform to access the attached link.
            </p>

            <p>
              Your response is incredibly valuable in shaping MRANTI&rsquo;s learning culture.
              Thank you for your dedication to continuous growth and performance excellence.
            </p>

            <p>
              If you have any questions or need assistance, please feel free to reach out to your
              Talent Development team {COMMUNICATION_SAMPLE.senderContactName}{' '}
              <a
                href={`mailto:${COMMUNICATION_SAMPLE.senderEmail}`}
                className="text-[#1155CC] underline underline-offset-2 hover:text-[#0B3D91] break-all"
              >
                {COMMUNICATION_SAMPLE.senderEmail}
              </a>
              .
            </p>

            <p>Thank you.</p>

            <div className="pt-1 space-y-0.5">
              <p>Best regards,</p>
              <p className="font-bold">{COMMUNICATION_SAMPLE.senderSignatureName}</p>
              <p>{COMMUNICATION_SAMPLE.senderTeam}</p>
              <p>{COMMUNICATION_SAMPLE.senderDivision}</p>
            </div>
          </div>
        </article>
      </div>

      {/* Separate Localized Action Outside Original Email Body (Rendered Only When Simulation Flag Enabled) */}
      {onPreviewJotform && (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-2xl border border-[#B9DCEB] bg-[#E8F4FA]/90 px-4 py-3.5 sm:px-5">
          <p className="text-xs sm:text-sm text-[#092354] leading-relaxed">
            {copy.previewJotformHint}
          </p>
          <button
            type="button"
            onClick={onPreviewJotform}
            className="group btn-primary-depth inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#007D87] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#00646C] active:scale-[0.98]"
          >
            <span>{copy.previewJotformCta}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      )}
    </div>
  );
}

