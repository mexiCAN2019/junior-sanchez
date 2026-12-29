/**
 * Everything personal about the site lives here. Edit freely.
 */

export interface Project {
  name: string;
  description: string;
  tags: string[];
  href?: string;
}

export const site = {
  name: "Junior Sanchez",
  firstName: "Junior",
  monogram: "J·S",
  handle: "junior",
  description:
    "A personal almanac about programming, tennis, Muay Thai, and the Catholic faith.",

  intro:
    "This is my corner of the internet: a notebook for the four things I keep coming back to. I write software, I play tennis, I love Muay Thai, and I'm Catholic. On paper they don't have much in common. In practice, they keep teaching me the same lesson.",

  /** The hero finishes the sentence "I …" with each of these in turn. */
  typer: [
    "write code that (mostly) works.",
    "chase down drop shots.",
    "throw elbows — on the pads.",
    "pray the Rosary.",
    "keep showing up.",
  ],

  links: {
    github: "https://github.com/",
    email: "hello@example.com",
  },

  /** Shown on the Programming page. Add your own: { name, description, tags, href } */
  projects: [
    {
      name: "This website",
      description:
        "Built with Next.js, React and TypeScript. The stroke animations, ball physics, path search and liturgical calendar are all written from scratch.",
      tags: ["Next.js", "TypeScript", "SVG"],
    },
  ] as Project[],
};
