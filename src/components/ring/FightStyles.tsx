"use client";

import { useState } from "react";
import { poseAt, r1, solve } from "@/lib/figure";
import { Figure } from "../figure/Figure";
import { useClock } from "../figure/useClock";
import { fightStyles } from "./styles-data";
import styles from "./FightStyles.module.css";

const RANGES = ["Long", "Middle", "Close"];

/** How far the heavy bag has swung, in degrees, after everything that has hit it. */
function swing(hits: number[], t: number, seconds: number) {
  return hits.reduce((sum, h) => {
    const dt = ((t - h + 1) % 1) * seconds;
    return sum + 9 * Math.exp(-1.7 * dt) * Math.sin(5 * dt);
  }, 0);
}

export function FightStyles() {
  const [index, setIndex] = useState(0);
  const style = fightStyles[index];
  const { ref, t, setT, playing, setPlaying } = useClock<HTMLDivElement>(style.seconds, style.hits[0]);

  const joints = solve(poseAt(style.keys, t));
  const landing = style.hits.some((h) => Math.abs(t - h) < 0.07);
  const angle = -swing(style.hits, t, style.seconds);

  return (
    <div className={styles.wrap} ref={ref}>
      <div className={styles.list} role="group" aria-label="Styles of Muay Thai">
        {fightStyles.map((s, i) => (
          <button
            key={s.roman}
            type="button"
            aria-pressed={i === index}
            onClick={() => {
              setIndex(i);
              setT(playing ? 0 : s.hits[0]);
            }}
          >
            <span className={styles.roman}>{s.roman}</span>
            <span className={styles.english}>{s.english}</span>
          </button>
        ))}
      </div>

      <div className={styles.stage}>
        <svg viewBox="-150 -290 370 320" role="img" aria-label={`${style.roman}: a figure working a heavy bag`}>
          <text x={35} y={-190} textAnchor="middle" className={styles.thai} lang="th">
            {style.thai}
          </text>
          <line x1={-900} x2={1000} y1={3} y2={3} className={styles.floor} />
          <g transform={`rotate(${r1(angle)} ${style.bag} -330)`}>
            <path d={`M${style.bag - 14} -226L${style.bag} -330L${style.bag + 14} -226`} className={styles.chain} />
            <rect x={style.bag - 23} y={-230} width={46} height={186} rx={13} className={styles.bag} />
            <path d={`M${style.bag - 23} -200h46M${style.bag - 23} -74h46`} className={styles.seam} />
          </g>
          <Figure joints={joints} active={landing ? style.active : []} gear="gloves" />
        </svg>
        <button type="button" className={`btn ${styles.play}`} onClick={() => setPlaying(!playing)}>
          {playing ? "Pause" : "Play"}
        </button>
      </div>

      <div className={styles.read} aria-live="polite">
        <p className={styles.text}>{style.text}</p>
        <dl>
          <div>
            <dt>Wants to be</dt>
            <dd className={styles.range}>
              {RANGES.map((r, i) => (
                <span key={r} className={style.range.includes(i) ? styles.lit : ""}>
                  {r}
                  <span className="sr-only">{style.range.includes(i) ? " (yes)" : " (no)"}</span>
                </span>
              ))}
            </dd>
          </div>
          <div>
            <dt>Go watch</dt>
            <dd>{style.fighters}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
