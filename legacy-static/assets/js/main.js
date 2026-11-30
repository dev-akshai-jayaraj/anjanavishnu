/* =========================================================
   Anjana & Vishnu — invitation behaviour
   ========================================================= */

/* ---- CONFIG ---------------------------------------------------------
   RSVP_ENDPOINT: paste the Google Apps Script Web App URL here
   (see README.md → "Collecting RSVPs"). Leave empty to run in preview
   mode, where the form works but responses are NOT saved anywhere.
---------------------------------------------------------------------- */
const CONFIG = {
  RSVP_ENDPOINT: "",
  EVENT: {
    title: "Wedding of Anjana & Vishnu",
    // 10:30–11:00 IST (UTC+05:30)
    startUTC: "20261228T050000Z",
    endUTC: "20261228T053000Z",
    startISO: "2026-12-28T10:30:00+05:30",
    location: "M. D. Convention Centre, Konathukunnu, Thrissur, Kerala",
    details:
      "Thalikettu at Sreekrishna Temple, Guruvayoor.\nWedding celebration at M. D. Convention Centre, Konathukunnu, 10:30 – 11:00 AM.",
  },
};

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Cover / doors ---------- */
(function cover() {
  const cover = $("#cover");
  const btn = $("#openBtn");
  const open = () => {
    cover.classList.add("is-open");
    document.body.classList.remove("is-locked");
    showerPetals();
    setTimeout(() => cover.classList.add("is-gone"), reduceMotion ? 50 : 1700);
    revealHero();
  };
  btn.addEventListener("click", open);
  // Skip the cover when deep-linking to a section (e.g. ...#rsvp)
  if (location.hash && location.hash !== "#") {
    cover.classList.add("is-open", "is-gone");
    document.body.classList.remove("is-locked");
  }
})();

function revealHero() {
  $$(".hero .reveal").forEach((el, i) => setTimeout(() => el.classList.add("is-in"), 400 + i * 250));
}

/* ---------- Jasmine & gold petals ---------- */
function showerPetals() {
  if (reduceMotion) return;
  const box = $("#petals");
  const count = window.innerWidth < 600 ? 22 : 38;
  for (let i = 0; i < count; i++) {
    const p = document.createElement("span");
    p.className = "petal" + (Math.random() < 0.3 ? " petal--gold" : "");
    const size = 7 + Math.random() * 8;
    p.style.left = Math.random() * 100 + "vw";
    p.style.width = size + "px";
    p.style.height = size * 1.35 + "px";
    p.style.setProperty("--dx", (Math.random() * 160 - 80).toFixed(0) + "px");
    p.style.setProperty("--rot", (Math.random() * 720 - 360).toFixed(0) + "deg");
    p.style.animationDuration = 4 + Math.random() * 4 + "s";
    p.style.animationDelay = Math.random() * 1.8 + "s";
    box.appendChild(p);
    p.addEventListener("animationend", () => p.remove());
  }
}

/* ---------- Scroll reveal ---------- */
(function reveal() {
  const els = $$(".reveal").filter((el) => !el.closest(".hero"));
  if (!("IntersectionObserver" in window)) return els.forEach((el) => el.classList.add("is-in"));
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );
  els.forEach((el) => io.observe(el));
  // If the cover was skipped, show hero immediately
  if ($("#cover").classList.contains("is-gone")) revealHero();
})();

