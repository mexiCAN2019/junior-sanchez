import { poseAt, solve, type Key, type Pose, type V } from "@/lib/figure";
import type { Segment } from "../figure/Figure";

export interface Phase {
  from: number;
  name: string;
  text: string;
  active: Segment[];
}

export interface Stroke {
  id: string;
  name: string;
  seconds: number;
  contact: number;
  keys: Key[];
  phases: Phase[];
}

const ready: Pose = {
  hip: [0, -88],
  lean: 12,
  footF: [24, 0],
  footB: [-26, 0],
  armR: [75, 10],
  armL: [60, 0],
  rac: [-35, 1],
};

export const strokes: Stroke[] = [
  {
    id: "serve",
    name: "Serve",
    seconds: 3.4,
    contact: 0.66,
    keys: [
      { t: 0, pose: { hip: [0, -97], lean: 4, footF: [20, 0], footB: [-26, 0], armR: [70, 10], armL: [62, 8], rac: [-20, 1] } },
      { t: 0.18, pose: { hip: [-8, -95], lean: 6, footF: [20, 0], footB: [-26, 0], armR: [112, 100], armL: [70, 40], rac: [105, 1] } },
      { t: 0.38, pose: { hip: [6, -86], lean: -10, footF: [20, 0], footB: [-20, 0], armR: [185, 268], armL: [-72, -78], rac: [292, 1] } },
      { t: 0.5, pose: { hip: [12, -77], lean: -17, footF: [20, 0], footB: [-10, 0], armR: [196, 278], armL: [-76, -82], rac: [302, 1] } },
      { t: 0.59, pose: { hip: [18, -99], lean: -8, footF: [22, 0], footB: [-6, -2], armR: [242, 200], armL: [-20, 40], rac: [105, 0.9] } },
      { t: 0.66, pose: { hip: [30, -116], lean: 10, footF: [28, -16], footB: [4, -14], armR: [284, 282], armL: [50, 140], rac: [284, 1] } },
      { t: 0.72, pose: { hip: [38, -112], lean: 20, footF: [36, -10], footB: [0, -24], armR: [325, 345], armL: [70, 150], rac: [372, 0.9] } },
      { t: 0.83, pose: { hip: [54, -88], lean: 30, footF: [66, 0], footB: [-6, -40], armR: [408, 445], armL: [95, 160], rac: [505, 1] } },
      { t: 1, pose: { hip: [60, -92], lean: 12, footF: [84, 0], footB: [34, 0], armR: [432, 375], armL: [62, 8], rac: [340, 1] } },
    ],
    phases: [
      { from: 0, name: "Start", text: "Still, sideways, weight balanced. Everything after this is built on it.", active: [] },
      { from: 0.24, name: "Toss and trophy", text: "The tossing arm goes up and stays up. The knees bend. The body is a loaded spring.", active: ["legs"] },
      { from: 0.5, name: "Drive and drop", text: "The legs push up while the racquet falls behind the back. That stretch is where the free speed comes from.", active: ["legs", "hips", "trunk"] },
      { from: 0.6, name: "Contact", text: "Full reach, off the ground. The forearm rotates through the ball last and fastest.", active: ["shoulder", "elbow", "wrist"] },
      { from: 0.74, name: "Land and recover", text: "Down on the front foot, inside the court, already looking for the return.", active: ["trunk"] },
    ],
  },
  {
    id: "forehand",
    name: "Forehand",
    seconds: 2.8,
    contact: 0.6,
    keys: [
      { t: 0, pose: ready },
      { t: 0.18, pose: { hip: [-4, -90], lean: 6, footF: [24, 0], footB: [-30, 0], armR: [112, -50], armL: [30, -10], rac: [-85, 1] } },
      { t: 0.34, pose: { hip: [-10, -85], lean: 2, footF: [28, 0], footB: [-34, 0], armR: [148, -160], armL: [8, 0], rac: [-135, 1] } },
      { t: 0.48, pose: { hip: [0, -80], lean: 2, footF: [40, 0], footB: [-32, 0], armR: [138, -212], armL: [12, 10], rac: [-212, 1] } },
      { t: 0.55, pose: { hip: [10, -86], lean: 5, footF: [40, 0], footB: [-28, -2], armR: [102, -268], armL: [40, -20], rac: [-232, 0.9] } },
      { t: 0.6, pose: { hip: [17, -91], lean: 7, footF: [40, 0], footB: [-20, -5], armR: [58, -345], armL: [70, -40], rac: [-362, 0.55] } },
      { t: 0.68, pose: { hip: [22, -95], lean: 5, footF: [40, 0], footB: [-10, -7], armR: [8, -425], armL: [80, -50], rac: [-440, 0.8] } },
      { t: 0.8, pose: { hip: [24, -95], lean: 4, footF: [40, 0], footB: [0, -3], armR: [-22, -492], armL: [78, -40], rac: [-560, 1] } },
      { t: 1, pose: { ...ready, armR: [75, -350], rac: [-395, 1] } },
    ],
    phases: [
      { from: 0, name: "Ready", text: "Split step. Knees soft, racquet up, weight on the balls of the feet.", active: ["legs"] },
      { from: 0.12, name: "Unit turn", text: "Shoulders and hips turn together. The arm isn't doing anything yet.", active: ["hips", "trunk"] },
      { from: 0.4, name: "Load and lag", text: "The racquet drops below the ball while the hips start to open. The hand trails behind the body.", active: ["legs", "hips"] },
      { from: 0.55, name: "Contact", text: "Out in front, brushing low to high. The ball is on the strings for about five thousandths of a second.", active: ["shoulder", "elbow", "wrist"] },
      { from: 0.67, name: "Finish", text: "Over the shoulder. If the finish is relaxed, the swing usually was too.", active: ["shoulder", "trunk"] },
    ],
  },
  {
    id: "backhand",
    name: "One-handed backhand",
    seconds: 3,
    contact: 0.61,
    keys: [
      { t: 0, pose: ready },
      { t: 0.18, pose: { hip: [-4, -90], lean: 6, footF: [26, 0], footB: [-28, 0], armR: [100, 90], armL: [100, 60], rac: [-80, 1] } },
      { t: 0.36, pose: { hip: [-8, -86], lean: 4, footF: [40, 0], footB: [-30, 0], armR: [118, 168], armL: [128, 172], rac: [-118, 1] } },
      { t: 0.49, pose: { hip: [6, -80], lean: 8, footF: [52, 0], footB: [-28, 0], armR: [122, 146], armL: [128, 160], rac: [-206, 1] } },
      { t: 0.56, pose: { hip: [18, -86], lean: 10, footF: [52, 0], footB: [-24, -3], armR: [84, 78], armL: [130, 150], rac: [-262, 0.9] } },
      { t: 0.61, pose: { hip: [24, -91], lean: 9, footF: [52, 0], footB: [-20, -5], armR: [40, 14], armL: [145, 162], rac: [-352, 0.65] } },
      { t: 0.7, pose: { hip: [28, -96], lean: 4, footF: [52, 0], footB: [-16, -6], armR: [-14, -28], armL: [166, 176], rac: [-404, 1] } },
      { t: 0.82, pose: { hip: [30, -97], lean: 2, footF: [52, 0], footB: [-14, -6], armR: [-42, -52], armL: [172, 182], rac: [-428, 1] } },
      { t: 1, pose: { ...ready, rac: [-395, 1] } },
    ],
    phases: [
      { from: 0, name: "Ready", text: "The off hand sits on the throat of the racquet. It does half the work of the turn.", active: [] },
      { from: 0.12, name: "Turn", text: "The off hand pulls the racquet back until the front shoulder points at the ball.", active: ["trunk"] },
      { from: 0.4, name: "Step and drop", text: "Step in, let the racquet head fall, and get low. This shot is lost with straight knees.", active: ["legs", "hips"] },
      { from: 0.56, name: "Contact", text: "Arm long, wrist firm, well in front. Meet it late and there's no saving it.", active: ["shoulder", "elbow", "wrist"] },
      { from: 0.68, name: "Open the wings", text: "One arm goes up, the other goes back. That's what keeps the chest from spinning open. It also just looks great.", active: ["shoulder"] },
    ],
  },
];

