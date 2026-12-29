import type { Key, Pose } from "@/lib/figure";
import type { Segment } from "../figure/Figure";

export interface FightStyle {
  roman: string;
  thai: string;
  english: string;
  text: string;
  fighters: string;
  /** Which distances it wants: 0 long, 1 middle, 2 close */
  range: number[];
  seconds: number;
  /** When each strike lands, 0..1 */
  hits: number[];
  bag: number;
  active: Segment[];
  keys: Key[];
}

const guard: Pose = {
  hip: [0, -94],
  lean: 6,
  footF: [24, 0],
  footB: [-24, -2],
  armR: [72, -62],
  armL: [46, -66],
  rac: [0, 1],
};
const at = (t: number, change: Partial<Pose> = {}): Key => ({ t, pose: { ...guard, ...change } });

export const fightStyles: FightStyle[] = [
  {
    roman: "Muay Femur",
    thai: "มวยฝีมือ",
    english: "The technician",
    text: "Timing, balance and a very good memory. A femur fighter makes you miss, then makes you pay, and does it with whatever weapon happens to be open.",
    fighters: "Samart Payakaroon, Saenchai",
    range: [0, 1],
    seconds: 2.6,
    hits: [0.5],
    bag: 118,
    active: ["legs"],
    keys: [
      at(0),
      at(0.2, { hip: [-12, -92], lean: -16, armR: [62, -72], armL: [30, -70] }),
      at(0.38, { hip: [-4, -98], lean: -4, footF: [26, -58] }),
      at(0.5, { hip: [6, -100], lean: -20, footF: [92, -100], armR: [84, -50], armL: [40, -50] }),
      at(0.62, { hip: [0, -98], lean: -8, footF: [34, -54] }),
      at(0.78),
      at(1),
    ],
  },
  {
    roman: "Muay Khao",
    thai: "มวยเข่า",
    english: "The knee fighter",
    text: "Get to the clinch, take their posture, and knee until the round ends. It looks like hugging until you've been in it.",
    fighters: "Dieselnoi Chor Thanasukarn, Petchboonchu FA Group",
    range: [2],
    seconds: 1.7,
    hits: [0.46],
    bag: 94,
    active: ["legs", "hips"],
    keys: [
      at(0, { hip: [6, -96], lean: 10, armR: [10, -22], armL: [2, -28] }),
      at(0.24, { hip: [0, -92], lean: 14, footB: [-34, -3], armR: [6, -20], armL: [0, -26] }),
      at(0.46, { hip: [22, -104], lean: -12, footB: [18, -58], armR: [-4, 8], armL: [-10, 2] }),
      at(0.7, { hip: [6, -95], lean: 8, footB: [-26, -2], armR: [10, -20], armL: [2, -26] }),
      at(1, { hip: [6, -96], lean: 10, armR: [10, -22], armL: [2, -28] }),
    ],
  },
  {
    roman: "Muay Mat",
    thai: "มวยหมัด",
    english: "The puncher",
    text: "Heavy hands, planted feet, low kicks to keep you there. A muay mat fighter will take one to give one and likes that math.",
    fighters: "Sagat Petchyindee, Rodtang Jitmuangnon",
    range: [1],
    seconds: 2,
    hits: [0.24, 0.48],
    bag: 126,
    active: ["trunk", "shoulder", "elbow"],
    keys: [
      at(0),
      at(0.24, { hip: [18, -92], lean: 9, footF: [32, 0], armL: [2, 0], armR: [84, -58] }),
      at(0.36, { hip: [6, -90], lean: 6, footF: [32, 0], armL: [40, -60], armR: [104, -40] }),
      at(0.48, { hip: [15, -91], lean: 17, footF: [32, 0], footB: [-18, -8], armR: [0, -2], armL: [58, -70] }),
      at(0.64, { hip: [8, -92], lean: 8, footF: [30, 0] }),
      at(0.82),
      at(1),
    ],
  },
  {
    roman: "Muay Tae",
    thai: "มวยเตะ",
    english: "The kicker",
    text: "Lives at the end of a long left or right kick. The arm that blocks it stops working around round three.",
    fighters: "Samkor Kiatmontep, Singdam",
    range: [0],
    seconds: 2.4,
    hits: [0.45],
    bag: 106,
    active: ["legs", "hips"],
    keys: [
      at(0),
      at(0.2, { hip: [6, -93], lean: 4, footF: [32, 0] }),
      at(0.36, { hip: [10, -100], lean: -10, footF: [30, 0], footB: [36, -62], armR: [116, 80] }),
      at(0.45, { hip: [12, -103], lean: -28, footF: [28, 0], footB: [100, -124], armR: [150, 168], armL: [30, -72] }),
      at(0.57, { hip: [8, -100], lean: -8, footF: [28, 0], footB: [44, -56], armR: [110, 60] }),
      at(0.76),
      at(1),
    ],
  },
  {
    roman: "Muay Sok",
    thai: "มวยศอก",
    english: "The elbow hunter",
    text: "Patient, then sudden. Walks through the punches to get inside, because one clean elbow can stop a fight on cuts.",
    fighters: "Yodkhunpon Sitthiraipum",
    range: [2],
    seconds: 1.9,
    hits: [0.44],
    bag: 97,
    active: ["trunk", "shoulder"],
    keys: [
      at(0),
      at(0.26, { hip: [2, -90], lean: 4, footF: [30, 0], armR: [118, -70] }),
      at(0.44, { hip: [20, -95], lean: 15, footF: [32, 0], footB: [-14, -8], armR: [-8, -168], armL: [54, -70] }),
      at(0.58, { hip: [16, -94], lean: 14, footF: [32, 0], footB: [-16, -6], armR: [36, -140] }),
      at(0.8),
      at(1),
    ],
  },
  {
    roman: "Muay Bouk",
    thai: "มวยบุก",
    english: "The pressure fighter",
    text: "Always coming forward. The plan is simple: take away your space, take away your breath, and never let you reset.",
    fighters: "Ramon Dekkers, Liam Harrison",
    range: [1, 2],
    seconds: 3.4,
    hits: [0.26, 0.38, 0.56],
    bag: 138,
    active: ["legs", "trunk"],
    keys: [
      at(0, { hip: [-56, -94], footF: [-32, 0], footB: [-80, -2] }),
      at(0.14, { hip: [-24, -94], footF: [4, 0], footB: [-52, -2] }),
      at(0.26, { hip: [25, -92], lean: 10, footF: [38, 0], footB: [-20, -2], armL: [2, 0], armR: [84, -58] }),
      at(0.38, { hip: [26, -91], lean: 17, footF: [40, 0], footB: [-14, -8], armR: [0, -2], armL: [50, -68] }),
      at(0.47, { hip: [44, -94], lean: 10, footF: [64, 0], footB: [10, -20], armR: [6, -16], armL: [0, -22] }),
      at(0.56, { hip: [66, -104], lean: -12, footF: [66, 0], footB: [62, -58], armR: [-4, 8], armL: [-10, 2] }),
      at(0.68, { hip: [40, -94], lean: 6, footF: [64, 0], footB: [14, -2] }),
      at(0.84, { hip: [-14, -93], lean: 2, footF: [8, 0], footB: [-42, -2] }),
      at(1, { hip: [-56, -94], footF: [-32, 0], footB: [-80, -2] }),
    ],
  },
];