/* ---------- Countdown ---------- */
(function countdown() {
  const target = new Date(CONFIG.EVENT.startISO).getTime();
  const wrap = $("#countdown");
  const out = {
    days: $('[data-cd="days"]'),
    hours: $('[data-cd="hours"]'),
    mins: $('[data-cd="mins"]'),
    secs: $('[data-cd="secs"]'),
  };
  const pad = (n) => String(n).padStart(2, "0");
  function tick() {
    let d = Math.max(0, target - Date.now());
    if (d === 0) {
      wrap.classList.add("is-done");
      wrap.textContent = "Today we celebrate — thank you for your blessings.";
      return clearInterval(timer);
    }
    const days = Math.floor(d / 864e5); d -= days * 864e5;
    const hours = Math.floor(d / 36e5); d -= hours * 36e5;
    const mins = Math.floor(d / 6e4); d -= mins * 6e4;
    out.days.textContent = days;
    out.hours.textContent = pad(hours);
    out.mins.textContent = pad(mins);
    out.secs.textContent = pad(Math.floor(d / 1e3));
  }
  const timer = setInterval(tick, 1000);
  tick();
})();

/* ---------- Calendar ---------- */
(function calendar() {
  const e = CONFIG.EVENT;
  const g = new URL("https://calendar.google.com/calendar/render");
  g.searchParams.set("action", "TEMPLATE");
  g.searchParams.set("text", e.title);
  g.searchParams.set("dates", `${e.startUTC}/${e.endUTC}`);
  g.searchParams.set("location", e.location);
  g.searchParams.set("details", e.details);
  $("#gcal").href = g.toString();

  $("#ics").addEventListener("click", () => {
    const esc = (s) => s.replace(/\\/g, "\\\\").replace(/,/g, "\\,").replace(/;/g, "\\;").replace(/\n/g, "\\n");
    const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Anjana & Vishnu//Wedding//EN",
      "CALSCALE:GREGORIAN",
      "BEGIN:VEVENT",
      "UID:anjana-vishnu-20261228@wedding",
      `DTSTAMP:${stamp}`,
      `DTSTART:${e.startUTC}`,
      `DTEND:${e.endUTC}`,
      `SUMMARY:${esc(e.title)}`,
      `LOCATION:${esc(e.location)}`,
      `DESCRIPTION:${esc(e.details)}`,
      "BEGIN:VALARM",
      "TRIGGER:-P1D",
      "ACTION:DISPLAY",
      "DESCRIPTION:Wedding of Anjana & Vishnu tomorrow",
      "END:VALARM",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: "Anjana-Vishnu-Wedding.ics" });
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
})();

/* ---------- Lightbox ---------- */
(function lightbox() {
  const items = $$(".gallery .g").sort((a, b) => a.dataset.index - b.dataset.index);
  const lb = $("#lightbox");
  const img = $("#lbImg");
  let idx = 0;
  let lastFocus = null;
  const show = (i) => {
    idx = (i + items.length) % items.length;
    const src = $("img", items[idx]);
    img.src = src.src;
    img.alt = src.alt;
  };
  const open = (i) => {
    lastFocus = document.activeElement;
    show(i);
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    $(".lb-close", lb).focus();
  };
  const close = () => {
    lb.hidden = true;
    document.body.style.overflow = "";
    lastFocus && lastFocus.focus();
  };
  items.forEach((b) => b.addEventListener("click", () => open(+b.dataset.index)));
  $(".lb-close", lb).addEventListener("click", close);
  $(".lb-prev", lb).addEventListener("click", () => show(idx - 1));
  $(".lb-next", lb).addEventListener("click", () => show(idx + 1));
  lb.addEventListener("click", (e) => e.target === lb && close());
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(idx - 1);
    if (e.key === "ArrowRight") show(idx + 1);
  });
  // swipe
  let x0 = null;
  lb.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
    x0 = null;
  });
})();

