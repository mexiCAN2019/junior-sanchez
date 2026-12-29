import type { CSSProperties } from "react";
import { matches, type Match } from "@/content/tennis";
import styles from "./Matches.module.css";

const longest = Math.max(...matches.map((m) => m.minutes));
const clock = (min: number) => `${Math.floor(min / 60)}h ${String(min % 60).padStart(2, "0")}m`;

function Score({ m }: { m: Match }) {
  const row = (who: "winner" | "loser") => {
    const [mine, theirs] = who === "winner" ? ([0, 1] as const) : ([1, 0] as const);
    return (
      <tr className={who === "winner" ? styles.winner : ""}>
        <th scope="row">
          {m[who]}
          {who === "winner" && <span className="sr-only"> (winner)</span>}
        </th>
        {m.sets.map((s, i) => {
          const won = s[mine] > s[theirs];
          return (
            <td key={i} className={won ? styles.won : ""}>
              {s[mine]}
              {!won && s[2] !== undefined && <sup>{s[2]}</sup>}
            </td>
          );
        })}
      </tr>
    );
  };
  return (
    <table className={styles.score}>
      <caption className="sr-only">
        {m.event} {m.year}: {m.winner} beat {m.loser}
      </caption>
      <tbody>
        {row("winner")}
        {row("loser")}
      </tbody>
    </table>
  );
}

export function Matches() {
  return (
    <ol className={styles.list}>
      {matches.map((m) => (
        <li key={`${m.event}-${m.year}`} className={m.favorite ? styles.favorite : ""} data-reveal>
          <div className={styles.head}>
            <h3>
              {m.event} {m.year}
            </h3>
            <p className={styles.round}>{m.round}</p>
          </div>
          <div className={styles.body}>
            <Score m={m} />
            <div className={styles.time}>
              <div className={styles.bar} style={{ "--w": m.minutes / longest } as CSSProperties} />
              <span>{clock(m.minutes)}</span>
            </div>
          </div>
          <p className={styles.text}>{m.text}</p>
        </li>
      ))}
    </ol>
  );
}
