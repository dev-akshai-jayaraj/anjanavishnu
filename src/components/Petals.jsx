import { useEffect, useState } from "react";

// A one-time shower of jasmine and marigold-gold petals when the doors open.
export default function Petals({ active }) {
  const [petals, setPetals] = useState([]);

  useEffect(() => {
    if (!active || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const count = window.innerWidth < 600 ? 22 : 38;
    setPetals(
      Array.from({ length: count }, (_, i) => {
        const size = 7 + Math.random() * 8;
        return {
          id: i,
          gold: Math.random() < 0.3,
          style: {
            left: `${Math.random() * 100}vw`,
            width: `${size}px`,
            height: `${size * 1.35}px`,
            "--dx": `${Math.round(Math.random() * 160 - 80)}px`,
            "--rot": `${Math.round(Math.random() * 720 - 360)}deg`,
            animationDuration: `${4 + Math.random() * 4}s`,
            animationDelay: `${Math.random() * 1.8}s`,
          },
        };
      })
    );
    const t = setTimeout(() => setPetals([]), 10500);
    return () => clearTimeout(t);
  }, [active]);

  return (
    <div className="petals" aria-hidden="true">
      {petals.map((p) => (
        <span key={p.id} className={`petal${p.gold ? " petal--gold" : ""}`} style={p.style} />
      ))}
    </div>
  );
}
