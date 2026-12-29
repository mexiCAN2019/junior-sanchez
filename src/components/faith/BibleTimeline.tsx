"use client";

import { useState, type CSSProperties } from "react";
import { periods } from "@/content/bible-timeline";
import { PeriodMark } from "./PeriodMark";
import styles from "./BibleTimeline.module.css";

export function BibleTimeline() {
  const [open, setOpen] = useState(0);
  const step = (by: number) => setOpen((i) => (i + by + periods.length) % periods.length);

  return (
    <div>
      <ol className={styles.bands}>
        {periods.map((p, i) => {
          const isOpen = i === open;
          return (
            <li
              key={p.name}
              className={`${styles.band} ${isOpen ? styles.open : ""} ${p.on === "light" ? styles.onDark : ""}`}
              style={{ "--band": p.color } as CSSProperties}
            >
              <h3 className={styles.heading}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`period-${i}`}
                  onClick={() => setOpen(i)}
                >
                  <span className={styles.num}>{i + 1}</span>
                  <span className={styles.name}>{p.name}</span>
                </button>
              </h3>
              <div id={`period-${i}`} className={styles.panel} hidden={!isOpen}>
                <div className={styles.inner}>
                  <PeriodMark index={i} className={styles.mark} />
                  <p className={styles.dates}>{p.dates}</p>
                  <p className={styles.story}>{p.story}</p>
                  <dl className={styles.facts}>
                    <div>
                      <dt>Read</dt>
                      <dd>{p.books}</dd>
                    </div>
                    <div>
                      <dt>Meet</dt>
                      <dd>{p.people}</dd>
                    </div>
                    <div>
                      <dt>{p.colorName}</dt>
                      <dd>for {p.colorWhy}</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
      <div className={styles.controls}>
        <button type="button" className="btn" onClick={() => step(-1)}>
          Earlier
        </button>
        <button type="button" className="btn" onClick={() => step(1)}>
          Later
        </button>
        <p className={styles.credit}>
          Periods, colors, dates and books follow{" "}
          <a href="https://ascensionpress.com/pages/the-great-adventure">The Bible Timeline by Jeff Cavins</a>,
          from Ascension&rsquo;s The Great Adventure. The summaries here are my own, and this page isn&rsquo;t
          affiliated with them.
        </p>
      </div>
    </div>
  );
}
