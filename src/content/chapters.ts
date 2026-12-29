/** The four chapters, in order. Each one is its own page. */

export type Tone = "code" | "court" | "ring" | "altar";

export interface Chapter {
  tone: Tone;
  num: string;
  title: string;
  topic: string;
  href: string;
  tagline: string;
  /** The unit of repetition, shown on the home page. */
  unit: string;
  unitText: string;
}

export const chapters: Chapter[] = [
  {
    tone: "code",
    num: "I",
    title: "Code",
    topic: "Programming",
    href: "/programming",
    tagline: "Solving problems, and making the answer something you can see.",
    unit: "the commit",
    unitText: "Small, honest changes. Ship it, read the diff, do it again tomorrow.",
  },
  {
    tone: "court",
    num: "II",
    title: "Court",
    topic: "Tennis",
    href: "/tennis",
    tagline: "It started with a racquet in my parents' tool shed.",
    unit: "the rep",
    unitText: "The same forehand a hundred times, until it's boring. Then it's yours.",
  },
  {
    tone: "ring",
    num: "III",
    title: "Ring",
    topic: "Muay Thai",
    href: "/muay-thai",
    tagline: "The art of eight limbs, learned one round at a time.",
    unit: "the round",
    unitText: "Three minutes. Breathe, keep your hands up, and finish the round you're in.",
  },
  {
    tone: "altar",
    num: "IV",
    title: "Altar",
    topic: "Faith",
    href: "/faith",
    tagline: "From heaven to the carpenter's bench.",
    unit: "the bead",
    unitText: "Fifty-three Hail Marys, one at a time. The repetition is the point.",
  },
];

export function chapterFor(tone: Tone): Chapter {
  return chapters.find((c) => c.tone === tone)!;
}
