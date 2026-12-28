import { useEffect, useRef } from "react";
import still from "../assets/avatar.webp";
import sheet from "../assets/expressions.webp";
import openingsSheet from "../assets/eyes.webp";
import { createAvatar } from "./avatarGl";
import { createGaze } from "./gaze";
import { BLENDS, CUES, EMOTIONS, FACES, GAZING, LAUGH_END, LAUGH_OUT } from "./expressions";

const HAIR = [null, [0.05, 0.25, 0.75], [0.55, 0.07, 0.16], [0.42, 0.44, 0.5]];

// Idle behaviour: [seconds without any input, expression].
const IDLE = [[9, "thinking"], [18, "bored"], [28, "yawn"]];

// Which part of the face a point (on the 1024 grid) falls on.
function partAt({ x, y }) {
  if (y < 420) return "hair";
  if (y < 490) return "brows";
  if (y < 580 && Math.abs(Math.abs(x - 515) - 112) < 75) return "eyes";
  if (y >= 700 && y < 800 && Math.abs(x - 515) < 100) return "mouth";
  if (y >= 800) return "beard";
  return "cheeks";
}

// His head stays put and his eyes follow the pointer. Click, hold, double click
// or drag for expressions; left alone, he thinks, gets bored and yawns.
function Avatar() {
  const root = useRef(null);
  const canvas = useRef(null);
  const api = useRef(null);

  useEffect(() => {
    const element = root.current;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const shown = { look: [0, 0, 0, 0], from: FACES.calm.face, to: FACES.calm.face, fade: 1, blink: 0, gazing: 1, tint: null };
    const next = { emotion: 0, blend: 0, cue: 0, hair: 0 };
    let current = "calm";
    let fadeMs = 160;
    let press = null;
    let presses = [];
    let timers = [];
    let idle = [];
    let avatar = null;
    let frame = 0;
    let last = 0;

    const tick = (now) => {
      frame = 0;
      const dt = Math.min(now - last, 50);
      last = now;
      let moving = false;

      if (shown.fade < 1) {
        shown.fade = calm.matches ? 1 : Math.min(1, shown.fade + dt / fadeMs);
        moving = true;
      }
      const eyes = gaze.step(now, dt);
      shown.look = eyes.look;
      shown.blink = eyes.blink;
      if (eyes.moving) moving = true;
      // Ease the drawn eyes in and out as faces change.
      const want = GAZING.has(shown.to[0]) ? 1 : 0;
      if (shown.gazing !== want) {
        shown.gazing = calm.matches ? want : Math.max(0, Math.min(1, shown.gazing + (want ? dt : -dt) / fadeMs));
        moving = true;
      }

      avatar.draw(shown);
      if (moving) wake();
    };
    const wake = () => {
      if (!avatar || frame) return;
      last = performance.now() - 16;
      frame = requestAnimationFrame(tick);
    };

    const gaze = createGaze(element, { wake, still: calm });

    const show = (name) => {
      element.dataset.face = current = name;
      const { face, in: ms } = FACES[name];
      if (face[0] !== shown.to[0] || face[1] !== shown.to[1]) {
        if (shown.fade > 0.5) shown.from = shown.to;
        shown.to = face;
        shown.fade = 0;
        fadeMs = ms;
      }
      wake();
    };

    const stop = () => {
      timers.forEach(window.clearTimeout);
      timers = [];
    };
    // Plays expressions one after another, each for its own time, then rests.
    const play = (...names) => {
      stop();
      let at = 0;
      for (const name of names) {
        timers.push(window.setTimeout(() => show(name), at));
        at += FACES[name].hold;
      }
      timers.push(window.setTimeout(() => show("calm"), at));
    };

    const restartIdle = () => {
      idle.forEach(window.clearTimeout);
      idle = calm.matches ? [] : IDLE.map(([seconds, name]) => window.setTimeout(() => play(name), seconds * 1000));
    };

    const pointOn = (event) => {
      const box = element.getBoundingClientRect();
      return { x: ((event.clientX - box.left) / box.width) * 1024, y: ((event.clientY - box.top) / box.height) * 1024 };
    };

    const tap = (part) => {
      const now = performance.now();
      presses = [...presses.filter((time) => now - time < 2500), now];
      if (presses.length >= 5) {
        presses = [];
        play("annoyed");
      } else if (part === "hair") {
        shown.tint = HAIR[(next.hair = (next.hair + 1) % HAIR.length)];
        play("impressed");
      } else if (part === "eyes") play("wink");
      else if (part === "mouth") play("laugh", "chuckle", "laugh", "chuckle", "greet");
      else if (part === "brows") play(CUES[next.cue++ % CUES.length]);
      else if (part === "beard") play(BLENDS[next.blend++ % BLENDS.length]);
      else play(EMOTIONS[next.emotion++ % EMOTIONS.length]);
    };

    api.current = {
      enter(event) {
        // A quick brow flash, then a smile: the way men say hello.
        if (event.pointerType === "mouse" && current === "calm") play("browFlash", "greet");
      },
      down(event) {
        element.setPointerCapture(event.pointerId);
        press = { x: event.clientX, y: event.clientY, at: performance.now(), dragged: false };
        restartIdle();
        // Holding builds from a smile to a laugh.
        stop();
        timers = [["greet", 350], ["grin", 900], ["laugh", 1600]].map(([name, ms]) => window.setTimeout(() => show(name), ms));
      },
      move(event) {
        if (!press) return;
        const dx = event.clientX - press.x;
        const dy = event.clientY - press.y;
        if (Math.hypot(dx, dy) < 24) return;
        press.dragged = true;
        stop();
        // Each drag direction has its own expression.
        if (Math.abs(dy) > Math.abs(dx)) show(dy < 0 ? "surprised" : "sad");
        else show(dx < 0 ? "really" : "smugDoubt");
      },
      up(event) {
        if (!press) return;
        const { at, dragged } = press;
        press = null;
        if (dragged || performance.now() - at > 350) {
          stop();
          timers = [window.setTimeout(() => show("calm"), 900)];
        } else tap(partAt(pointOn(event)));
      },
      cancel() {
        press = null;
        play("calm");
      },
      // Enter and Space arrive as clicks with no pointer behind them.
      click(event) {
        if (event.detail === 0) tap("cheeks");
      },
      doubleClick() {
        play("laugh", "chuckle", "laugh");
      },
    };

    const image = new Image();
    const openings = new Image();
    let waiting = 2;
    image.onload = openings.onload = () => {
      if (--waiting) return;
      avatar = createAvatar(canvas.current, image, openings);
      if (!avatar) return; // the still picture underneath stays
      element.classList.add("live");
      wake();
      restartIdle();
    };
    // The expression sheet is large, so it waits until the page has loaded; the
    // still picture stands in until then.
    let waitingToLoad = 0;
    const load = () => {
      waitingToLoad = window.setTimeout(() => {
        image.src = sheet;
        openings.src = openingsSheet;
      }, 200);
    };
    if (document.readyState === "complete") load();
    else window.addEventListener("load", load, { once: true });

    const onMove = (event) => {
      restartIdle();
      if (element.getBoundingClientRect().bottom > 0) gaze.look(event.clientX, event.clientY);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("resize", wake);

    // A full-blown laugh: the mouth keeps breaking between wide and grinning.
    // It lasts for as long as the button is hovered or focused.
    let laughing = 0;
    const burst = () => {
      restartIdle(); // no drifting off to "thinking" mid-laugh
      play("laugh", "chuckle", "laugh", "chuckle");
    };
    const laughOut = () => {
      window.clearInterval(laughing);
      burst();
      laughing = window.setInterval(burst, 1500);
    };
    const laughEnd = () => {
      window.clearInterval(laughing);
      play("greet");
    };
    window.addEventListener(LAUGH_OUT, laughOut);
    window.addEventListener(LAUGH_END, laughEnd);

    return () => {
      image.onload = openings.onload = null;
      window.removeEventListener("load", load);
      window.clearTimeout(waitingToLoad);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", wake);
      window.removeEventListener(LAUGH_OUT, laughOut);
      window.removeEventListener(LAUGH_END, laughEnd);
      window.clearInterval(laughing);
      gaze.stop();
      idle.forEach(window.clearTimeout);
      stop();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <button
      type="button"
      className="avatar"
      ref={root}
      aria-label="3D cartoon of a bearded man. Click, hold or drag his face to change his expression."
      onPointerEnter={(event) => api.current.enter(event)}
      onPointerDown={(event) => api.current.down(event)}
      onPointerMove={(event) => api.current.move(event)}
      onPointerUp={(event) => api.current.up(event)}
      onPointerCancel={() => api.current.cancel()}
      onClick={(event) => api.current.click(event)}
      onDoubleClick={() => api.current.doubleClick()}
    >
      <img src={still} alt="" width="640" height="640" draggable="false" fetchPriority="high" />
      <canvas ref={canvas} aria-hidden="true" />
    </button>
  );
}

export default Avatar;
