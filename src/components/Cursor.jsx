import { useEffect, useRef } from "react";
import "./css/Cursor.css";

// The React atom as the pointer. Mouse only; touch screens and reduced motion
// keep the ordinary cursor.
function Cursor() {
  const atom = useRef(null);

  useEffect(() => {
    const able = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!able.matches) return undefined;

    const root = document.documentElement;
    const hide = () => root.classList.remove("has-cursor");
    const onMove = (event) => {
      if (event.pointerType !== "mouse") return hide();
      atom.current.style.translate = `${event.clientX}px ${event.clientY}px`;
      root.classList.add("has-cursor");
    };
    const onOut = (event) => !event.relatedTarget && hide();

    window.addEventListener("pointermove", onMove);
    document.addEventListener("pointerout", onOut);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onOut);
      hide();
    };
  }, []);

  return (
    <span className="cursor" ref={atom} aria-hidden="true">
      <svg viewBox="-12 -12 24 24">
        <circle r="2.1" />
        <g>
          <ellipse rx="11" ry="4.2" />
          <ellipse rx="11" ry="4.2" transform="rotate(60)" />
          <ellipse rx="11" ry="4.2" transform="rotate(120)" />
        </g>
      </svg>
    </span>
  );
}

export default Cursor;
