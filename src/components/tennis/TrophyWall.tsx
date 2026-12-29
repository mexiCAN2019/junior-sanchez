import type { CSSProperties } from "react";
import { bigThree, headToHead, slams } from "@/content/tennis";
import styles from "./TrophyWall.module.css";

const ROWS = 14;

export function TrophyWall() {
  return (
    <div>
      <ul className={styles.legend} aria-label="Colors">
        {slams.map((s) => (
          <li key={s.id} style={{ "--slam": `var(--slam-${s.id})` } as CSSProperties}>
            {s.name}
          </li>
        ))}
      </ul>

      <div className={styles.wall}>
        {bigThree.map((p) => {
          const total = slams.reduce((n, s) => n + p.titles[s.id].length, 0);
          return (
            <section key={p.name} className={styles.player} aria-label={`${p.name}: ${total} majors`} data-reveal>
              <div className={styles.columns} style={{ "--rows": ROWS } as CSSProperties}>
                {slams.map((s) => (
                  <div key={s.id} className={styles.column} style={{ "--slam": `var(--slam-${s.id})` } as CSSProperties}>
                    <span className={styles.count}>{p.titles[s.id].length}</span>
                    <ol aria-label={`${s.name}: ${p.titles[s.id].join(", ")}`}>
                      {p.titles[s.id].map((year, i) => (
                        <li
                          key={year}
                          style={{ "--i": i } as CSSProperties}
                          title={`${s.name} ${year}`}
                        >
                          {`’${String(year).slice(2)}`}
                        </li>
                      ))}
                    </ol>
                    <span className={styles.base}>{s.short}</span>
                  </div>
                ))}
              </div>
              <h3>
                {p.name} <span>{total}</span>
              </h3>
              <p>{p.line}</p>
            </section>
          );
        })}
      </div>
      <div className={styles.scroll} tabIndex={0} role="region" aria-label="Career numbers">
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">Beyond the majors</th>
              {bigThree.map((p) => (
                <th key={p.name} scope="col">
                  {p.name.split(" ")[1]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {(
              [
                ["Tour titles, majors included", "tour"],
                ["Masters 1000 titles", "masters"],
                ["ATP Finals titles", "finals"],
                ["Olympic singles", "olympics"],
                ["Weeks at No. 1", "weeks"],
                ["Year-end No. 1", "yearEnd"],
              ] as const
            ).map(([label, key]) => {
              const values = bigThree.map((p) => p[key]);
              const best = Math.max(...values.map((v) => (typeof v === "number" ? v : -1)));
              return (
                <tr key={key}>
                  <th scope="row">{label}</th>
                  {values.map((v, i) => (
                    <td key={i} className={v === best ? styles.best : ""}>
                      {v}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className={styles.foot}>
        {headToHead} Numbers as of December 2026. Djokovic isn&rsquo;t finished, so check back.
      </p>
    </div>
  );
}
