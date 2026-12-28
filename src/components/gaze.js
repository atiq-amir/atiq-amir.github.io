// Moves the eyes the way real ones move: quick jumps (saccades) between points,
// smooth tracking of small changes, a restless flicker while holding still, the
// odd glance away when nothing happens, and blinks at uneven intervals.

const RANGE_X = 17; // how far an iris travels, on the 1024 face grid
const RANGE_Y = 9;
const EYES = [403, 627];

const between = (a, b) => a + Math.random() * (b - a);

export function createGaze(element, { wake, still }) {
  let pointer = null;
  let movedAt = 0;
  let glance = null;
  let flicker = [0, 0];
  const at = [0, 0, 0, 0];
  let jump = null;
  let landedAt = 0;
  let blinkAt = -1000;
  const timers = {};

  const target = (now) => {
    const box = element.getBoundingClientRect();
    const reach = box.width * 0.9;
    return EYES.flatMap((eyeX, i) => {
      let x = 0;
      let y = 0;
      if (glance && now < glance.until) [x, y] = glance.to;
      else if (pointer) {
        // Each eye aims from its own spot, so they converge on something close.
        const dx = pointer[0] - (box.left + (eyeX / 1024) * box.width);
        const dy = pointer[1] - (box.top + (531 / 1024) * box.height);
        const distance = Math.hypot(dx, dy, reach);
        x = Math.max(-1, Math.min(1, (dx / distance) * 1.25));
        y = Math.max(-1, Math.min(1, (dy / distance) * 1.25));
      }
      return [x * RANGE_X + flicker[0], y * RANGE_Y + flicker[1] * (i ? 1 : 0.9)];
    });
  };

  const blink = (now = performance.now()) => {
    if (still.matches) return;
    blinkAt = now;
    wake();
  };

  const schedule = (name, min, max, run) => {
    timers[name] = window.setTimeout(() => {
      if (!still.matches) run();
      schedule(name, min, max, run);
    }, between(min, max));
  };
  schedule("blink", 2200, 5600, () => {
    blink();
    if (Math.random() < 0.15) timers.again = window.setTimeout(blink, 280);
  });
  schedule("flicker", 600, 1700, () => {
    flicker = [between(-1.2, 1.2), between(-0.8, 0.8)];
    wake();
  });
  schedule("glance", 2500, 5000, () => {
    const now = performance.now();
    if (now - movedAt < 3000) return;
    const away = Math.random() < 0.6;
    glance = away ? { to: [between(-0.8, 0.8), between(-0.4, 0.3)], until: now + between(500, 1300) } : null;
    wake();
    if (away) timers.back = window.setTimeout(wake, glance.until - now + 20);
  });

  return {
    look(x, y) {
      pointer = [x, y];
      movedAt = performance.now();
      glance = null;
      wake();
    },
    // Advances to "now"; returns the eye positions, blink amount and whether
    // anything is still moving.
    step(now, dt) {
      const goal = target(now);
      const gap = Math.hypot(goal[0] - at[0], goal[1] - at[1]);
      let moving = false;

      if (still.matches) goal.forEach((value, i) => (at[i] = value));
      else {
        if (!jump && gap > 6 && now - landedAt > 110) {
          jump = { from: [...at], began: now, lasts: 45 + gap * 2.2 };
          if (gap > 22 && now - blinkAt > 1500) blinkAt = now; // big shifts often come with a blink
        }
        if (jump) {
          const t = Math.min(1, (now - jump.began) / jump.lasts);
          const eased = 1 - (1 - t) ** 3;
          goal.forEach((value, i) => (at[i] = jump.from[i] + (value - jump.from[i]) * eased));
          if (t === 1) {
            jump = null;
            landedAt = now;
          }
          moving = true;
        } else if (gap > 0.05) {
          const ease = 1 - Math.exp(-dt / 55);
          goal.forEach((value, i) => (at[i] += (value - at[i]) * ease));
          moving = true;
        }
      }

      // Lids close faster than they open.
      const since = now - blinkAt;
      const shut = since < 0 || since > 190 ? 0 : since < 70 ? since / 70 : 1 - (since - 70) / 120;
      return { look: at, blink: shut, moving: moving || since < 200 };
    },
    stop() {
      Object.values(timers).forEach(window.clearTimeout);
    },
  };
}