/* ---------- RSVP ---------- */
(function rsvp() {
  const form = $("#rsvpForm");
  const thanks = $("#thanks");
  const status = $("#formStatus");
  const submitBtn = $("#submitBtn");
  const guestsField = $("#guestsField");
  const guests = $("#f-guests");
  const STORE = "av-rsvp";

  // Guests stepper
  $$("[data-step]", form).forEach((b) =>
    b.addEventListener("click", () => {
      const v = Math.min(15, Math.max(1, (parseInt(guests.value, 10) || 1) + +b.dataset.step));
      guests.value = v;
    })
  );

  // Hide guest count when declining
  const syncGuests = () => {
    const att = form.elements.attending.value;
    guestsField.classList.toggle("is-hidden", att === "No");
  };
  $$('input[name="attending"]', form).forEach((r) => r.addEventListener("change", syncGuests));

  const setErr = (name, on) => {
    const el = $(`[data-err="${name}"]`, form);
    if (el) el.closest(".field").classList.toggle("has-error", on);
  };

  function validate(d) {
    let ok = true;
    const nameOk = d.name.length >= 2;
    const phoneOk = /^[+\d][\d\s-]{6,18}$/.test(d.phone);
    const attOk = d.attending === "Yes" || d.attending === "No";
    setErr("name", !nameOk);
    setErr("phone", !phoneOk);
    setErr("attending", !attOk);
    ok = nameOk && phoneOk && attOk;
    if (!ok) {
      const first = $(".has-error input", form);
      first && first.focus();
    }
    return ok;
  }

  function showThanks(d, saved) {
    const first = d.name.split(" ")[0];
    $("#thanksTitle").textContent = d.attending === "Yes" ? "Thank you!" : "Thank you";
    $("#thanksMsg").textContent =
      d.attending === "Yes"
        ? `${first}, we are delighted you'll be with us${+d.guests > 1 ? ` — we've noted ${d.guests} guests` : ""}. See you on 28 December!`
        : `${first}, we'll miss you dearly. Thank you for your love and blessings.`;
    if (!saved) {
      $("#thanksMsg").textContent += " (Preview mode — this response was not saved.)";
    }
    form.hidden = true;
    thanks.hidden = false;
  }

  form.addEventListener("input", (e) => {
    const f = e.target.closest(".field");
    if (f && f.classList.contains("has-error")) f.classList.remove("has-error");
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.textContent = "";
    if (form.elements.website.value) return; // bot

    const d = {
      name: form.elements.name.value.trim(),
      phone: form.elements.phone.value.trim(),
      attending: form.elements.attending.value,
      guests: form.elements.attending.value === "No" ? "0" : String(Math.min(15, Math.max(1, parseInt(guests.value, 10) || 1))),
      side: form.elements.side.value || "",
      message: form.elements.message.value.trim(),
    };
    if (!validate(d)) return;

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending…";

    let saved = false;
    try {
      if (CONFIG.RSVP_ENDPOINT) {
        // Apps Script web apps don't send CORS headers for this flow; no-cors
        // delivers the POST and we treat a resolved request as success.
        await fetch(CONFIG.RSVP_ENDPOINT, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
          body: new URLSearchParams({ ...d, submittedAt: new Date().toISOString() }).toString(),
        });
        saved = true;
      } else {
        console.warn("[RSVP] No RSVP_ENDPOINT configured — running in preview mode. Response:", d);
      }
      try { localStorage.setItem(STORE, JSON.stringify(d)); } catch (_) {}
      showThanks(d, saved);
    } catch (err) {
      console.error(err);
      status.textContent = "Sorry, we couldn't send your RSVP. Please check your connection and try again.";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send RSVP";
    }
  });

  $("#editRsvp").addEventListener("click", () => {
    thanks.hidden = true;
    form.hidden = false;
    form.elements.name.focus();
  });

  // Prefill from a previous response on this device
  try {
    const prev = JSON.parse(localStorage.getItem(STORE) || "null");
    if (prev) {
      form.elements.name.value = prev.name || "";
      form.elements.phone.value = prev.phone || "";
      if (prev.attending) form.elements.attending.value = prev.attending;
      if (prev.side) form.elements.side.value = prev.side;
      guests.value = prev.guests && prev.guests !== "0" ? prev.guests : 1;
      form.elements.message.value = prev.message || "";
      syncGuests();
    }
  } catch (_) {}
})();
