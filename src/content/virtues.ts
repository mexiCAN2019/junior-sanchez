export interface Virtue {
  id: "faith" | "hope" | "charity" | "prudence" | "justice" | "fortitude" | "temperance";
  name: string;
  text: string;
}

/** Given by God, and aimed at him (1 Corinthians 13:13). */
export const theologicalVirtues: Virtue[] = [
  {
    id: "faith",
    name: "Faith",
    text: "Believing God, and everything he has shown us, because he is truth itself. Mary said yes before she could see how it would work.",
  },
  {
    id: "hope",
    name: "Hope",
    text: "Trusting his promises and leaning on his grace instead of my own strength. An anchor holds because it's fixed to something you can't see.",
  },
  {
    id: "charity",
    name: "Charity",
    text: "Loving God above everything, and my neighbor as myself for his sake. The greatest of the three, and the one that lasts.",
  },
];

/** The four the other human virtues hinge on (Wisdom 8:7). "Cardinal" is from cardo, Latin for hinge. */
export const cardinalVirtues: Virtue[] = [
  {
    id: "prudence",
    name: "Prudence",
    text: "Seeing the real good in front of you and choosing the right way to reach it. It steers the other three.",
  },
  {
    id: "justice",
    name: "Justice",
    text: "Giving God and neighbor what they are due, steadily. Matthew calls Joseph a just man.",
  },
  {
    id: "fortitude",
    name: "Fortitude",
    text: "Staying firm in the good when it gets hard or frightening. Egypt, in the night, with a small child.",
  },
  {
    id: "temperance",
    name: "Temperance",
    text: "Enjoying good things without being owned by them. Knowing what enough looks like.",
  },
];
