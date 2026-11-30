import { wedding } from "../data/wedding";
import { Kalasam, Lotus, ThaliIcon } from "./Ornaments";
import Reveal from "./Reveal";

export default function Ceremonies() {
  return (
    <section className="section events" id="events">
      <div className="container">
        <Reveal as="header" className="section-head">
          <p className="eyebrow">The Ceremonies</p>
          <h2 className="title">Where &amp; When</h2>
          <Lotus />
        </Reveal>

        <div className="event-grid">
          {wedding.ceremonies.map((ev, i) => (
            <Reveal as="article" className="event" key={ev.kind} delay={i * 150}>
              <Kalasam className="finial" />
              <div className="event__icon" aria-hidden="true">
                {ev.icon === "thali" ? (
                  <ThaliIcon />
                ) : (
                  <svg viewBox="0 0 120 260">
                    <use href="#lamp" />
                  </svg>
                )}
              </div>
              <p className="event__kind">{ev.kind}</p>
              <h3 className="event__place">{ev.place}</h3>
              <p className="event__addr">{ev.addr}</p>
              {ev.time && <p className="event__time">{ev.time}</p>}
              {ev.note ? <p className="event__note">{ev.note}</p> : <div className="event__spacer" />}
              <a className="btn btn--outline" href={ev.map} target="_blank" rel="noopener noreferrer">
                View on Map
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
