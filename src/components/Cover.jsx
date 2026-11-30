import { useEffect, useState } from "react";
import { wedding } from "../data/wedding";
import { Bracket, Lamp, Rosette } from "./Ornaments";

const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Panel({ kind, medallion = false }) {
  return (
    <div className={`door__panel door__panel--${kind}`}>
      <span className="door__studs" />
      {["tl", "tr", "bl", "br"].map((c) => (
        <Bracket key={c} className={`door__bracket door__bracket--${c}`} />
      ))}
      {medallion && <Rosette className="door__medallion" />}
    </div>
  );
}

// The invitation plaque. Rendered once per door leaf and clipped to that
// leaf, so it reads whole while closed and splits as the doors swing open.
function Plaque({ onOpen, primary }) {
  return (
    <div className="plaque" aria-hidden={!primary}>
      <div className="plaque__inner">
        <p className="ml plaque__ml">ശുഭവിവാഹം</p>
        <Lamp className="plaque__lamp" />
        <h1 className="plaque__names">
          {wedding.bride.name} <span className="amp">&amp;</span> {wedding.groom.name}
        </h1>
        <p className="plaque__place">{wedding.place}</p>
        <button
          id={primary ? "openBtn" : undefined}
          className="btn btn--gold"
          type="button"
          onClick={onOpen}
          tabIndex={primary ? 0 : -1}
        >
          Open Invitation
        </button>
      </div>
    </div>
  );
}

function Leaf({ side, onOpen }) {
  return (
    <div className={`door door--${side}`}>
      <div className="door__leaf">
        <Panel kind="top" medallion />
        <Panel kind="mid" />
        <Panel kind="bot" medallion />
      </div>
      <span className="door__astragal" aria-hidden="true" />
      <span className="door__knocker" aria-hidden="true">
        <Rosette className="door__knocker-plate" />
        <span className="door__knocker-ring" />
      </span>
      <div className="door__plaque-clip">
        <Plaque onOpen={onOpen} primary={side === "left"} />
      </div>
    </div>
  );
}

// Carved teak temple doors clad in brass, swinging inward to reveal the invitation.
export default function Cover({ opened, onOpen }) {
  const [gone, setGone] = useState(opened);

  useEffect(() => {
    if (!opened) return;
    const t = setTimeout(() => setGone(true), reduceMotion() ? 50 : 2400);
    return () => clearTimeout(t);
  }, [opened]);

  if (gone) return null;

  return (
    <div className={`cover${opened ? " is-open" : ""}`} role="dialog" aria-label="Wedding invitation cover">
      <span className="cover__glow" aria-hidden="true" />
      <Leaf side="left" onOpen={onOpen} />
      <Leaf side="right" onOpen={onOpen} />
    </div>
  );
}
