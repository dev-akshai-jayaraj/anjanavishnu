import { useEffect, useRef, useState } from "react";
import { wedding } from "../data/wedding";
import { hasMusic, initMusic, subscribe, toggle } from "../lib/music";

// Floating brass play/pause control + the (invisible) YouTube player host.
export default function Music({ visible }) {
  const host = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    initMusic(host.current);
    return subscribe(setPlaying);
  }, []);

  if (!hasMusic) return null;

  return (
    <>
      <div className="yt-host" aria-hidden="true">
        <div ref={host} />
      </div>

      <button
        type="button"
        className={`music-btn${playing ? " is-playing" : ""}${visible ? " is-visible" : ""}`}
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? "Pause music" : "Play music"}
        title={wedding.music.title}
        tabIndex={visible ? 0 : -1}
      >
        <span className="music-btn__ring" aria-hidden="true" />
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 17.5V5.5l10-2v12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="6.5" cy="17.5" r="2.5" fill="currentColor" />
          <circle cx="16.5" cy="15.5" r="2.5" fill="currentColor" />
          {!playing && <path d="M3 3l18 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />}
        </svg>
      </button>
    </>
  );
}
