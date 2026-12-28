import { useEffect, useRef } from "react";
import "./css/ScrollBar.css";

// An ink pill that eases after the page, stretching as it goes. It can be
// dragged, or the track clicked. Wheel and keyboard scrolling stay native.
function ScrollBar() {
  const track = useRef(null);
  const thumb = useRef(null);
  const api = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return undefined;

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;
    let shown = 0;
    let frame = 0;
    let last = 0;
    let grab = null;
    let top = 0;

    const sizes = () => {
      const room = root.scrollHeight - window.innerHeight;
      const length = track.current.clientHeight;
      const height = Math.max(56, (length * window.innerHeight) / root.scrollHeight);
      return { room, travel: length - height, height };
    };

    const draw = (now) => {
      const { room, travel, height } = sizes();
      track.current.classList.toggle("idle", room <= 0);
      top = room > 0 ? (window.scrollY / room) * travel : 0;
      const k = calm.matches || grab !== null ? 1 : 1 - Math.pow(0.82, Math.min(now - last, 50) / 16.7);
      last = now;
      const gap = top - shown;
      shown += gap * k;
      const stretch = calm.matches ? 0 : Math.min(Math.abs(gap) * 0.6, 48);
      thumb.current.style.height = `${height}px`;
      // Stretch towards where it has come from, like a drop being pulled.
      thumb.current.style.transformOrigin = gap > 0 ? "bottom" : "top";
      thumb.current.style.transform = `translateY(${shown}px) scaleY(${1 + stretch / height})`;
      frame = Math.abs(top - shown) > 0.3 ? requestAnimationFrame(draw) : 0;
    };
    const wake = () => {
      if (frame) return;
      last = performance.now() - 16;
      frame = requestAnimationFrame(draw);
    };

    const scrollFor = (y, behavior) => {
      const { room, travel } = sizes();
      window.scrollTo({ top: (y / travel) * room, behavior });
    };

    api.current = {
      down(event) {
        event.preventDefault();
        track.current.setPointerCapture(event.pointerId);
        track.current.classList.add("held");
        const y = event.clientY - track.current.getBoundingClientRect().top;
        const { height } = sizes();
        if (event.target === thumb.current) grab = y - shown;
        else {
          grab = height / 2;
          scrollFor(y - grab, "smooth");
        }
      },
      move(event) {
        if (grab === null) return;
        scrollFor(event.clientY - track.current.getBoundingClientRect().top - grab, "instant");
      },
      up() {
        grab = null;
        track.current.classList.remove("held");
      },
    };

    // The page grows as pictures load, so watch its height too.
    const watcher = new ResizeObserver(wake);
    watcher.observe(document.body);
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    wake();
    return () => {
      watcher.disconnect();
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      className="scrollbar"
      aria-hidden="true"
      ref={track}
      onPointerDown={(event) => api.current?.down(event)}
      onPointerMove={(event) => api.current?.move(event)}
      onPointerUp={() => api.current?.up()}
      onPointerCancel={() => api.current?.up()}
    >
      <div className="scrollbar-thumb" ref={thumb} />
    </div>
  );
}

export default ScrollBar;
