/** Shortest paths on a grid, recording the order squares were looked at. */

export const COLS = 28;
export const ROWS = 14;
export const START = 6 * COLS + 2;
export const GOAL = 7 * COLS + 25;

export type Method = "bfs" | "astar";

export interface Search {
  visited: number[];
  path: number[];
}

const xy = (i: number) => [i % COLS, Math.floor(i / COLS)] as const;

export function neighbors(i: number): number[] {
  const [x, y] = xy(i);
  const out: number[] = [];
  if (x < COLS - 1) out.push(i + 1);
  if (y < ROWS - 1) out.push(i + COLS);
  if (x > 0) out.push(i - 1);
  if (y > 0) out.push(i - COLS);
  return out;
}

function distance(i: number) {
  const [x, y] = xy(i);
  const [gx, gy] = xy(GOAL);
  return Math.abs(x - gx) + Math.abs(y - gy);
}

export function search(walls: ReadonlySet<number>, method: Method): Search {
  const cost = new Map([[START, 0]]);
  const cameFrom = new Map<number, number>();
  const done = new Set<number>();
  const open = [START];
  const visited: number[] = [];

  while (open.length) {
    let pick = 0;
    if (method === "astar") {
      // Lowest cost so far plus distance left; on ties, prefer the one nearer the goal.
      const score = (i: number) => (cost.get(i)! + distance(i)) * 1000 + distance(i);
      for (let k = 1; k < open.length; k++) if (score(open[k]) < score(open[pick])) pick = k;
    }
    const [here] = open.splice(pick, 1);
    if (done.has(here)) continue;
    done.add(here);
    visited.push(here);
    if (here === GOAL) break;
    for (const next of neighbors(here)) {
      if (walls.has(next) || done.has(next)) continue;
      const c = cost.get(here)! + 1;
      if (c < (cost.get(next) ?? Infinity)) {
        cost.set(next, c);
        cameFrom.set(next, here);
        open.push(next);
      }
    }
  }

  const path: number[] = [];
  if (done.has(GOAL)) {
    for (let i: number | undefined = GOAL; i !== undefined; i = cameFrom.get(i)) path.unshift(i);
  }
  return { visited, path };
}
