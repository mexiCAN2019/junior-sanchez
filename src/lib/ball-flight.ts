/** Flight of a tennis ball with drag and spin (Magnus force), in SI units. */

export const COURT = { net: 11.885, netHeight: 0.914, service: 18.285, baseline: 23.77 };

export interface Shot {
  /** km/h, degrees above horizontal, rpm (positive is topspin) */
  speed: number;
  angle: number;
  spin: number;
}
export interface Sample {
  t: number;
  x: number;
  y: number;
}
export interface Flight {
  path: Sample[];
  bounce: number | null;
  netClearance: number;
  result: "in" | "net" | "long";
}

const MASS = 0.057;
const RADIUS = 0.0335;
const AIR = 1.2;
const DRAG = 0.55;
const G = 9.81;
const STEP = 0.004;
const START_HEIGHT = 0.9;

export function fly({ speed, angle, spin }: Shot): Flight {
  const k = (0.5 * AIR * Math.PI * RADIUS ** 2) / MASS;
  let x = 0;
  let y = START_HEIGHT;
  let vx = (speed / 3.6) * Math.cos((angle * Math.PI) / 180);
  let vy = (speed / 3.6) * Math.sin((angle * Math.PI) / 180);
  let w = (spin * 2 * Math.PI) / 60;
  let bounce: number | null = null;
  let netClearance = -COURT.netHeight;
  const path: Sample[] = [{ t: 0, x, y }];

  for (let i = 1; i * STEP < 4; i++) {
    const v = Math.hypot(vx, vy);
    const surface = Math.abs(w) * RADIUS;
    // Lift grows with spin relative to speed; topspin pushes the ball down.
    const lift = surface < 0.01 ? 0 : -Math.sign(w) / (2 + v / surface);
    const ax = -k * v * (DRAG * vx + lift * vy);
    const ay = -G - k * v * (DRAG * vy - lift * vx);
    vx += ax * STEP;
    vy += ay * STEP;
    const px = x;
    x += vx * STEP;
    y += vy * STEP;

    if (px < COURT.net && x >= COURT.net) {
      netClearance = y - RADIUS - COURT.netHeight;
      if (netClearance < 0) {
        path.push({ t: i * STEP, x: COURT.net, y });
        return { path, bounce: null, netClearance, result: "net" };
      }
    }
    if (y <= RADIUS && vy < 0) {
      if (bounce !== null) break;
      if (x < COURT.net) return { path, bounce: x, netClearance, result: "net" };
      bounce = x;
      y = RADIUS;
      // The court grabs the ball: topspin kicks it forward, backspin holds it up.
      const slip = vx - w * RADIUS;
      const grip = Math.sign(slip) * Math.min(Math.abs(slip) * 0.4, 0.6 * 1.75 * Math.abs(vy));
      vx -= grip;
      w += (grip / RADIUS) * 1.5;
      vy = -vy * 0.75;
    }
    if (i % 3 === 0) path.push({ t: i * STEP, x, y });
    if (x > 31) break;
  }
  return { path, bounce, netClearance, result: bounce !== null && bounce <= COURT.baseline ? "in" : "long" };
}
