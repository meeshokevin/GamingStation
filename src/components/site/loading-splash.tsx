/**
 * Branded splash screen shown for a split second on first paint.
 *
 * Why it is built this way:
 *  - CSS-only auto-dismiss (animation-fill-mode: forwards) so it never blocks
 *    the page if JavaScript is slow, disabled, or fails to hydrate.
 *  - `pointer-events: none` from the very first frame, so a tap during the
 *    fade still reaches the real CTA underneath instead of being swallowed.
 *  - `aria-hidden` + no interactive content: it is pure decoration and is
 *    invisible to screen readers.
 *  - `prefers-reduced-motion` collapses it to an instant fade (see globals.css).
 */
export function LoadingSplash() {
  return (
    <div className="gs-splash" aria-hidden="true">
      <div className="gs-splash__glow" />

      <div className="gs-splash__mark">
        <span className="gs-splash__ring" />
        <span className="gs-splash__logo">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-7"
          >
            <path d="M6 11h4M8 9v4M15.5 10.5h.01M18 12.5h.01" />
            <path d="M17.32 5H6.68a4 4 0 0 0-3.98 3.59l-.62 6A4 4 0 0 0 6.06 19h.55a2 2 0 0 0 1.7-.94l.83-1.25a2 2 0 0 1 1.66-.89h2.4a2 2 0 0 1 1.66.89l.83 1.25a2 2 0 0 0 1.7.94h.55a4 4 0 0 0 3.98-4.41l-.62-6A4 4 0 0 0 17.32 5Z" />
          </svg>
        </span>
      </div>

      <p className="gs-splash__word">
        GAMING<span>STATION</span>
      </p>

      <div className="gs-splash__bar">
        <span />
      </div>
    </div>
  );
}
