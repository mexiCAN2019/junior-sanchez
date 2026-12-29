"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Shed.module.css";

/** The tool shed. The door swings open when you get to it, or when you try it. */
export function Shed() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        timer = setTimeout(() => setOpen(true), 900);
      },
      { threshold: 0.6 },
    );
    io.observe(ref.current!);
    return () => {
      io.disconnect();
      clearTimeout(timer);
    };
  }, []);

  return (
    <button
      ref={ref}
      type="button"
      className={`${styles.shed} ${open ? styles.open : ""}`}
      aria-pressed={open}
      aria-label={open ? "Close the shed door" : "Open the shed door"}
      onClick={() => setOpen(!open)}
    >
      <svg viewBox="0 0 520 480" aria-hidden="true">
        <path d="M0 420H520V480H0z" className={styles.grass} />
        <path d="M70 180H450V430H70z" className={styles.wall} />
        <path d="M108 180V430M146 180V430M374 180V430M412 180V430" className={styles.plank} />
        <path d="M40 190L260 60 480 190 464 212 260 92 56 212z" className={styles.roof} />
        <path d="M70 184L260 72 450 184z" className={styles.wall} />
        <circle cx="260" cy="138" r="17" className={styles.dark} />

        {/* Inside */}
        <path d="M170 210H350V430H170z" className={styles.dark} />
        <path d="M170 292H350" className={styles.shelf} />
        <g className={styles.junk}>
          <path d="M186 266h26v24h-26zM220 274h20v16h-20zM322 262h18v28h-18z" />
          <path d="M190 300v128M182 404h16v24h-16z" />
          <path d="M334 300v104M322 402h24M324 402v18M330 402v18M336 402v18M342 402v18" />
        </g>
        <g className={styles.glow}>
          <circle cx="262" cy="330" r="82" />
        </g>
        <g className={styles.racquet}>
          <ellipse cx="262" cy="318" rx="31" ry="40" />
          <path d="M240 290V346M251 282V354M262 279V357M273 282V354M284 290V346M234 300H290M231 311H293M231 322H293M233 333H291M239 344H285" className={styles.strings} />
          <path d="M250 355L262 378 274 355M262 378V424" />
          <path d="M262 392V424" className={styles.grip} />
        </g>
        <circle cx="300" cy="419" r="9" className={styles.ball} />

        <g className={styles.door}>
          <path d="M170 210H350V430H170z" className={styles.doorFace} />
          <path d="M206 210V430M242 210V430M278 210V430M314 210V430" className={styles.plank} />
          <path d="M176 232H344M176 408H344M182 402L338 238" className={styles.brace} />
          <circle cx="334" cy="322" r="6" className={styles.knob} />
        </g>
      </svg>
    </button>
  );
}
