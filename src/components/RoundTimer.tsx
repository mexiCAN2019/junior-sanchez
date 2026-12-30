"use client";

import { useEffect, useRef } from "react";
import { ringBell } from "@/lib/audio";
import { format, PHASE_LABEL, ROUNDS, useRoundTimer } from "./RoundTimerProvider";
import styles from "./RoundTimer.module.css";

/** The full-size timer. Once it scrolls away, MiniTimer takes over in the corner. */
export function RoundTimer() {
  const { clock, running, paused, progress, label, primary, reset, setFullVisible } = useRoundTimer();
  const clockEl = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = clockEl.current;
    if (!el) return;
    // The top margin discounts the strip hidden behind the sticky masthead.
    const io = new IntersectionObserver(([entry]) => setFullVisible(entry.isIntersecting), {
      rootMargin: "-64px 0px 0px 0px",
      threshold: 0.5,
    });
    io.observe(el);
    return () => {
      io.disconnect();
      setFullVisible(false);
    };
  }, [setFullVisible]);

  return (
    <div className={`${styles.timer} ${styles[clock.phase]}`}>
      <div className={styles.top}>
        <span className="label">Round timer · {ROUNDS} × 3:00 / 1:00 rest</span>
        <ol className={styles.pips} aria-label={`Round ${clock.round} of ${ROUNDS}`}>
          {Array.from({ length: ROUNDS }, (_, i) => (
            <li
              key={i}
              className={
                i + 1 < clock.round || clock.phase === "done"
                  ? styles.pipDone
                  : i + 1 === clock.round && clock.phase !== "ready"
                    ? styles.pipNow
                    : ""
              }
            />
          ))}
        </ol>
      </div>

      <p className={styles.phase}>
        {clock.phase === "fight" || clock.phase === "rest" ? `Round ${clock.round} — ` : ""}
        {PHASE_LABEL[clock.phase]}
        {paused ? " (paused)" : ""}
      </p>
      <p ref={clockEl} className={styles.clock} role="timer" aria-live="off">
        {format(clock.remaining)}
      </p>
      <div className={styles.track} aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>

      <div className={styles.controls}>
        <button type="button" className="btn btn-solid" onClick={primary}>
          {label}
        </button>
        <button type="button" className="btn" onClick={reset} disabled={clock.phase === "ready" && !running}>
          Reset
        </button>
        <button type="button" className="btn" onClick={() => ringBell(1)} aria-label="Ring the bell">
          Bell
        </button>
      </div>
    </div>
  );
}
