import { useId, useState, type RefObject } from 'react';

interface MetroRailwayTrackProps {
  railInset: string;
  initialWidthPct: string;
  railClipRectRef: RefObject<SVGRectElement | null>;
}

/**
 * Minimalist responsive SVG double-rail railway with evenly spaced sleepers.
 * Uses CSS-pixel pattern units (`patternUnits="userSpaceOnUse"`) so sleeper spacing
 * and rail thickness stay crisp and undistorted across 320px–1920px viewports.
 * Purely decorative (`aria-hidden="true"`).
 */
export function MetroRailwayTrack({
  railInset,
  initialWidthPct,
  railClipRectRef,
}: MetroRailwayTrackProps) {
  const uid = useId().replace(/:/g, '');
  const [initialWidth] = useState(initialWidthPct);
  const upcomingSleepersId = `rail-sleepers-upcoming-${uid}`;
  const traversedSleepersId = `rail-sleepers-traversed-${uid}`;
  const traversedClipId = `rail-traversed-clip-${uid}`;

  return (
    <div
      aria-hidden="true"
      data-testid="metro-railway-track"
      style={{ left: railInset, right: railInset }}
      className="pointer-events-none absolute top-[16px] sm:top-[11px] h-[10px]"
    >
      <svg className="block h-[10px] w-full overflow-visible" focusable="false">
        <defs>
          <pattern
            id={upcomingSleepersId}
            width="10"
            height="10"
            patternUnits="userSpaceOnUse"
          >
            <rect x="4" y="0.75" width="1.5" height="8.5" rx="0.75" fill="#CBD9E0" />
          </pattern>

          <pattern
            id={traversedSleepersId}
            width="10"
            height="10"
            patternUnits="userSpaceOnUse"
          >
            <rect x="4" y="0.75" width="1.5" height="8.5" rx="0.75" fill="#5FA8B0" />
          </pattern>

          <clipPath id={traversedClipId}>
            <rect ref={railClipRectRef} x="0" y="0" width={initialWidth} height="100%" />
          </clipPath>
        </defs>

        {/* Upcoming Double Rails + Evenly Spaced Sleepers */}
        <g data-rail-layer="upcoming">
          <rect x="0" y="0" width="100%" height="10" fill={`url(#${upcomingSleepersId})`} />
          <line
            x1="0"
            y1="2.5"
            x2="100%"
            y2="2.5"
            stroke="#B3CAD5"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <line
            x1="0"
            y1="7.5"
            x2="100%"
            y2="7.5"
            stroke="#B3CAD5"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </g>

        {/* Traversed Ocean Teal Double Rails + Tinted Sleepers (Synchronized to Train Position) */}
        <g data-rail-layer="traversed" clipPath={`url(#${traversedClipId})`}>
          <rect x="0" y="0" width="100%" height="10" fill={`url(#${traversedSleepersId})`} />
          <line
            x1="0"
            y1="2.5"
            x2="100%"
            y2="2.5"
            stroke="#007D87"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <line
            x1="0"
            y1="7.5"
            x2="100%"
            y2="7.5"
            stroke="#007D87"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  );
}

