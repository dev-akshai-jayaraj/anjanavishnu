import { useEffect, useRef, useState } from "react";

/**
 * Fades its children up into place. Visibility comes from `show` when
 * given, otherwise from scrolling into view.
 */
export default function Reveal({ as: Tag = "div", className = "", show, delay = 0, children, ...rest }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (show !== undefined) return;
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [show]);

  const visible = show ?? inView;
  return (
    <Tag
      ref={ref}
      className={`reveal${visible ? " is-in" : ""}${className ? " " + className : ""}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
}
