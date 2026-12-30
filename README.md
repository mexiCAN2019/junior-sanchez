# Code, Court, Ring & Altar

A personal almanac about programming, tennis, Muay Thai and the Catholic faith.
Built with Next.js (App Router), React and TypeScript. No UI libraries, no Tailwind: just CSS.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static production build
npm run lint
```

## Pages

| Route | What's there |
| --- | --- |
| `/` | The cover, with links to each chapter |
| `/programming` | Code: a working shell, thoughts on AI, projects |
| `/tennis` | Court: the tool shed, animated stroke mechanics, a spin lab, the Big Three, great matches |
| `/muay-thai` | Ring: Darkside Muay Thai, the eight limbs, six fighting styles, a round timer that follows you around the site |
| `/faith` | Altar: the Trinity, Mary, St. Joseph, the virtues, the saints, the Bible timeline, the liturgical year |

## Making it yours

All of the lists live in **`src/content/`**:

- `site.ts`: name, intro, the phrases the cover types, links and projects
- `chapters.ts`: the four chapters, their routes and taglines
- `tennis.ts`: Big Three numbers (as of December 2026; Djokovic is still playing) and matches
- `saints.ts`, `virtues.ts`, `bible-timeline.ts`: the saints, Mary's titles, the seven virtues, and the twelve periods

The longer text is in each page, `src/app/<route>/page.tsx`.

## How it's put together

| Where | What |
| --- | --- |
| `src/app/layout.tsx` | Fonts, metadata, masthead and footer, and a tiny script that restores the theme before first paint |
| `src/app/globals.css` | Design tokens (light + dark) and shared layout. The faith page has its own palette, the same in both themes, under `[data-page="altar"]` |
| `src/components/SiteFrame.tsx` | Sets `data-page` from the current route |
| `src/components/RoundTimerProvider.tsx` | Runs the round timer from the layout, so it keeps going between pages; `MiniTimer.tsx` is the version in the corner |
| `src/lib/figure.ts`, `src/components/figure/` | The posable figure behind the tennis strokes and Muay Thai styles: keyframes, leg inverse kinematics, smooth interpolation |
| `src/lib/ball-flight.ts` | Tennis ball flight with drag, spin and bounce |
| `src/lib/liturgical.ts`, `LiturgyProvider.tsx` | A simplified Roman Rite calendar, computed in the visitor's browser, which drives the `--altar` accent |

The Bible timeline follows the periods, colors and books of *The Bible Timeline* by Jeff Cavins
(Ascension). The descriptions are original, and this site isn't affiliated with Ascension.

## Deploying

Every page prerenders as static HTML, so the site deploys anywhere that runs Next.js
(Vercel is the zero-config option).
