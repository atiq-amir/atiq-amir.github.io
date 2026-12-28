import { useEffect, useRef, useState } from "react";
import { projects } from "../data/projects";
import { openProject } from "../openProject";
import "./css/Showcase.css";

const SHOTS = projects.filter((project) => project.image);
const STEP = 360 / SHOTS.length;
const SPEED = 9; // degrees a second
const frontOf = (angle) => ((Math.round(-angle / STEP) % SHOTS.length) + SHOTS.length) % SHOTS.length;

// A ring of project screenshots that turns by itself. Hover, focus or press to
// hold it; drag or use the arrow keys to turn it by hand.
function Showcase() {
  const ring = useRef(null);
  const turn = useRef(0);
  const drag = useRef(null);
  const held = useRef({ hover: false, focus: false });
  const [front, setFront] = useState(0);

  const paint = () => {
    ring.current.style.setProperty("--turn", `${turn.current}deg`);
    setFront(frontOf(turn.current));
  };

  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const element = ring.current;
    let frame = 0;
    let last = 0;
    const spin = (now) => {
      const seconds = Math.min(now - (last || now), 50) / 1000;
      last = now;
      if (!calm.matches && !drag.current && !held.current.hover && !held.current.focus) {
        turn.current -= SPEED * seconds;
        paint();
      }
      frame = requestAnimationFrame(spin);
    };
    // Only spin while the ring is on screen.
    const watcher = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) {
        element.classList.add("shown");
        // Cards turned away are never "near" to the browser, so fetch them all now.
        element.querySelectorAll("img").forEach((image) => (image.loading = "eager"));
        frame = requestAnimationFrame(spin);
      }
    });
    watcher.observe(element.parentElement);
    return () => {
      watcher.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const release = () => {
    drag.current = null;
  };

  // A press that never moved is a click on whichever screenshot is under it.
  const onPointerUp = (event) => {
    const press = drag.current;
    release();
    if (!press || press.moved) return;
    const item = document.elementFromPoint(event.clientX, event.clientY)?.closest(".ring-item");
    if (item) openProject(SHOTS[Number(item.dataset.index)]);
  };

  return (
    <section className="showcase" aria-labelledby="showcase-title">
      <h2 id="showcase-title" className="visually-hidden">Project gallery</h2>

      <div
        className="ring-view"
        role="group"
        tabIndex={0}
        aria-label="Project screenshots, turning. Click one to visit it. Drag or use arrow keys to turn; press Enter to visit the front one."
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") held.current.hover = true;
        }}
        onPointerLeave={() => {
          held.current.hover = false;
        }}
        onFocus={(event) => {
          held.current.focus = event.currentTarget.matches(":focus-visible");
        }}
        onBlur={() => {
          held.current.focus = false;
        }}
        onPointerDown={(event) => {
          drag.current = { x: event.clientX, turn: turn.current, moved: false };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (!drag.current) return;
          if (Math.abs(event.clientX - drag.current.x) > 6) drag.current.moved = true;
          if (!drag.current.moved) return;
          turn.current = drag.current.turn + (event.clientX - drag.current.x) * 0.25;
          paint();
        }}
        onPointerUp={onPointerUp}
        onPointerCancel={release}
        onKeyDown={(event) => {
          if (event.key === "Enter") openProject(SHOTS[front]);
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          turn.current += event.key === "ArrowLeft" ? STEP : -STEP;
          paint();
        }}
      >
        <div className="ring" ref={ring}>
          {SHOTS.map((project, i) => (
            <figure
              className={`ring-item ${front === i ? "front" : ""}`}
              key={project.title}
              data-index={i}
              style={{ "--angle": `${i * STEP}deg`, "--i": i }}
            >
              <img
                src={project.image}
                srcSet={project.imageSet}
                sizes="(max-width: 676px) 230px, (max-width: 1294px) 34vw, 440px"
                alt={`${project.title} screenshot`}
                width="1200"
                height="750"
                loading="lazy"
                fetchPriority="low"
                decoding="async"
                draggable="false"
              />
            </figure>
          ))}
        </div>
      </div>

      <p className="ring-name" key={front}>
        <button type="button" onClick={() => openProject(SHOTS[front])}>{SHOTS[front].title}</button>
      </p>
    </section>
  );
}

export default Showcase;
