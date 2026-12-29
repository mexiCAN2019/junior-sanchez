"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { COLS, GOAL, ROWS, START, search, type Method, type Search } from "@/lib/pathfind";
import { useReducedMotion } from "../figure/useClock";
import styles from "./Pathfinder.module.css";

const SIZE = 30;
const cell = (x: number, y: number) => y * COLS + x;

function firstWalls(): Set<number> {
  const w = new Set<number>();
  for (let y = 3; y <= 9; y++) w.add(cell(9, y));
  for (let x = 6; x < 9; x++) w.add(cell(x, 9));
  for (let y = 5; y < ROWS; y++) w.add(cell(18, y));
  return w;
}

function scatter(): Set<number> {
  const w = new Set<number>();
  for (let i = 0; i < COLS * ROWS; i++) {
    if (i !== START && i !== GOAL && Math.random() < 0.29) w.add(i);
  }
  return w;
}

const METHODS: { id: Method; name: string; text: string }[] = [
  { id: "bfs", name: "Breadth-first", text: "Spreads out evenly in every direction, like water." },
  { id: "astar", name: "A*", text: "Leans toward the goal, and only spreads out when it gets stuck." },
];

export function Pathfinder() {
  const [walls, setWalls] = useState(firstWalls);
  const [method, setMethod] = useState<Method>("bfs");
  const [run, setRun] = useState<Search | null>(null);
  const [step, setStep] = useState(0);
  const drawing = useRef<"add" | "remove" | null>(null);
  const reduced = useReducedMotion();

  const total = run ? run.visited.length + run.path.length : 0;
  const finished = run !== null && step >= total;

  useEffect(() => {
    if (!run) return;
    let frame = 0;
    const tick = () => {
      setStep((s) => Math.min(total, s + (s < run.visited.length ? 2 : 1)));
      frame = requestAnimationFrame(tick);
    };
    if (!finished) frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [run, total, finished]);

  function go(next: Method, on: Set<number>) {
    const result = search(on, next);
    setMethod(next);
    setRun(result);
    setStep(reduced ? result.visited.length + result.path.length : 0);
  }

  function paint(e: PointerEvent<SVGSVGElement>) {
    const box = e.currentTarget.getBoundingClientRect();
    const x = Math.floor(((e.clientX - box.left) / box.width) * COLS);
    const y = Math.floor(((e.clientY - box.top) / box.height) * ROWS);
    if (x < 0 || y < 0 || x >= COLS || y >= ROWS) return;
    const i = cell(x, y);
    if (i === START || i === GOAL) return;
    drawing.current ??= walls.has(i) ? "remove" : "add";
    const adding = drawing.current === "add";
    setRun(null);
    setWalls((w) => {
      if (w.has(i) === adding) return w;
      const copy = new Set(w);
      if (adding) copy.add(i);
      else copy.delete(i);
      return copy;
    });
  }

  const seen = run ? run.visited.slice(0, step) : [];
  const path = run ? run.path.slice(0, Math.max(0, step - run.visited.length)) : [];
  const center = (i: number) => `${(i % COLS) * SIZE + SIZE / 2},${Math.floor(i / COLS) * SIZE + SIZE / 2}`;
  const info = METHODS.find((m) => m.id === method)!;

  let status = "Draw walls with your mouse or finger, then send one of them through.";
  if (run && !finished) status = info.text;
  if (run && finished) {
    status = run.path.length
      ? `${info.name} looked at ${run.visited.length} squares to find a ${run.path.length - 1}-step path.`
      : `${info.name} looked at ${run.visited.length} squares. There's no way through.`;
  }

  return (
    <div>
      <svg
        viewBox={`0 0 ${COLS * SIZE} ${ROWS * SIZE}`}
        className={styles.grid}
        role="img"
        aria-label="A grid maze with a start on the left and a goal on the right"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          paint(e);
        }}
        onPointerMove={(e) => drawing.current && paint(e)}
        onPointerUp={() => (drawing.current = null)}
        onPointerCancel={() => (drawing.current = null)}
      >
        {seen.map((i, k) => (
          <rect
            key={i}
            x={(i % COLS) * SIZE + 1}
            y={Math.floor(i / COLS) * SIZE + 1}
            width={SIZE - 2}
            height={SIZE - 2}
            className={styles.seen}
            opacity={0.25 + 0.5 * (k / run!.visited.length)}
          />
        ))}
        {[...walls].map((i) => (
          <rect key={i} x={(i % COLS) * SIZE} y={Math.floor(i / COLS) * SIZE} width={SIZE} height={SIZE} className={styles.wall} />
        ))}
        {path.length > 1 && <polyline points={path.map(center).join(" ")} className={styles.path} />}
        {[START, GOAL].map((i) => (
          <circle
            key={i}
            cx={(i % COLS) * SIZE + SIZE / 2}
            cy={Math.floor(i / COLS) * SIZE + SIZE / 2}
            r={11}
            className={i === START ? styles.start : styles.goal}
          />
        ))}
      </svg>
      <p className={styles.status} aria-live="polite">
        {status}
      </p>
      <div className={styles.controls}>
        {METHODS.map((m) => (
          <button key={m.id} type="button" className="btn btn-solid" onClick={() => go(m.id, walls)}>
            {m.name}
          </button>
        ))}
        <button
          type="button"
          className="btn"
          onClick={() => {
            setRun(null);
            setWalls(scatter());
          }}
        >
          New maze
        </button>
        <button
          type="button"
          className="btn"
          onClick={() => {
            setRun(null);
            setWalls(new Set());
          }}
        >
          Clear
        </button>
      </div>
    </div>
  );
}
