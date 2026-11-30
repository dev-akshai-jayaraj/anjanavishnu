import { useState } from "react";
import { MAX_GUESTS, RSVP_ENDPOINT, wedding } from "../data/wedding";
import { FrameCorners, Lamp, Lotus } from "./Ornaments";
import Reveal from "./Reveal";

const STORE = "av-rsvp";
const EMPTY = { name: "", phone: "", attending: "", guests: 1, side: "", message: "", website: "" };

function loadPrevious() {
  try {
    const prev = JSON.parse(localStorage.getItem(STORE) || "null");
    if (prev) return { ...EMPTY, ...prev, guests: +prev.guests > 0 ? +prev.guests : 1, website: "" };
  } catch {
    /* ignore */
  }
  return EMPTY;
}

function validate(d) {
  return {
    name: d.name.trim().length < 2,
    phone: !/^[+\d][\d\s-]{6,18}$/.test(d.phone.trim()),
    attending: d.attending !== "Yes" && d.attending !== "No",
  };
}

function Pill({ name, value, checked, onChange, children }) {
  return (
    <label className="pill">
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} />
      <span>{children}</span>
    </label>
  );
}

export default function RsvpForm() {
  const [form, setForm] = useState(loadPrevious);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | done | error
  const [result, setResult] = useState(null);

  const set = (key) => (e) => {
    const value = e?.target ? e.target.value : e;
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: false }));
  };
  const stepGuests = (d) => setForm((f) => ({ ...f, guests: Math.min(MAX_GUESTS, Math.max(1, (+f.guests || 1) + d)) }));

  async function onSubmit(e) {
    e.preventDefault();
    if (form.website) return; // honeypot

    const errs = validate(form);
    setErrors(errs);
    const firstBad = Object.keys(errs).find((k) => errs[k]);
    if (firstBad) {
      document.querySelector(`[name="${firstBad}"]`)?.focus();
      return;
    }

    const payload = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      attending: form.attending,
      guests: form.attending === "No" ? "0" : String(Math.min(MAX_GUESTS, Math.max(1, +form.guests || 1))),
      side: form.side,
      message: form.message.trim(),
    };

    setStatus("sending");
    let saved = false;
    try {
      if (RSVP_ENDPOINT) {
        // Apps Script web apps don't return CORS headers; no-cors still delivers the POST.
        await fetch(RSVP_ENDPOINT, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
          body: new URLSearchParams({ ...payload, submittedAt: new Date().toISOString() }).toString(),
        });
        saved = true;
      } else {
        console.warn("[RSVP] VITE_RSVP_ENDPOINT not set — preview mode, response not saved:", payload);
      }
      try {
        localStorage.setItem(STORE, JSON.stringify(payload));
      } catch {
        /* ignore */
      }
      setResult({ ...payload, saved });
      setStatus("done");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }

  const first = result?.name.split(" ")[0];
  const declining = form.attending === "No";

  return (
    <section className="section rsvp" id="rsvp">
      <div className="container narrow">
        <Reveal className="frame frame--rsvp">
          <FrameCorners />
          <header className="section-head">
            <p className="eyebrow">Kindly Respond</p>
            <h2 className="title">RSVP</h2>
            <Lotus />
            <p className="rsvp__intro">
              Your presence and blessings would mean the world to us.
              <br className="br-d" /> Please let us know if you will be able to join.
            </p>
          </header>

          {status === "done" ? (
            <div className="thanks">
              <Lamp className="lamp-sm" />
              <h3 className="thanks__title">{result.attending === "Yes" ? "Thank you!" : "Thank you"}</h3>
              <p className="thanks__msg">
                {result.attending === "Yes"
                  ? `${first}, we are delighted you'll be with us${+result.guests > 1 ? ` — we've noted ${result.guests} guests` : ""}. See you on ${wedding.day} ${wedding.monthYear[0]}!`
                  : `${first}, we'll miss you dearly. Thank you for your love and blessings.`}
                {!result.saved && " (Preview mode — this response was not saved.)"}
              </p>
              <button className="link-btn" type="button" onClick={() => setStatus("idle")}>
                Update my response
              </button>
            </div>
          ) : (
            <form className="rsvp-form" onSubmit={onSubmit} noValidate>
              <div className={`field${errors.name ? " has-error" : ""}`}>
                <label htmlFor="f-name">Your name</label>
                <input id="f-name" name="name" type="text" autoComplete="name" maxLength={80} placeholder="Full name" value={form.name} onChange={set("name")} />
                <p className="field__err">Please enter your name.</p>
              </div>

              <div className={`field${errors.phone ? " has-error" : ""}`}>
                <label htmlFor="f-phone">Phone / WhatsApp</label>
                <input id="f-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" maxLength={20} placeholder="+91 ..." value={form.phone} onChange={set("phone")} />
                <p className="field__err">Please enter a valid phone number.</p>
              </div>

              <fieldset className={`field${errors.attending ? " has-error" : ""}`}>
                <legend>Will you attend?</legend>
                <div className="choice">
                  <Pill name="attending" value="Yes" checked={form.attending === "Yes"} onChange={set("attending")}>Joyfully accept</Pill>
                  <Pill name="attending" value="No" checked={form.attending === "No"} onChange={set("attending")}>Regretfully decline</Pill>
                </div>
                <p className="field__err">Please choose one.</p>
              </fieldset>

              <div className={`field field--guests${declining ? " is-hidden" : ""}`} aria-hidden={declining}>
                <label htmlFor="f-guests">Number of guests (including you)</label>
                <div className="stepper">
                  <button type="button" onClick={() => stepGuests(-1)} aria-label="Fewer guests" tabIndex={declining ? -1 : 0}>−</button>
                  <input
                    id="f-guests"
                    name="guests"
                    type="number"
                    min={1}
                    max={MAX_GUESTS}
                    inputMode="numeric"
                    tabIndex={declining ? -1 : 0}
                    value={form.guests}
                    onChange={(e) => set("guests")(e.target.value.replace(/\D/g, "").slice(0, 2))}
                    onBlur={() => stepGuests(0)}
                  />
                  <button type="button" onClick={() => stepGuests(1)} aria-label="More guests" tabIndex={declining ? -1 : 0}>+</button>
                </div>
              </div>

              <fieldset className="field">
                <legend>You are a guest of</legend>
                <div className="choice">
                  <Pill name="side" value="Bride (Anjana)" checked={form.side === "Bride (Anjana)"} onChange={set("side")}>{wedding.bride.name}'s family</Pill>
                  <Pill name="side" value="Groom (Vishnu)" checked={form.side === "Groom (Vishnu)"} onChange={set("side")}>{wedding.groom.name}'s family</Pill>
                </div>
              </fieldset>

              <div className="field">
                <label htmlFor="f-msg">
                  Blessings for the couple <span className="opt">(optional)</span>
                </label>
                <textarea id="f-msg" name="message" rows={3} maxLength={500} placeholder={`A few words for ${wedding.bride.name} & ${wedding.groom.name}`} value={form.message} onChange={set("message")} />
              </div>

              <input className="hp" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={form.website} onChange={set("website")} />

              <button className="btn btn--maroon btn--block" type="submit" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : "Send RSVP"}
              </button>
              <p className="form-status" role="status">
                {status === "error" && "Sorry, we couldn't send your RSVP. Please check your connection and try again."}
              </p>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
