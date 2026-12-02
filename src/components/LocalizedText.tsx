import { Fragment } from 'react';
import type { Locale } from '../state/experienceTypes';

/**
 * English phrases embedded within Bahasa Melayu UI sentences are rendered in
 * italic (`<em lang="en" className="italic">`) following standard BM editorial
 * typography (DBP style), while leaving English mode untouched.
 */
const EMBEDDED_ENGLISH_PATTERN = /\b(Communication Training|Talent Development|Yes|No)\b/g;

interface LocalizedTextProps {
  text: string;
  locale: Locale;
}

export function LocalizedText({ text, locale }: LocalizedTextProps) {
  if (locale !== 'ms') {
    return <>{text}</>;
  }

  const parts = text.split(EMBEDDED_ENGLISH_PATTERN);
  if (parts.length === 1) {
    return <>{text}</>;
  }

  return (
    <>
      {parts.map((part, idx) =>
        idx % 2 === 1 ? (
          <em key={idx} lang="en" className="italic">
            {part}
          </em>
        ) : (
          <Fragment key={idx}>{part}</Fragment>
        ),
      )}
    </>
  );
}

