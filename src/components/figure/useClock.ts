"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";
function subscribe(cb: () => void) {
  const m = matchMedia(QUERY);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
}

/** True when the reader asked for less motion (and until the browser tells us). */
export function useReducedMotion() {
  return useSyncExternalStore(subscribe, () => matchMedia(QUERY).matches, () => true);
}

/**
 * A looping 0..1 clock. It starts on its own unless reduced motion is on, and
 * rests while the element holding `ref` is off screen.
 */
export function useClock<T extends Element>(seconds: number, still: number, speed = 1) {
  const reduced = useReducedMotion();
  const [choice, setChoice] = useState<boolean | null>(null);
  const [t, setT] = useState(still);
  const ref = useRef<T>(null);
  const playing = choice ?? !reduced;

  useEffect(() => {
    const el = ref.current;
    if (!playing || !el) return;
    let frame = 0;
    let last = 0;
    const tick = (now: number) => {
      // A paused tab or a long frame shouldn't make the figure jump.
      const dt = last ? Math.min(now - last, 60) : 0;
      last = now;
      setT((v) => (v + (dt / 1000 / seconds) * speed) % 1);
      frame = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (e.isIntersecting) frame = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [playing, seconds, speed]);

  return { ref, t, setT, playing, setPlaying: setChoice };
}
