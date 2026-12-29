"use client";

import { useMemo, useState } from "react";
import { COURT, fly, type Flight, type Shot } from "@/lib/ball-flight";
import { r1 } from "@/lib/figure";
import { useClock } from "../figure/useClock";
import styles from "./SpinLab.module.css";

const PRESETS: { name: string; shot: Shot }[] = [
  { name: "Heavy topspin", shot: { speed: 118, angle: 11, spin: 3200 } },
  { name: "Flat drive", shot: { speed: 118, angle: 6, spin: 200 } },
  { name: "Slice", shot: { speed: 84, angle: 8, spin: -1600 } },
  { name: "Moonball", shot: { speed: 72, angle: 34, spin: 2400 } },
];

const S = 30;
const X = (m: number) => r1(40 + m * S);
const Y = (m: number) => r1(210 - m * S);
const points = (f: Flight) => f.path.map((p) => `${X(p.x)},${Y(p.y)}`).join(" ");

function verdict(f: Flight): string {
  if (f.result === "net") return "Into the net.";
  if (f.result === "long") {
    return f.bounce === null ? "Long. Very long." : `Long by ${(f.bounce - COURT.baseline).toFixed(1)} m.`;
  }
  const depth = COURT.baseline - f.bounce!;
  return depth < 1.5 ? `In, ${depth.toFixed(1)} m from the baseline. Nobody wants that ball.` : `In, ${depth.toFixed(1)} m inside the baseline.`;
}

export function SpinLab() {
  const [shot, setShot] = useState(PRESETS[0].shot);
  const flight = useMemo(() => fly(shot), [shot]);
  const plain = useMemo(() => fly({ ...shot, spin: 0 }), [shot]);
  const { ref, t } = useClock<HTMLDivElement>(2.6, 0.3);

  const last = flight.path[flight.path.length - 1];
  const now = Math.min(1, t * 1.15) * last.t;
  const ball = flight.path.find((p) => p.t >= now) ?? last;
  const set = (key: keyof Shot) => (e: { target: { value: string } }) =>
    setShot((s) => ({ ...s, [key]: Number(e.target.value) }));

  return (
    <div className={styles.lab} ref={ref}>
      <div className={styles.presets} role="group" aria-label="Shots to try">
        {PRESETS.map((p) => (
          <button
            key={p.name}
            type="button"
            className="btn"
            aria-pressed={Object.entries(p.shot).every(([k, v]) => shot[k as keyof Shot] === v)}
            onClick={() => setShot(p.shot)}
          >
            {p.name}
          </button>
        ))}
      </div>

      <div className={styles.stage}>
        <svg viewBox="0 0 960 250" role="img" aria-label={`Ball flight from baseline to baseline. ${verdict(flight)}`}>
          <rect x={X(0)} y={210} width={r1(COURT.baseline * S)} height={8} className={styles.court} />
          <rect x={X(COURT.baseline)} y={210} width={960} height={8} className={styles.out} />
          <line x1={X(COURT.net)} x2={X(COURT.net)} y1={210} y2={Y(COURT.netHeight)} className={styles.net} />
          <text x={X(COURT.net)} y={240} textAnchor="middle">Net</text>
          <text x={X(COURT.baseline)} y={240} textAnchor="middle">Baseline</text>
          <polyline points={points(plain)} className={styles.plain} />
          <polyline points={points(flight)} className={styles.path} />
          {flight.bounce !== null && <ellipse cx={X(flight.bounce)} cy={211} rx={9} ry={3} className={styles.mark} />}
          <circle cx={X(ball.x)} cy={Y(ball.y)} r={6} className={styles.ball} />
        </svg>
        <p className={styles.legend}>
          <span className={styles.keyPath}>Your shot</span>
          <span className={styles.keyPlain}>Same swing, no spin</span>
        </p>
      </div>

      <p className={styles.verdict} aria-live="polite">
        {verdict(flight)}
      </p>

      <div className={styles.sliders}>
        <label>
          <span>Speed</span>
          <output>{shot.speed} km/h</output>
          <input type="range" min={50} max={180} value={shot.speed} onChange={set("speed")} />
        </label>
        <label>
          <span>Launch angle</span>
          <output>{shot.angle}°</output>
          <input type="range" min={-2} max={45} value={shot.angle} onChange={set("angle")} />
        </label>
        <label>
          <span>Spin</span>
          <output>
            {shot.spin === 0 ? "none" : `${Math.abs(shot.spin).toLocaleString("en-US")} rpm ${shot.spin > 0 ? "topspin" : "backspin"}`}
          </output>
          <input type="range" min={-3000} max={4500} step={100} value={shot.spin} onChange={set("spin")} />
        </label>
      </div>
    </div>
  );
}
