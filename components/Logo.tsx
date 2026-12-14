import { OWL, WORDMARK } from "@/lib/logo";

const RED = "#E5202E";
const BLACK = "#0B0B0C";

/**
 * The owl mark. `className="mark"` gets the blinking eyes, spinning lens rings and
 * pointer-following pupils (wired up in ClientEffects).
 */
export function OwlMark({ className = "mark", eyeClass = "eye" }: { className?: string; eyeClass?: string }) {
  return (
    <svg className={className} viewBox="20 25 160 165" aria-hidden="true">
      <path d={OWL.head} fill={RED} />
      {OWL.eyes.map(([cx, cy]) => (
        <g className={eyeClass} key={cx}>
          <circle cx={cx} cy={cy} r={OWL.rOuter} fill="#fff" />
          <circle className="ap" cx={cx} cy={cy} r={OWL.rOuter - 4} fill="none" stroke={RED} strokeWidth={1.6} strokeDasharray="6 4" opacity={0.55} />
          <g className="pupil">
            <circle cx={cx} cy={cy} r={OWL.rLens} fill={BLACK} />
            <circle cx={cx - 5} cy={cy - 5} r={OWL.rHighlight} fill="#fff" />
          </g>
        </g>
      ))}
      <path className="beak" d={OWL.beak} fill="#fff" />
    </svg>
  );
}

/** "Creative Owl" wordmark, optionally with the DIGITAL MEDIA tagline. */
export function Wordmark({ className = "wm", tagline = true }: { className?: string; tagline?: boolean }) {
  return (
    <svg className={className} viewBox={tagline ? WORDMARK.viewBox : WORDMARK.viewBoxNoTag} role="img" aria-label="Creative Owl">
      <path d={WORDMARK.creative} fill="#fff" />
      <path d={WORDMARK.owl} fill={RED} />
      {tagline && <path d={WORDMARK.tagline} fill="#A1A1AA" />}
    </svg>
  );
}
