/* Temple ornaments: nilavilakku, lotus, kasavu, chuttuvilakku, padippura roof */

// Gradients + reusable symbols, rendered once at the app root.
export function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <linearGradient id="brass" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#7d5a1e" />
          <stop offset=".45" stopColor="#f1d58a" />
          <stop offset=".6" stopColor="#d7b05a" />
          <stop offset="1" stopColor="#7d5a1e" />
        </linearGradient>
        <linearGradient id="brassV" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#f6dd94" />
          <stop offset=".5" stopColor="#c99a43" />
          <stop offset="1" stopColor="#7d5a1e" />
        </linearGradient>
        <radialGradient id="flameGrad" cx=".5" cy=".75" r=".7">
          <stop offset="0" stopColor="#fff7d6" />
          <stop offset=".45" stopColor="#ffcf5a" />
          <stop offset="1" stopColor="#e2611c" />
        </radialGradient>
        <linearGradient id="diyaFlame" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fff8d8" />
          <stop offset=".35" stopColor="#ffd457" />
          <stop offset=".75" stopColor="#ff8a1e" />
          <stop offset="1" stopColor="#d4430e" />
        </linearGradient>
        <radialGradient id="halo">
          <stop offset="0" stopColor="#ffc861" stopOpacity=".6" />
          <stop offset="1" stopColor="#ffc861" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="copper" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#7a3d1f" />
          <stop offset="1" stopColor="#4a1f0f" />
        </linearGradient>
        <pattern id="tiles" width="14" height="10" patternUnits="userSpaceOnUse">
          <rect width="14" height="10" fill="url(#copper)" />
          <path d="M0 10V0M7 10V0" stroke="#2e1208" strokeOpacity=".45" strokeWidth="1" />
          <path d="M0 9.5H14" stroke="#c98a4a" strokeOpacity=".25" />
        </pattern>
      </defs>

      <symbol id="lotus" viewBox="-80 -18 160 30">
        <path d="M-78 4H-24M24 4H78" stroke="currentColor" strokeWidth=".8" />
        <circle cx="-20" cy="4" r="1.6" fill="currentColor" />
        <circle cx="20" cy="4" r="1.6" fill="currentColor" />
        <g fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M0-15C6-8 6 0 0 8C-6 0-6-8 0-15Z" />
          <path d="M0 8C-3-1-9-6-15-6C-14 1-8 7 0 8Z" />
          <path d="M0 8C3-1 9-6 15-6C14 1 8 7 0 8Z" />
          <path d="M-15 8H15" />
        </g>
      </symbol>

      <symbol id="lamp" viewBox="0 0 120 260">
        <path className="flame f1" d="M20 84C15 77 16 69 20 60C24 69 25 77 20 84Z" fill="url(#flameGrad)" />
        <path className="flame f2" d="M40 81C35 74 36 66 40 57C44 66 45 74 40 81Z" fill="url(#flameGrad)" />
        <path className="flame f3" d="M80 81C75 74 76 66 80 57C84 66 85 74 80 81Z" fill="url(#flameGrad)" />
        <path className="flame f4" d="M100 84C95 77 96 69 100 60C104 69 105 77 100 84Z" fill="url(#flameGrad)" />
        <g fill="url(#brass)">
          <circle cx="60" cy="30" r="5" />
          <path d="M60 34C51 44 49 56 54 66H66C71 56 69 44 60 34Z" />
          <rect x="57" y="65" width="6" height="18" />
          <path d="M12 83Q60 77 108 83Q101 102 60 104Q19 102 12 83Z" />
          <path d="M55 103H65L63.5 210H56.5Z" />
          <ellipse cx="60" cy="120" rx="11" ry="4.5" />
          <ellipse cx="60" cy="152" rx="8" ry="3.5" />
          <ellipse cx="60" cy="184" rx="11" ry="4.5" />
          <path d="M56 206H64Q73 221 93 227Q104 231 101 240H19Q16 231 27 227Q47 221 56 206Z" />
          <rect x="10" y="239" width="100" height="9" rx="3" />
        </g>
        <ellipse cx="60" cy="83" rx="44" ry="3" fill="#5a3f12" opacity=".35" />
      </symbol>

      {/* small diya for the chuttuvilakku row */}
      <symbol id="diya" viewBox="0 0 24 40">
        <circle cx="12" cy="12" r="11" fill="url(#halo)" />
        <path className="flame dflame" d="M12 18.5C7.6 14 8.4 7.5 12 0C15.6 7.5 16.4 14 12 18.5Z" fill="url(#diyaFlame)" />
        <path d="M3 17Q12 15 21 17Q19 23 12 23.5Q5 23 3 17Z" fill="url(#brassV)" />
        <rect x="10.5" y="23" width="3" height="9" fill="url(#brass)" />
        <path d="M6 34Q12 30 18 34V36H6Z" fill="url(#brass)" />
      </symbol>

      {/* brass corner bracket with lobed ends and rivets */}
      <symbol id="bracket" viewBox="0 0 40 40">
        <path
          d="M2 2H29C33 2 36 4.5 35.5 7.5C35 10.5 31.5 11 29.5 9.5L27.5 8.5H8.5V27.5L9.5 29.5C11 31.5 10.5 35 7.5 35.5C4.5 36 2 33 2 29Z"
          fill="url(#brassV)"
          stroke="#5a3a10"
          strokeWidth=".6"
        />
        <path d="M5 5H27M5 5V27" stroke="#fff0b8" strokeOpacity=".55" strokeWidth=".8" />
        <g fill="#4a2e0c">
          <circle cx="5.3" cy="5.3" r="1.5" />
          <circle cx="19" cy="5.2" r="1.2" />
          <circle cx="5.2" cy="19" r="1.2" />
        </g>
      </symbol>

      {/* brass lotus rosette */}
      <symbol id="rosette" viewBox="-50 -50 100 100">
        <circle r="48" fill="url(#brassV)" stroke="#5a3a10" strokeWidth="1" />
        <circle r="42" fill="none" stroke="#5a3a10" strokeOpacity=".6" strokeWidth=".8" strokeDasharray="2 3" />
        <g fill="url(#brass)" stroke="#5a3a10" strokeWidth=".7">
          {Array.from({ length: 8 }, (_, i) => (
            <path key={i} d="M0-38C8-28 8-16 0-10C-8-16-8-28 0-38Z" transform={`rotate(${i * 45})`} />
          ))}
        </g>
        <g fill="none" stroke="#5a3a10" strokeOpacity=".7" strokeWidth=".6">
          {Array.from({ length: 8 }, (_, i) => (
            <path key={i} d="M0-30C5-24 5-18 0-14C-5-18-5-24 0-30Z" transform={`rotate(${i * 45 + 22.5})`} />
          ))}
        </g>
        <circle r="11" fill="url(#brassV)" stroke="#5a3a10" strokeWidth=".8" />
        <circle r="5" fill="#f6e3a1" stroke="#7d5a1e" strokeWidth=".6" />
      </symbol>

      {/* kalasam — the brass finial crowning a temple roof */}
      <symbol id="kalasam" viewBox="0 0 40 70">
        <g fill="url(#brass)">
          <path d="M20 0L23 10H17Z" />
          <circle cx="20" cy="14" r="5" />
          <ellipse cx="20" cy="24" rx="8" ry="6" />
          <ellipse cx="20" cy="37" rx="11" ry="8" />
          <rect x="14" y="44" width="12" height="6" />
          <ellipse cx="20" cy="55" rx="13" ry="6" />
          <rect x="10" y="60" width="20" height="10" />
        </g>
      </symbol>

      {/* temple filigree corner */}
      <symbol id="corner" viewBox="0 0 80 80">
        <g fill="none" stroke="currentColor" strokeLinecap="round">
          <path d="M4 78V22C4 12 12 4 22 4H78" strokeWidth="1.2" />
          <path d="M10 78V26C10 17 17 10 26 10H78" strokeWidth=".7" />
          <path d="M10 46C19 46 24 40 24 33C24 27 19 24 15 27" strokeWidth=".9" />
          <path d="M46 10C46 19 40 24 33 24C27 24 24 19 27 15" strokeWidth=".9" />
          <path d="M24 33C30 33 33 30 33 24" strokeWidth=".7" />
        </g>
        <g fill="currentColor">
          <path d="M14 14C21 14 26 19 26 26C19 26 14 21 14 14Z" />
          <circle cx="78" cy="4" r="1.8" />
          <circle cx="4" cy="78" r="1.8" />
          <circle cx="58" cy="10" r="1.2" />
          <circle cx="10" cy="58" r="1.2" />
        </g>
      </symbol>
    </svg>
  );
}

