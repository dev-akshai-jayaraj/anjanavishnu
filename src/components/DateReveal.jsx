import { wedding } from "../data/wedding";

/**
 * Palm-leaf manuscript (ola) date reveal: a rolled leaf tied with red thread.
 * Tapping unties the thread, the rolls part, and the date appears in ink.
 */
export default function DateReveal({ revealed, onReveal }) {
  const [month, year] = wedding.monthYear;

  return (
    <div className={`ola${revealed ? " is-open" : ""}`}>
      <button
        type="button"
        className="ola__stage"
        onClick={onReveal}
        disabled={revealed}
        aria-expanded={revealed}
        aria-label={revealed ? `${wedding.dateLong}` : "Unroll the palm leaf to reveal the wedding date"}
      >
        <span className="ola__roll ola__roll--l" aria-hidden="true" />
        <span className="ola__roll ola__roll--r" aria-hidden="true" />

        <span className="ola__leaf" aria-hidden={!revealed}>
          <span className="ola__ink ola__ink--1 ml">ശുഭദിനം</span>
          <span className="ola__date ola__ink ola__ink--2">
            <span className="ola__side">{wedding.weekday}</span>
            <span className="ola__day">{wedding.day}</span>
            <span className="ola__side">
              {month}
              <br />
              {year}
            </span>
          </span>
          <span className="ola__ink ola__ink--3 ola__ml">
            <span className="ml">{wedding.malayalamDate.ml}</span> &nbsp;·&nbsp; {wedding.malayalamDate.en}
          </span>
        </span>

        <span className="ola__thread" aria-hidden="true">
          <span className="ola__knot" />
        </span>
      </button>

      <p className="ola__hint" aria-hidden={revealed}>
        Tap to unroll
      </p>
    </div>
  );
}
