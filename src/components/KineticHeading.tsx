import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

interface KineticHeadingProps {
  id: string;
  leadText: string;
  accentText?: string;
  className?: string;
  focusKey?: string;
}

export function KineticHeading({
  id,
  leadText,
  accentText,
  className = '',
  focusKey,
}: KineticHeadingProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    headingRef.current?.focus({ preventScroll: true });
  }, [focusKey]);

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;
      gsap.from('.kinetic-word', {
        y: 16,
        opacity: 0.72,
        duration: 0.52,
        stagger: 0.045,
        ease: 'power4.out',
      });
    },
    { scope: headingRef, dependencies: [leadText, accentText] },
  );

  const leadWords = leadText.split(' ').filter(Boolean);
  const accentWords = accentText ? accentText.split(' ').filter(Boolean) : [];
  const fullText = [leadText, accentText].filter(Boolean).join(' ');

  return (
    <h1
      id={id}
      ref={headingRef}
      tabIndex={-1}
      aria-label={fullText}
      className={`scroll-mt-32 font-bold text-[#F8FAFC] outline-none ${className}`}
    >
      <span aria-hidden="true">
        {leadWords.map((word, idx) => (
          <span key={`lead-${idx}-${word}`} className="kinetic-word inline-block">
            {word}
            {'\u00A0'}
          </span>
        ))}
        {accentWords.map((word, idx) => (
          <span
            key={`accent-${idx}-${word}`}
            className="kinetic-word inline-block text-[#22D3EE]"
          >
            {word}
            {idx < accentWords.length - 1 ? '\u00A0' : ''}
          </span>
        ))}
      </span>
    </h1>
  );
}
