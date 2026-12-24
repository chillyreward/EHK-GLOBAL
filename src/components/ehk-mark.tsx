import { useId } from "react";

/** The EHK mark: E, H and a K whose upper stroke is an arrow. Inherits text colour. */
export function EhkMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 148 56"
      fill="currentColor"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <EhkMarkShapes />
    </svg>
  );
}

/**
 * The full logo, option 25 "Arrow-K Classic": the mark, one rule, then GLOBAL SOLUTIONS.
 * Use it where it can be at least about 12rem wide so the wording stays readable;
 * at smaller sizes use EhkMark on its own.
 */
export function EhkLogo({ className, title = "EHK Global Solutions" }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 214 104" className={className} role="img" aria-label={title} focusable="false" overflow="visible">
      <EhkMarkShapes />
      <rect y="74" width="140" height="2.6" fill="currentColor" />
      <text x="0" y="101" fill="currentColor" fontWeight="700" fontSize="10.4" letterSpacing="6.1">
        GLOBAL SOLUTIONS
      </text>
    </svg>
  );
}

/** The arrow from the K, drawn as a small icon for links and buttons. */
export function ArrowMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false">
      <path d="M3 13 13 3" />
      <path d="M5 3h8v8" />
    </svg>
  );
}

/** The mark's shapes in a 148 x 56 box, filled with the current text colour. */
function EhkMarkShapes() {
  const id = `k${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <g fill="currentColor">
      {/* E */}
      <rect width="10" height="56" />
      <rect width="32" height="10" />
      <rect y="23" width="27" height="10" />
      <rect y="46" width="32" height="10" />
      {/* H */}
      <g transform="translate(44 0)">
        <rect width="10" height="56" />
        <rect x="26" width="10" height="56" />
        <rect y="23" width="36" height="10" />
      </g>
      {/* K, with the arrow */}
      <g transform="translate(92 0)">
        <clipPath id={id}>
          <rect x="9.6" y="0" width="46.4" height="56" />
        </clipPath>
        <rect width="10.4" height="56" />
        <g clipPath={`url(#${id})`} stroke="currentColor" strokeWidth="11" fill="none">
          <line x1="8" y1="34" x2="38" y2="9" />
          <line x1="17" y1="23" x2="50" y2="60" />
        </g>
        <polyline
          points="19,5.5 40.5,5.5 40.5,27"
          fill="none"
          stroke="currentColor"
          strokeWidth="11"
          strokeLinejoin="miter"
          strokeLinecap="butt"
        />
      </g>
    </g>
  );
}
