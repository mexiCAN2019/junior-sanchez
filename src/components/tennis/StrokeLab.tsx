"use client";

import { useState } from "react";
import { poseAt, r1, solve } from "@/lib/figure";
import { Figure, type Segment } from "../figure/Figure";
import { useClock } from "../figure/useClock";
import { ballAt, strokes } from "./strokes";
import styles from "./StrokeLab.module.css";

const CHAIN: { id: Segment; label: string }[] = [
  { id: "legs", label: "Legs" },
  { id: "hips", label: "Hips" },
  { id: "trunk", label: "Trunk" },
  { id: "shoulder", label: "Shoulder" },
  { id: "elbow", label: "Elbow" },
  { id: "wrist", label: "Wrist" },
];

const TRAIL = 18;

export function StrokeLab() {
  const [index, setIndex] = useState(0);
  const [slow, setSlow] = useState(false);
  const stroke = strokes[index];
  const { ref, t, setT, playing, setPlaying } = useClock<HTMLDivElement>(stroke.seconds, stroke.contact, slow ? 0.25 : 1);

  const joints = solve(poseAt(stroke.keys, t));
  const phase = stroke.phases.findLast((p) => t >= p.from) ?? stroke.phases[0];
  const ball = ballAt(stroke, t);
  const trail = Array.from({ length: TRAIL }, (_, i) => t - 0.16 + (0.16 / (TRAIL - 1)) * i)
    .filter((u) => u >= 0)
    .map((u) => solve(poseAt(stroke.keys, u)).racCenter);

  function choose(i: number) {
    setIndex(i);
    setT(playing ? 0 : strokes[i].contact);
  }

  return (
    <div className={styles.lab} ref={ref}>
      <div className={styles.tabs} role="group" aria-label="Choose a stroke">
        {strokes.map((s, i) => (
          <button key={s.id} type="button" aria-pressed={i === index} onClick={() => choose(i)}>
            {s.name}
          </button>
        ))}
      </div>

      <div className={styles.stage}>
        <svg viewBox="-170 -330 520 360" role="img" aria-label={`Side view of a ${stroke.name.toLowerCase()}, animated`}>
          <g className={styles.net}>
            <path d="M318 0V-60" />
            <path d="M318-60V-52" className={styles.tape} />
          </g>
          <line x1={-900} x2={1100} y1={3} y2={3} className={styles.ground} />
          <ellipse cx={r1(joints.hip[0])} cy={8} rx={r1(56 + joints.hip[1] * 0.12)} ry={5} className={styles.shadow} />
          {trail.slice(1).map((p, i) => (
            <line
              key={i}
              x1={r1(trail[i][0])}
              y1={r1(trail[i][1])}
              x2={r1(p[0])}
              y2={r1(p[1])}
              className={styles.trail}
              strokeWidth={r1(2 + (i / TRAIL) * 11)}
              opacity={r1((i / TRAIL) * 0.6)}
            />
          ))}
          <Figure joints={joints} active={phase.active} gear="racquet" />
          {ball && <circle cx={r1(ball[0])} cy={r1(ball[1])} r={6.5} className={styles.ball} />}
        </svg>
      </div>

      <div className={styles.controls}>
        <button type="button" className="btn btn-solid" onClick={() => setPlaying(!playing)}>
          {playing ? "Pause" : "Play"}
        </button>
        <button type="button" className="btn" aria-pressed={slow} onClick={() => setSlow(!slow)}>
          {slow ? "Full speed" : "Slow motion"}
        </button>
        <label className={styles.scrub}>
          <span className="sr-only">Scrub through the stroke</span>
          <input
            type="range"
            min={0}
            max={0.999}
            step={0.001}
            value={t}
            onChange={(e) => {
              setPlaying(false);
              setT(Number(e.target.value));
            }}
          />
        </label>
      </div>

      <div className={styles.read}>
        <div className={styles.phase}>
          <h3>{phase.name}</h3>
          <p>{phase.text}</p>
        </div>
        <ol className={styles.chain} aria-label="The kinetic chain, from the ground up">
          {CHAIN.map((c) => (
            <li key={c.id} className={phase.active.includes(c.id) ? styles.lit : ""}>
              {c.label}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
