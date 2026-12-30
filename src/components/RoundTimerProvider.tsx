"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { clack, ringBell } from "@/lib/audio";

const ROUND_SECONDS = 180;
const REST_SECONDS = 60;
export const ROUNDS = 5;

type Phase = "ready" | "fight" | "rest" | "done";
interface Clock {
  phase: Phase;
  round: number;
  remaining: number;
}

const READY: Clock = { phase: "ready", round: 1, remaining: ROUND_SECONDS };

interface RoundTimerValue {
  clock: Clock;
  running: boolean;
  paused: boolean;
  /** 0 to 1 through the current round or rest. */
  progress: number;
  /** What the start/pause button does next. */
  label: string;
  primary: () => void;
  reset: () => void;
  /** True while the full-size clock is on screen, so the corner one can step aside. */
  fullVisible: boolean;
  setFullVisible: (visible: boolean) => void;
}

const RoundTimerContext = createContext<RoundTimerValue | null>(null);

export function useRoundTimer(): RoundTimerValue {
  const value = useContext(RoundTimerContext);
  if (!value) throw new Error("useRoundTimer must be used inside RoundTimerProvider");
  return value;
}

export const PHASE_LABEL: Record<Phase, string> = {
  ready: "Gloves on",
  fight: "Fight",
  rest: "Rest",
  done: "Touch gloves — that's a wrap",
};

export function format(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

/** Runs the timer from the root layout, so it survives moving between pages. */
export function RoundTimerProvider({ children }: { children: ReactNode }) {
  const [clock, setClock] = useState<Clock>(READY);
  const [running, setRunning] = useState(false);
  const [fullVisible, setFullVisible] = useState(false);
  // Mirrors of state for the interval callback, written alongside every update.
  const clockRef = useRef<Clock>(READY);
  const endAt = useRef(0);
  const warned = useRef(false);

  const commit = useCallback((next: Clock) => {
    clockRef.current = next;
    setClock(next);
  }, []);

  const begin = useCallback(
    (phase: "fight" | "rest", round: number, seconds: number) => {
      endAt.current = Date.now() + seconds * 1000;
      warned.current = false;
      commit({ phase, round, remaining: seconds });
    },
    [commit],
  );

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      const c = clockRef.current;
      const left = Math.max(0, Math.ceil((endAt.current - Date.now()) / 1000));

      if (c.phase === "fight" && left <= 10 && left > 0 && !warned.current) {
        warned.current = true;
        clack();
      }
      if (left > 0) {
        if (left !== c.remaining) commit({ ...c, remaining: left });
        return;
      }

      if (c.phase === "fight") {
        ringBell(3);
        if (c.round >= ROUNDS) {
          commit({ phase: "done", round: c.round, remaining: 0 });
          setRunning(false);
        } else {
          begin("rest", c.round, REST_SECONDS);
        }
      } else if (c.phase === "rest") {
        ringBell(1);
        begin("fight", c.round + 1, ROUND_SECONDS);
      }
    }, 200);
    return () => window.clearInterval(id);
  }, [running, begin, commit]);

  function primary() {
    if (running) {
      setRunning(false);
      return;
    }
    if (clock.phase === "ready" || clock.phase === "done") {
      ringBell(1);
      begin("fight", 1, ROUND_SECONDS);
    } else {
      endAt.current = Date.now() + clock.remaining * 1000;
    }
    setRunning(true);
  }

  function reset() {
    setRunning(false);
    commit(READY);
  }

  const total = clock.phase === "rest" ? REST_SECONDS : ROUND_SECONDS;
  const progress = clock.phase === "ready" ? 0 : 1 - clock.remaining / total;
  const paused = !running && (clock.phase === "fight" || clock.phase === "rest");
  const label = running ? "Pause" : paused ? "Resume" : clock.phase === "done" ? "Again" : "Start";

  return (
    <RoundTimerContext
      value={{ clock, running, paused, progress, label, primary, reset, fullVisible, setFullVisible }}
    >
      {children}
    </RoundTimerContext>
  );
}
