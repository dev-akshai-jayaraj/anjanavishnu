// All invitation content lives here — edit text without touching components.
const img = (name) => `${import.meta.env.BASE_URL}img/${name}`;

export const wedding = {
  bride: {
    name: "Anjana",
    nameMl: "അഞ്ജന",
    relation: "D/o Mr. C. D. Manoharan",
    relation2: "& Mrs. Priya Manoharan",
    home: "Chanassery House, Vallivattom, Thrissur",
  },
  groom: {
    name: "Vishnu",
    nameMl: "വിഷ്ണു",
    relation: "S/o Mr. P. K. Vasudevan",
    relation2: "& Mrs. Bini Vasudevan",
    home: "Pollamchery House, Padiyoor, Thrissur",
  },

  dateLong: "Monday, 28 December 2026",
  dateShort: "28 · 12 · 2026",
  weekday: "Monday",
  day: "28",
  monthYear: ["December", "2026"],
  malayalamDate: { ml: "1202 ധനു 13", en: "1202 Dhanu 13" },
  place: "Thrissur · Kerala",

  blessing: ["With the blessings of Sree Guruvayurappan", "and our beloved elders"],

  ceremonies: [
    {
      kind: "Thalikettu",
      icon: "thali",
      place: "Sreekrishna Temple",
      addr: "Guruvayoor",
      note: "The sacred tying of the thali, in the divine presence of Sree Guruvayurappan.",
      map: "https://www.google.com/maps/search/?api=1&query=Guruvayur+Sree+Krishna+Temple",
    },
    {
      kind: "Wedding Celebration",
      icon: "lamp",
      place: "M. D. Convention Centre",
      addr: "Konathukunnu",
      time: "10:30 – 11:00 AM",
      map: "https://www.google.com/maps/search/?api=1&query=M.+D.+Convention+Centre+Konathukunnu",
    },
  ],

  // Countdown + calendar (10:30–11:00 IST = 05:00–05:30 UTC)
  event: {
    title: "Wedding of Anjana & Vishnu",
    startISO: "2026-12-28T10:30:00+05:30",
    startUTC: "20261228T050000Z",
    endUTC: "20261228T053000Z",
    location: "M. D. Convention Centre, Konathukunnu, Thrissur, Kerala",
    details:
      "Thalikettu at Sreekrishna Temple, Guruvayoor.\nWedding celebration at M. D. Convention Centre, Konathukunnu, 10:30 – 11:00 AM.",
  },

  // Background music — starts when the guest taps "Open Invitation".
  // If one of `files` exists under /public it is used (reliable on iPhones, no ads);
  // otherwise the YouTube video plays as a fallback.
  music: {
    title: "Wedding music",
    files: ["audio/song1.m4a"],
    youtubeId: "", // no YouTube fallback for song1
    start: 41, // seconds into the track (0:41)
    volume: 70, // 0–100
  },

  heroPhoto: { src: img("arch.jpg"), alt: "Anjana and Vishnu under a garden arch" },
  gallery: [
    { src: img("balcony.jpg"), alt: "Anjana and Vishnu on a balcony", cls: "g--balcony" },
    { src: img("garden.jpg"), alt: "Anjana and Vishnu in a garden", cls: "g--garden" },
    { src: img("embrace.jpg"), alt: "Vishnu kissing Anjana's forehead", cls: "g--embrace" },
    { src: img("bridge.jpg"), alt: "Anjana and Vishnu on a wooden bridge", cls: "g--bridge" },
    { src: img("arch.jpg"), alt: "Anjana kissing Vishnu's cheek", cls: "g--arch" },
  ],

  footer: {
    line: ["With love & best compliments from", "the families of Chanassery House & Pollamchery House"],
    ml: "ഏവർക്കും സ്വാഗതം",
    quote: "Your presence is our present; your blessings is our treasure.",
  },
};

// RSVP section is kept in the code but hidden — set to true to show it again.
export const SHOW_RSVP = false;

// Google Apps Script Web App URL — set VITE_RSVP_ENDPOINT in .env (see README).
export const RSVP_ENDPOINT = import.meta.env.VITE_RSVP_ENDPOINT || "";
export const MAX_GUESTS = 15;
