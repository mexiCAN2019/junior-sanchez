"use client";

import { useState, type CSSProperties } from "react";
import styles from "./SeeIt.module.css";

const COLS = 12;
const ODD = 41;

/** Sixty made-up readings: a gentle wave, a little noise, and one that doesn't belong. */
const values = Array.from({ length: 60 }, (_, i) => {
  if (i === ODD) return 23;
  const noise = ((i * 37) % 11) - 5;
  return Math.round(52 + 27 * Math.sin((i / 60) * Math.PI * 3 - 0.6) + noise * 0.7);
});

const chartX = (i: number) => 66 + i * 14.6;
const chartY = (v: number) => 330 - v * 3.3;

export function SeeIt() {
  const [drawn, setDrawn] = useState(false);

  return (
    <figure className={styles.fig}>
      <svg
        viewBox="0 0 960 380"
        className={drawn ? styles.drawn : ""}
        role="img"
        aria-label={
          drawn
            ? "The sixty readings as a chart: a smooth wave with one point, at minute 41, far below it"
            : `Sixty readings as plain numbers: ${values.join(", ")}`
        }
      >
        <g className={styles.axis}>
          <path d="M50 330H940M50 165H940M50 0H940" transform="translate(0 0)" />
          <text x={40} y={336} textAnchor="end">0</text>
          <text x={40} y={171} textAnchor="end">50</text>
          <text x={66} y={362}>0 min</text>
          <text x={chartX(59)} y={362} textAnchor="end">59 min</text>
        </g>
        {values.map((v, i) => {
          const gx = 60 + (i % COLS) * 76;
          const gy = 60 + Math.floor(i / COLS) * 66;
          const x = drawn ? chartX(i) : gx;
          const y = drawn ? chartY(v) : gy;
          return (
            <g
              key={i}
              className={`${styles.item} ${i === ODD ? styles.odd : ""}`}
              style={{ transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`, "--i": i } as CSSProperties}
            >
              <title>{`Minute ${i}: ${v}`}</title>
              <circle r={12} fill="transparent" />
              <circle r={i === ODD ? 8 : 5} className={styles.dot} />
              <text textAnchor="middle" y={9} className={styles.num}>
                {v}
              </text>
            </g>
          );
        })}
        <text x={chartX(ODD) + 18} y={chartY(values[ODD]) + 7} className={styles.callout}>
          Minute 41. There you are.
        </text>
      </svg>
      <figcaption>
        <button type="button" className="btn btn-solid" onClick={() => setDrawn(!drawn)}>
          {drawn ? "Back to numbers" : "Draw it"}
        </button>
        <span>
          {drawn
            ? "Same sixty numbers. The problem took no effort to find."
            : "Sixty readings from a machine, one a minute. One of them is wrong. Can you find it?"}{" "}
          <span className={styles.made}>(Made-up data.)</span>
        </span>
      </figcaption>
    </figure>
  );
}