/** Where the ball is at time t, in the same space as the figure. */
export function ballAt(stroke: Stroke, t: number): V | null {
  const { contact, keys } = stroke;
  const hit = solve(poseAt(keys, contact)).racCenter;

  if (t >= contact) {
    const s = (t - contact) / 0.16;
    if (s > 1.4) return null;
    return stroke.id === "serve"
      ? [hit[0] + 330 * s, hit[1] + 78 * s]
      : [hit[0] + 320 * s, hit[1] - 74 * s + 26 * s * s];
  }
  if (stroke.id === "serve") {
    const release = 0.33;
    const hand = (u: number) => solve(poseAt(keys, u)).handL;
    if (t <= release) {
      const h = hand(t);
      return [h[0] + 4, h[1] - 9];
    }
    const start = hand(release);
    const s = (t - release) / (contact - release);
    return [start[0] + 4 + (hit[0] - start[0] - 4) * s, start[1] - 9 + (hit[1] - start[1] + 9) * s - 150 * s * (1 - s)];
  }
  // Groundstrokes: in over the net, one bounce, then up to the strings.
  const bounce = contact - 0.2;
  const spot: V = [hit[0] + 150, -5];
  if (t < bounce) {
    const s = (bounce - t) / 0.2;
    return s > 1.3 ? null : [spot[0] + 190 * s, spot[1] - 120 * s + 14 * s * s];
  }
  const s = (t - bounce) / (contact - bounce);
  return [spot[0] + (hit[0] - spot[0]) * s, spot[1] + (hit[1] - spot[1]) * s - 60 * s * (1 - s)];
}
