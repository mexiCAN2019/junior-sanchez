"use client";

import Link from "next/link";
import { format, PHASE_LABEL, ROUNDS, useRoundTimer } from "./RoundTimerProvider";
import styles from "./MiniTimer.module.css";

/** The round timer, small and in the corner, whenever it's in use and the full one is out of view. */
export function MiniTimer() {
  const { clock, running, paused, progress, label, primary, reset, fullVisible } = useRoundTimer();
  if (clock.phase === "ready" || fullVisible) return null;

  const done = clock.phase === "done";
  const status = done ? "That’s a wrap" : paused ? "Paused" : PHASE_LABEL[clock.phase];

  return (
    <aside className={`${styles.mini} ${clock.phase === "rest" ? styles.rest : ""}`} aria-label="Round timer">
      <Link href="/muay-thai#rounds" className={styles.face} aria-label="Go to the full round timer">
        <span className={styles.status}>
          {status} · {clock.round}/{ROUNDS}
        </span>
        <span className={styles.clock}>{format(clock.remaining)}</span>
      </Link>
      <button type="button" className={styles.button} onClick={primary} aria-label={`${label} timer`}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
          {running ? <path d="M6 4h4v16H6zM14 4h4v16h-4z" /> : <path d="M7 4l13 8-13 8z" />}
        </svg>
      </button>
      <button type="button" className={styles.button} onClick={reset} aria-label="Stop and close timer">
        <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
          <path d="M5 5l14 14M19 5L5 19" />
        </svg>
      </button>
      <span className={styles.track} aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </span>
    </aside>
  );
}