// Gold filigree in the four corners of a framed card.
export function FrameCorners() {
  return (
    <>
      {["tl", "tr", "bl", "br"].map((p) => (
        <svg key={p} className={`corner corner--${p}`} aria-hidden="true">
          <use href="#corner" />
        </svg>
      ))}
    </>
  );
}

export const Kalasam = ({ className = "" }) => (
  <svg className={className} viewBox="0 0 40 70" aria-hidden="true">
    <use href="#kalasam" />
  </svg>
);

// Lotus mandala: two rings of petals around a seed circle.
export function Mandala({ className = "" }) {
  const petal = "M0-60C9-48 9-30 0-20C-9-30-9-48 0-60Z";
  const small = "M0-86C6-78 6-68 0-62C-6-68-6-78 0-86Z";
  return (
    <svg className={className} viewBox="-100 -100 200 200" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth=".6">
        <circle r="96" />
        <circle r="90" strokeDasharray="1 3" />
        <circle r="18" />
        <circle r="12" />
        {Array.from({ length: 16 }, (_, i) => (
          <path key={`p${i}`} d={petal} transform={`rotate(${i * 22.5})`} />
        ))}
        {Array.from({ length: 24 }, (_, i) => (
          <path key={`s${i}`} d={small} transform={`rotate(${i * 15 + 7.5})`} />
        ))}
      </g>
    </svg>
  );
}

