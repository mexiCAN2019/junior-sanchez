"use client";

import { useState, type KeyboardEvent } from "react";
import { marianTitles } from "@/content/saints";
import styles from "./faith.module.css";

const HEAD = { x: 220, y: 172 };
const round = (n: number) => Math.round(n * 100) / 100;

/** Twelve stars on an arc around her head (Revelation 12:1). */
const stars = marianTitles.map((_, i) => {
  const a = ((-205 + (230 / 11) * i) * Math.PI) / 180;
  return { x: round(HEAD.x + Math.cos(a) * 118), y: round(HEAD.y + Math.sin(a) * 118) };
});

/** Straight rays behind her, alternating long and short. */
const rays = Array.from({ length: 48 }, (_, i) => {
  const a = ((360 / 48) * i * Math.PI) / 180;
  const inner = { rx: 128, ry: 218 };
  const k = i % 2 ? 1.16 : 1.3;
  return {
    x1: round(220 + Math.cos(a) * inner.rx),
    y1: round(330 + Math.sin(a) * inner.ry),
    x2: round(220 + Math.cos(a) * inner.rx * k),
    y2: round(330 + Math.sin(a) * inner.ry * k),
  };
});

const STAR = "M0-11 2.700-3.700 10.500-3.400 4.400 1.400 6.500 8.900 0 4.600-6.500 8.900-4.400 1.400-10.500-3.400-2.700-3.700z";
const mantleStars = [
  [150, 330], [132, 420], [168, 480], [120, 520], [290, 330], [308, 420], [272, 480], [320, 520], [160, 400], [280, 400],
];

export function MaryCrown() {
  const [active, setActive] = useState(0);

  function onKey(e: KeyboardEvent, i: number) {
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    setActive(i);
  }

  return (
    <figure className={styles.mary}>
      <svg viewBox="0 0 440 640" aria-label="Mary in a blue mantle, standing on the moon and crowned with twelve stars. Each star names one of her titles.">
        <g className={styles.rays}>
          {rays.map((r, i) => (
            <line key={i} {...r} />
          ))}
        </g>

        {/* The moon under her feet */}
        <path d="M92 560C130 622 310 622 348 560 318 592 122 592 92 560z" className={styles.moon} />

        {/* Mantle, dress, then veil and face */}
        <path
          d="M220 104C168 104 150 146 148 196 146 236 132 262 118 318 100 392 92 490 86 566 140 592 300 592 354 566 348 490 340 392 322 318 308 262 294 236 292 196 290 146 272 104 220 104z"
          className={styles.mantle}
        />
        <path
          d="M220 214C196 214 186 236 182 268 172 352 164 470 158 574 196 582 244 582 282 574 276 470 268 352 258 268 254 236 244 214 220 214z"
          className={styles.dress}
        />
        <path d="M200 330C196 420 190 500 186 576M240 330C244 420 250 500 254 576M220 344V580" className={styles.fold} />
        <path d="M182 312Q220 330 258 312L256 328Q220 346 184 328z" className={styles.sash} />
        <path
          d="M220 118C182 118 168 150 168 184 168 222 188 250 220 262 252 250 272 222 272 184 272 150 258 118 220 118z"
          className={styles.veil}
        />
        <path d="M220 132C196 132 186 152 186 178 186 208 202 230 220 230 238 230 254 208 254 178 254 152 244 132 220 132z" className={styles.skin} />
        <path d="M200 180q7 5 14 0M226 180q7 5 14 0M212 210q8 5 16 0M220 184v12" className={styles.features} />
        <path d="M186 172C188 146 200 134 220 134 240 134 252 146 254 172 246 154 234 148 220 148 206 148 194 154 186 172z" className={styles.hair} />

        {/* Sleeves and joined hands */}
        <path d="M146 262C150 300 176 326 214 314L214 288C190 290 172 276 164 246z" className={styles.mantleEdge} />
        <path d="M294 262C290 300 264 326 226 314L226 288C250 290 268 276 276 246z" className={styles.mantleEdge} />
        <path d="M220 238C212 254 208 276 208 306 214 314 226 314 232 306 232 276 228 254 220 238z" className={styles.skin} />
        <path d="M220 242V312" className={styles.features} />

        <g className={styles.mantleStars}>
          {mantleStars.map(([x, y], i) => (
            <path key={i} d={STAR} transform={`translate(${x} ${y}) scale(.42)`} />
          ))}
        </g>

        {stars.map((s, i) => (
          <g
            key={i}
            transform={`translate(${s.x} ${s.y})`}
            className={`${styles.star} ${i === active ? styles.starOn : ""}`}
            role="button"
            tabIndex={0}
            aria-pressed={i === active}
            aria-label={marianTitles[i].title}
            onClick={() => setActive(i)}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onKeyDown={(e) => onKey(e, i)}
          >
            <circle r={20} fill="transparent" />
            <path d={STAR} style={{ animationDelay: `${(i * 0.37) % 3}s` }} />
          </g>
        ))}
      </svg>
      <figcaption aria-live="polite">
        <strong>{marianTitles[active].title}</strong>
        <span>{marianTitles[active].text}</span>
      </figcaption>
    </figure>
  );
}
