import { useState } from "react";
import { wedding } from "../data/wedding";
import useCountdown from "../hooks/useCountdown";
import { downloadIcs, googleCalendarUrl } from "../lib/calendar";
import DateReveal from "./DateReveal";
import { Chuttuvilakku, Kasavu } from "./Ornaments";
import Reveal from "./Reveal";

const pad = (n) => String(n).padStart(2, "0");

export default function DateBand() {
  const c = useCountdown(wedding.event.startISO);
  const [revealed, setRevealed] = useState(false);

  return (
    <section className="section date-band" id="date">
      <Kasavu />
      <Chuttuvilakku />
      <Reveal className="container date-band__inner">
        <p className="eyebrow eyebrow--light">Save the Date</p>

        <DateReveal revealed={revealed} onReveal={() => setRevealed(true)} />

        <div className={`after-reveal${revealed ? " is-shown" : ""}`} aria-hidden={!revealed}>
          <div className="after-reveal__inner">
          {c.done ? (
            <p className="countdown is-done">Today we celebrate — thank you for your blessings.</p>
          ) : (
            <div className="countdown">
              {[
                [c.days, "Days"],
                [pad(c.hours), "Hours"],
                [pad(c.mins), "Minutes"],
                [pad(c.secs), "Seconds"],
              ].map(([v, label]) => (
                <div key={label}>
                  <span>{v}</span>
                  <small>{label}</small>
                </div>
              ))}
            </div>
          )}

          <div className="cal-actions">
            <a
              className="btn btn--ghost-light"
              href={googleCalendarUrl(wedding.event)}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={revealed ? 0 : -1}
            >
              Add to Google Calendar
            </a>
            <button className="btn btn--ghost-light" type="button" onClick={() => downloadIcs(wedding.event)} tabIndex={revealed ? 0 : -1}>
              Download .ics
            </button>
          </div>
          </div>
        </div>
      </Reveal>
      <Chuttuvilakku />
      <Kasavu />
    </section>
  );
}