export const Lamp = ({ className = "" }) => (
  <svg className={className} aria-hidden="true">
    <use href="#lamp" />
  </svg>
);

export const Lotus = ({ className = "" }) => (
  <svg className={`lotus ${className}`} aria-hidden="true">
    <use href="#lotus" />
  </svg>
);

export const Kasavu = ({ short = false }) => (
  <div className={`kasavu${short ? " kasavu--short" : ""}`} aria-hidden="true" />
);

// Chuttuvilakku — the rows of oil lamps that ring a Kerala temple's outer wall.
export function Chuttuvilakku({ count = 30 }) {
  return (
    <div className="chuttu" aria-hidden="true">
      <div className="chuttu__lamps">
        {Array.from({ length: count }, (_, i) => (
          <svg
            key={i}
            className="chuttu__diya"
            style={{ "--d": `${-((i * 37) % 23) / 10}s`, "--t": `${1.4 + ((i * 13) % 9) / 10}s` }}
          >
            <use href="#diya" />
          </svg>
        ))}
      </div>
      <div className="chuttu__ledge" />
    </div>
  );
}

// Brass L-bracket for door-panel corners (drawn for top-left; mirror via CSS).
export const Bracket = ({ className = "" }) => (
  <svg className={className} viewBox="0 0 40 40" aria-hidden="true">
    <use href="#bracket" />
  </svg>
);

// Brass lotus rosette (door medallions, knocker plates).
export const Rosette = ({ className = "" }) => (
  <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
    <use href="#rosette" width="100" height="100" />
  </svg>
);

export const ThaliIcon = () => (
  <svg viewBox="0 0 64 64">
    <path d="M10 12c4 22 14 32 22 32s18-10 22-32" fill="none" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="32" cy="50" r="6" fill="none" stroke="currentColor" strokeWidth="1.6" />
    <path d="M32 46v8M28 50h8" stroke="currentColor" strokeWidth="1.2" />
    <g fill="currentColor">
      <circle cx="13" cy="20" r="1.4" />
      <circle cx="17" cy="29" r="1.4" />
      <circle cx="23" cy="37" r="1.4" />
      <circle cx="51" cy="20" r="1.4" />
      <circle cx="47" cy="29" r="1.4" />
      <circle cx="41" cy="37" r="1.4" />
    </g>
  </svg>
);
