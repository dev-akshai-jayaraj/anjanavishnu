import { useCallback, useEffect, useRef, useState } from "react";
import { wedding } from "../data/wedding";
import { Lotus } from "./Ornaments";
import Reveal from "./Reveal";

function Lightbox({ items, index, onClose, onStep }) {
  const closeRef = useRef(null);
  const touchX = useRef(null);

  useEffect(() => {
    const prevFocus = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onStep(-1);
      if (e.key === "ArrowRight") onStep(1);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus?.();
    };
  }, [onClose, onStep]);

  const item = items[index];
  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) onStep(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <button ref={closeRef} className="lb-btn lb-close" type="button" aria-label="Close" onClick={onClose}>×</button>
      <button className="lb-btn lb-prev" type="button" aria-label="Previous photo" onClick={() => onStep(-1)}>‹</button>
      <img src={item.src} alt={item.alt} />
      <button className="lb-btn lb-next" type="button" aria-label="Next photo" onClick={() => onStep(1)}>›</button>
    </div>
  );
}

export default function Gallery() {
  const items = wedding.gallery;
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d) => setOpen((i) => (i + d + items.length) % items.length), [items.length]);

  return (
    <section className="section gallery-sec" id="gallery">
      <div className="container">
        <Reveal as="header" className="section-head">
          <p className="eyebrow">Moments</p>
          <h2 className="title">Two Hearts, One Journey</h2>
          <Lotus />
        </Reveal>
        <Reveal className="gallery">
          {items.map((g, i) => (
            <button key={g.src + i} className={`g ${g.cls}`} type="button" onClick={() => setOpen(i)} aria-label={`View photo: ${g.alt}`}>
              <img src={g.src} alt={g.alt} loading="lazy" />
            </button>
          ))}
        </Reveal>
      </div>
      {open !== null && <Lightbox items={items} index={open} onClose={close} onStep={step} />}
    </section>
  );
}
