/**
 * The twelve periods of salvation history from The Bible Timeline, the reading plan
 * Jeff Cavins created for The Great Adventure (Ascension). Period names, colors, dates
 * and narrative books follow his chart; the descriptions are original.
 */

export interface Period {
  name: string;
  color: string;
  /** Text color that stays readable on `color`. */
  on: "light" | "dark";
  colorName: string;
  colorWhy: string;
  dates: string;
  books: string;
  story: string;
  people: string;
}

export const periods: Period[] = [
  {
    name: "Early World",
    color: "#13b9bd",
    on: "dark",
    colorName: "Turquoise",
    colorWhy: "the earth seen from space",
    dates: "Creation – 2200 BC",
    books: "Genesis 1–11",
    story:
      "God makes a good world and puts a family at the center of it. Adam and Eve reach for the one thing that wasn't theirs, and the rest of the story is God coming after them: through a flood, a rainbow, and a tower that never gets finished.",
    people: "Adam, Eve, Cain, Abel, Noah",
  },
  {
    name: "Patriarchs",
    color: "#8a1a52",
    on: "light",
    colorName: "Burgundy",
    colorWhy: "the blood of the covenant with Abraham",
    dates: "2200 – 1800 BC",
    books: "Genesis 12–50",
    story:
      "One man is told to leave home and count the stars. God promises Abraham land, a royal line and a blessing for the whole world, then keeps that promise through a very complicated family.",
    people: "Abraham, Sarah, Isaac, Jacob, Joseph",
  },
  {
    name: "Egypt & Exodus",
    color: "#d3182a",
    on: "light",
    colorName: "Red",
    colorWhy: "the Red Sea",
    dates: "1800 – 1446 BC",
    books: "Exodus",
    story:
      "The family has become a people, and the people have become slaves. A burning bush, ten plagues, a lamb's blood on the doorposts, and the sea opens. At Sinai, God gives them his law and his name.",
    people: "Moses, Aaron, Miriam, Pharaoh",
  },
  {
    name: "Desert Wanderings",
    color: "#e5bd78",
    on: "dark",
    colorName: "Tan",
    colorWhy: "the desert itself",
    dates: "1446 – 1406 BC",
    books: "Numbers",
    story:
      "It took one night to get Israel out of Egypt and forty years to get Egypt out of Israel. They grumble, they doubt, they are fed every morning anyway.",
    people: "Moses, Joshua, Caleb, Balaam",
  },
  {
    name: "Conquest & Judges",
    color: "#1ea64b",
    on: "dark",
    colorName: "Green",
    colorWhy: "the hills of Canaan",
    dates: "1406 – 1050 BC",
    books: "Joshua, Judges, 1 Samuel 1–8",
    story:
      "The walls of Jericho come down and the land is theirs. Then a cycle sets in: the people forget God, fall to their enemies, cry out, and are sent someone unlikely to save them.",
    people: "Joshua, Deborah, Gideon, Samson, Samuel",
  },
  {
    name: "Royal Kingdom",
    color: "#522d8f",
    on: "light",
    colorName: "Purple",
    colorWhy: "royalty",
    dates: "1050 – 930 BC",
    books: "1 Samuel 9–31, 2 Samuel, 1 Kings 1–11",
    story:
      "Israel wants a king like everyone else. Saul has the height, David has the heart, Solomon has the wisdom and builds the Temple. God promises David a throne that will never end.",
    people: "Saul, David, Jonathan, Solomon",
  },
  {
    name: "Divided Kingdom",
    color: "#231f20",
    on: "light",
    colorName: "Black",
    colorWhy: "Israel's darkest days",
    dates: "930 – 722 BC",
    books: "1 Kings 12–22, 2 Kings 1–16",
    story:
      "The kingdom tears in two, ten tribes north and two south. Prophets are sent to call them home. The north doesn't listen, and Assyria sweeps it away.",
    people: "Elijah, Elisha, Ahab, Jezebel, Hosea",
  },
  {
    name: "Exile",
    color: "#7ab5e3",
    on: "dark",
    colorName: "Baby blue",
    colorWhy: "Judah singing the blues in Babylon",
    dates: "722 – 538 BC",
    books: "2 Kings 17–25",
    story:
      "Now the south falls. Jerusalem burns, the Temple is leveled, and the people are marched to Babylon, where they have to learn whether God can be found without a homeland.",
    people: "Hezekiah, Josiah, Jeremiah, Ezekiel, Daniel",
  },
  {
    name: "Return",
    color: "#fccf0a",
    on: "dark",
    colorName: "Yellow",
    colorWhy: "going home to brighter days",
    dates: "538 – 167 BC",
    books: "Ezra, Nehemiah",
    story:
      "Persia conquers Babylon and lets the exiles go. They come back in waves to rebuild: first the altar and the Temple, then the Law in people's hearts, then the city walls.",
    people: "Zerubbabel, Ezra, Nehemiah, Esther",
  },
  {
    name: "Maccabean Revolt",
    color: "#f36f21",
    on: "dark",
    colorName: "Orange",
    colorWhy: "the lamps lit in the purified Temple",
    dates: "167 BC – AD 1",
    books: "1 Maccabees",
    story:
      "A Greek king outlaws the faith and defiles the Temple. One priest and his sons refuse, win against the odds, and light the lamps again. Then Rome arrives, and everyone is waiting.",
    people: "Mattathias, Judas Maccabeus, Antiochus IV",
  },
  {
    name: "Messianic Fulfillment",
    color: "#c39a35",
    on: "dark",
    colorName: "Gold",
    colorWhy: "the gifts of the Magi",
    dates: "AD 1 – 33",
    books: "Luke",
    story:
      "Every promise so far lands in one place. Mary says yes, Joseph wakes up and obeys, and God is born into a carpenter's house. Jesus teaches, heals, is crucified, and rises.",
    people: "Jesus, Mary, Joseph, Peter, John the Baptist",
  },
  {
    name: "The Church",
    color: "#ffffff",
    on: "dark",
    colorName: "White",
    colorWhy: "the spotless bride of Christ",
    dates: "AD 33 – today",
    books: "Acts",
    story:
      "The Spirit comes down like fire on a frightened room, and twelve men and their friends go out to the ends of the earth. This is the period we are living in. The saints on this page are part of it.",
    people: "Peter, Paul, Stephen, and you",
  },
];
