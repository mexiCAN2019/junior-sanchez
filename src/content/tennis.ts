/** Career numbers as of December 2026. */

export type Slam = "ao" | "rg" | "w" | "us";

export const slams: { id: Slam; short: string; name: string }[] = [
  { id: "ao", short: "AO", name: "Australian Open" },
  { id: "rg", short: "RG", name: "French Open" },
  { id: "w", short: "W", name: "Wimbledon" },
  { id: "us", short: "US", name: "US Open" },
];

export interface Champion {
  name: string;
  line: string;
  titles: Record<Slam, number[]>;
  tour: number;
  masters: number;
  finals: number;
  olympics: string;
  weeks: number;
  yearEnd: number;
}

export const bigThree: Champion[] = [
  {
    name: "Novak Djokovic",
    line: "The most majors of any man, and still playing.",
    titles: {
      ao: [2008, 2011, 2012, 2013, 2015, 2016, 2019, 2020, 2021, 2023],
      rg: [2016, 2021, 2023],
      w: [2011, 2014, 2015, 2018, 2019, 2021, 2022],
      us: [2011, 2015, 2018, 2023],
    },
    tour: 102,
    masters: 40,
    finals: 7,
    olympics: "Gold, 2024",
    weeks: 428,
    yearEnd: 8,
  },
  {
    name: "Rafael Nadal",
    line: "Fourteen on clay in Paris. That column isn't a mistake.",
    titles: {
      ao: [2009, 2022],
      rg: [2005, 2006, 2007, 2008, 2010, 2011, 2012, 2013, 2014, 2017, 2018, 2019, 2020, 2022],
      w: [2008, 2010],
      us: [2010, 2013, 2017, 2019],
    },
    tour: 92,
    masters: 36,
    finals: 0,
    olympics: "Gold, 2008",
    weeks: 209,
    yearEnd: 5,
  },
  {
    name: "Roger Federer",
    line: "Eight Wimbledons, and he made it look like no work at all.",
    titles: {
      ao: [2004, 2006, 2007, 2010, 2017, 2018],
      rg: [2009],
      w: [2003, 2004, 2005, 2006, 2007, 2009, 2012, 2017],
      us: [2004, 2005, 2006, 2007, 2008],
    },
    tour: 103,
    masters: 28,
    finals: 6,
    olympics: "Silver, 2012",
    weeks: 310,
    yearEnd: 5,
  },
];

export const headToHead = "Djokovic leads Nadal 31–29 and Federer 27–23. Nadal leads Federer 24–16.";

export interface Match {
  event: string;
  year: number;
  round: string;
  winner: string;
  loser: string;
  /** [winner's games, loser's games, tiebreak points for whoever lost that set] */
  sets: [number, number, number?][];
  minutes: number;
  text: string;
  favorite?: boolean;
}

export const matches: Match[] = [
  {
    event: "Wimbledon",
    year: 2008,
    round: "Final",
    winner: "Nadal",
    loser: "Federer",
    sets: [[6, 4], [6, 4], [6, 7, 5], [6, 7, 8], [9, 7]],
    minutes: 288,
    favorite: true,
    text: "Federer had won five in a row there. Nadal took the first two sets, Federer saved two championship points to force a fifth, and rain kept stopping play until it was nearly too dark to see. Nadal won his first Wimbledon in the last of the light. If you only ever watch one match, watch this one.",
  },
  {
    event: "French Open",
    year: 2025,
    round: "Final",
    winner: "Alcaraz",
    loser: "Sinner",
    sets: [[4, 6], [6, 7, 4], [6, 4], [7, 6, 3], [7, 6, 2]],
    minutes: 329,
    favorite: true,
    text: "The longest final in the tournament's history. Sinner was two sets up and held three championship points in a row in the fourth. Alcaraz saved them all, then played a near-perfect tiebreak to finish it. The next era, announcing itself.",
  },
  {
    event: "Australian Open",
    year: 2012,
    round: "Final",
    winner: "Djokovic",
    loser: "Nadal",
    sets: [[5, 7], [6, 4], [6, 2], [6, 7, 5], [7, 5]],
    minutes: 353,
    text: "The longest major final ever played. By the trophy ceremony neither of them could stand, and someone had to bring out chairs.",
  },
  {
    event: "Wimbledon",
    year: 2019,
    round: "Final",
    winner: "Djokovic",
    loser: "Federer",
    sets: [[7, 6, 5], [1, 6], [7, 6, 4], [4, 6], [13, 12, 3]],
    minutes: 297,
    text: "Federer, a month from turning 38, served for it with two championship points. Djokovic saved both and won all three tiebreaks.",
  },
  {
    event: "Australian Open",
    year: 2017,
    round: "Final",
    winner: "Federer",
    loser: "Nadal",
    sets: [[6, 4], [3, 6], [6, 1], [3, 6], [6, 3]],
    minutes: 218,
    text: "Federer came back from six months out, went down a break in the fifth to the man who usually beat him, and started hitting his backhand like someone with nothing to lose.",
  },
  {
    event: "Wimbledon",
    year: 1980,
    round: "Final",
    winner: "Borg",
    loser: "McEnroe",
    sets: [[1, 6], [7, 5], [6, 3], [6, 7, 16], [8, 6]],
    minutes: 233,
    text: "Famous for one tiebreak: 18–16 to McEnroe in the fourth. Borg lost it, sat down, got up, and won his fifth straight Wimbledon anyway.",
  },
  {
    event: "Wimbledon",
    year: 2010,
    round: "First round",
    winner: "Isner",
    loser: "Mahut",
    sets: [[6, 4], [3, 6], [6, 7, 7], [7, 6, 3], [70, 68]],
    minutes: 665,
    text: "Not a typo. Three days, 183 games, over a hundred aces each. The scoreboard gave up before they did.",
  },
];
