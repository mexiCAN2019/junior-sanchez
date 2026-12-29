/**
 * A small side-view figure rig. The figure faces right, stands on y = 0, and up is
 * negative. Angles are in degrees: 0 points right, 90 down, 180 left, -90 up.
 * Legs are posed by where the feet are (inverse kinematics), arms by their angles.
 */

export type V = [number, number];

export interface Pose {
  hip: V;
  /** Torso lean from upright; positive leans forward. */
  lean: number;
  footF: V;
  footB: V;
  /** [upper arm angle, forearm angle]; R is the near arm. */
  armR: V;
  armL: V;
  /** [racquet angle, visible length 0..1, for when it points at the viewer] */
  rac: V;
}

export interface Key {
  t: number;
  pose: Pose;
}

export interface Joints {
  hip: V;
  neck: V;
  head: V;
  kneeF: V;
  kneeB: V;
  footF: V;
  footB: V;
  toeF: V;
  toeB: V;
  elbowR: V;
  elbowL: V;
  handR: V;
  handL: V;
  racThroat: V;
  racCenter: V;
  racAngle: number;
  racScale: number;
}

const THIGH = 52;
const SHIN = 50;
const TORSO = 64;
const UPPER = 36;
const FORE = 34;
const RACQUET = 60;
const ANKLE = 8;

const rad = (deg: number) => (deg * Math.PI) / 180;
const from = (p: V, deg: number, len: number): V => [
  p[0] + Math.cos(rad(deg)) * len,
  p[1] + Math.sin(rad(deg)) * len,
];

const flatten = (p: Pose) => [...p.hip, p.lean, ...p.footF, ...p.footB, ...p.armR, ...p.armL, ...p.rac];
const inflate = (n: number[]): Pose => ({
  hip: [n[0], n[1]],
  lean: n[2],
  footF: [n[3], n[4]],
  footB: [n[5], n[6]],
  armR: [n[7], n[8]],
  armL: [n[9], n[10]],
  rac: [n[11], n[12]],
});

/** Smooth interpolation that never overshoots a keyframe (monotone cubic). */
export function poseAt(keys: Key[], t: number): Pose {
  if (t <= keys[0].t) return keys[0].pose;
  const last = keys.length - 1;
  if (t >= keys[last].t) return keys[last].pose;
  let i = 0;
  while (t > keys[i + 1].t) i++;

  const v = keys.map((k) => flatten(k.pose));
  const h = keys[i + 1].t - keys[i].t;
  const s = (t - keys[i].t) / h;
  const slope = (a: number, d: number) => (v[a + 1][d] - v[a][d]) / (keys[a + 1].t - keys[a].t);
  const tangent = (a: number, d: number) => {
    if (a === 0 || a === last) return 0;
    const m0 = slope(a - 1, d);
    const m1 = slope(a, d);
    return m0 * m1 <= 0 ? 0 : (2 * m0 * m1) / (m0 + m1);
  };

  return inflate(
    v[i].map((_, d) => {
      const s2 = s * s;
      const s3 = s2 * s;
      return (
        (2 * s3 - 3 * s2 + 1) * v[i][d] +
        (s3 - 2 * s2 + s) * h * tangent(i, d) +
        (-2 * s3 + 3 * s2) * v[i + 1][d] +
        (s3 - s2) * h * tangent(i + 1, d)
      );
    }),
  );
}

/** Finds the knee, always bending the way knees do. */
function leg(hip: V, foot: V): { knee: V; ankle: V; toe: V } {
  const target: V = [foot[0], Math.min(foot[1], 0) - ANKLE];
  const dx = target[0] - hip[0];
  const dy = target[1] - hip[1];
  const full = Math.hypot(dx, dy) || 1;
  const d = Math.min(full, THIGH + SHIN - 0.5);
  const u: V = [dx / full, dy / full];
  const ankle: V = [hip[0] + u[0] * d, hip[1] + u[1] * d];
  const along = (THIGH ** 2 - SHIN ** 2 + d ** 2) / (2 * d);
  const out = Math.sqrt(Math.max(0, THIGH ** 2 - along ** 2));
  const knee: V = [hip[0] + u[0] * along + u[1] * out, hip[1] + u[1] * along - u[0] * out];

  // Flat on the ground, square to the shin in the air.
  const sx = (ankle[0] - knee[0]) / SHIN;
  const sy = (ankle[1] - knee[1]) / SHIN;
  const air = Math.min(1, Math.max(0, -foot[1] / 24));
  const fx = 1 - air + air * sy;
  const fy = (1 - air) * 0.25 - air * sx;
  const f = Math.hypot(fx, fy) || 1;
  return { knee, ankle, toe: [ankle[0] + (fx / f) * 15, ankle[1] + (fy / f) * 15] };
}

export function solve(pose: Pose): Joints {
  const { hip } = pose;
  const neck = from(hip, pose.lean - 90, TORSO);
  const head = from(neck, pose.lean * 0.6 - 88, 22);
  const front = leg(hip, pose.footF);
  const back = leg(hip, pose.footB);
  const elbowR = from(neck, pose.armR[0], UPPER);
  const handR = from(elbowR, pose.armR[1], FORE);
  const elbowL = from(neck, pose.armL[0], UPPER);
  const handL = from(elbowL, pose.armL[1], FORE);
  const [racAngle, racScale] = pose.rac;
  return {
    hip,
    neck,
    head,
    kneeF: front.knee,
    footF: front.ankle,
    toeF: front.toe,
    kneeB: back.knee,
    footB: back.ankle,
    toeB: back.toe,
    elbowR,
    handR,
    elbowL,
    handL,
    racThroat: from(handR, racAngle, RACQUET * 0.5 * racScale),
    racCenter: from(handR, racAngle, RACQUET * 0.78 * racScale),
    racAngle,
    racScale,
  };
}

/** Rounded for SVG, so the server and browser print the same digits. */
export const r1 = (n: number) => Math.round(n * 10) / 10;
