export interface Saint {
  id: "francis" | "jpii" | "frassati" | "patrick" | "josemaria" | "jesuits";
  name: string;
  years: string;
  feast: string;
  known: string;
  text: string;
  words?: string;
}

export const saints: Saint[] = [
  {
    id: "francis",
    name: "St. Francis of Assisi",
    years: "c. 1181 – 1226",
    feast: "October 4",
    known: "Brother to everything",
    text: "A cloth merchant's son who gave it all back, clothes included. He heard Christ ask him to rebuild his Church, started with actual stones, and ended up with a family of friars. He staged the first living Nativity at Greccio in 1223.",
    words: "Praised be you, my Lord, through Brother Sun.",
  },
  {
    id: "jpii",
    name: "St. John Paul II",
    years: "1920 – 2005",
    feast: "October 22",
    known: "Be not afraid",
    text: "Quarry worker, actor, skier, and pope for more than 26 years. He lived through Nazi and Soviet rule, started World Youth Day, and forgave the man who shot him. The M on his coat of arms is for Mary, and so was his motto.",
    words: "Totus tuus. Totally yours.",
  },
  {
    id: "frassati",
    name: "St. Pier Giorgio Frassati",
    years: "1901 – 1925",
    feast: "July 4",
    known: "Man of the Beatitudes",
    text: "A mountaineer from Turin who loved his friends, a good prank and the Eucharist, and quietly gave his bus fare to the poor. He died of polio at 24, and the streets filled with people his family had never met. Canonized September 7, 2025.",
    words: "Verso l'alto. To the heights.",
  },
  {
    id: "patrick",
    name: "St. Patrick",
    years: "5th century",
    feast: "March 17",
    known: "Apostle of Ireland",
    text: "Kidnapped at about sixteen and enslaved in Ireland for six years, he learned to pray while herding sheep. He escaped home, then went back as a bishop to the very people who had taken him.",
    words: "Christ with me, Christ before me, Christ behind me.",
  },
  {
    id: "josemaria",
    name: "St. Josemaría Escrivá",
    years: "1902 – 1975",
    feast: "June 26",
    known: "Saint of the ordinary",
    text: "He founded Opus Dei in 1928 around one stubborn idea: that ordinary work, done well and offered to God, is a path to holiness. A desk counts. So does a line of code.",
  },
  {
    id: "jesuits",
    name: "St. Ignatius of Loyola & St. Francis Xavier",
    years: "1491 – 1556 · 1506 – 1552",
    feast: "July 31 · December 3",
    known: "Roommates who set out for the world",
    text: "A soldier stopped by a cannonball and a proud young athlete shared a room at the University of Paris. Ignatius won his friend over slowly. They helped found the Jesuits; Ignatius wrote the Spiritual Exercises, and Xavier carried the Gospel to India and Japan.",
    words: "Ad maiorem Dei gloriam.",
  },
];

/** Twelve titles of Mary from the Litany of Loreto, one for each star in her crown. */
export const marianTitles: { title: string; text: string }[] = [
  { title: "Mother of God", text: "The oldest and highest of her titles, defended at the Council of Ephesus in 431." },
  { title: "Mirror of justice", text: "She keeps nothing for herself. She reflects." },
  { title: "Seat of wisdom", text: "Wisdom himself once sat on her lap." },
  { title: "Cause of our joy", text: "Her yes is the hinge the whole story turns on." },
  { title: "Mystical rose", text: "Beauty that grows quietly, thorns and all." },
  { title: "Tower of David", text: "Strength. The litany is not only gentle." },
  { title: "Ark of the covenant", text: "The old ark carried the word of God on stone. She carried the Word made flesh." },
  { title: "Gate of heaven", text: "The door he chose to come in by." },
  { title: "Morning star", text: "The light you see just before the sun comes up." },
  { title: "Refuge of sinners", text: "Somewhere to go when you'd rather not go anywhere." },
  { title: "Comfort of the afflicted", text: "She stood at the foot of the cross. She knows." },
  { title: "Queen of peace", text: "Added to the litany in 1917, in the middle of a world war." },
];
