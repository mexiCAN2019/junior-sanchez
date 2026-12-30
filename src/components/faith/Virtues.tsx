import type { ReactNode } from "react";
import type { Virtue } from "@/content/virtues";
import styles from "./faith.module.css";

/** Each virtue by its traditional emblem. */
const art: Record<Virtue["id"], ReactNode> = {
  // Cross
  faith: (
    <>
      <path d="M52 12h16v28h28v16H68v52H52V56H24V40h28z" fill="#e2b13c" />
      <path d="M60 18v84M30 48h60" stroke="#b98a1e" strokeWidth="2.500" />
    </>
  ),
  // Anchor
  hope: (
    <g fill="none" stroke="#1c5f9c" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="60" cy="22" r="10" strokeWidth="7" />
      <path d="M60 34v70M40 46h40M20 70c2 22 18 34 40 34s38-12 40-34" />
      <path d="M11 80l9-12 12 9M109 80l-9-12-12 9" strokeWidth="7" />
    </g>
  ),
  // Burning heart
  charity: (
    <>
      <path d="M60 4c4 12 20 18 14 38H46c-5-14 8-18 14-38z" fill="#e89a2c" />
      <path d="M60 20c2 8 9 12 6 22H54c-3-9 4-13 6-22z" fill="#f9dc7d" />
      <path d="M60 110C30 88 16 72 16 56c0-22 30-30 44-8 14-22 44-14 44 8 0 16-14 32-44 54z" fill="#b3282d" />
    </>
  ),
  // Mirror and serpent
  prudence: (
    <>
      <path d="M55 70h10v40H55z" fill="#7c4520" />
      <circle cx="60" cy="42" r="32" fill="#7c4520" />
      <circle cx="60" cy="42" r="24" fill="#cfe6f5" />
      <path d="M46 46l18-18M54 54l20-20" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      <path d="M42 106c18 6 36 2 36-7s-36-6-36-15 24-10 38-5" fill="none" stroke="#4f7a3c" strokeWidth="7" strokeLinecap="round" />
      <circle cx="82" cy="80" r="6" fill="#4f7a3c" />
      <circle cx="83" cy="78.500" r="1.500" fill="#fff" />
    </>
  ),
  // Scales
  justice: (
    <>
      <path d="M60 14v88M20 30h80M40 106h40" stroke="#7c4520" strokeWidth="7" strokeLinecap="round" />
      <path d="M22 32L8 70h28zM98 32L84 70h28z" fill="none" stroke="#7c4520" strokeWidth="2.500" strokeLinejoin="round" />
      <path d="M5 70h34c-2 20-32 20-34 0zM81 70h34c-2 20-32 20-34 0z" fill="#d39a2f" />
      <circle cx="60" cy="14" r="7" fill="#d39a2f" />
    </>
  ),
  // Tower
  fortitude: (
    <>
      <path d="M28 14h14v12h11V14h14v12h11V14h14v30H84l6 64H30l6-64h-8z" fill="#8b8379" />
      <path d="M36 44h48M34 66h52M32 88h16M72 88h16M60 44v22M46 66v22M74 66v22" stroke="#655e55" strokeWidth="2.500" fill="none" />
      <path d="M50 108V92a10 10 0 0 1 20 0v16z" fill="#5a3216" />
    </>
  ),
  // Water poured into wine
  temperance: (
    <>
      <path d="M50 34C62 34 74 46 76 76" fill="none" stroke="#4d9bd3" strokeWidth="6" strokeLinecap="round" />
      <path d="M14 14l28-8 10 28c-4 14-22 20-32 8z" fill="#b9682f" />
      <path d="M14 18C2 22 6 40 19 38" fill="none" stroke="#b9682f" strokeWidth="5" />
      <path d="M50 70h52c0 20-10 28-21 30v6h13v6H58v-6h13v-6c-11-2-21-10-21-30z" fill="#d39a2f" />
      <ellipse cx="76" cy="70" rx="26" ry="5" fill="#7d2438" />
    </>
  ),
};

export function Virtues({ virtues }: { virtues: Virtue[] }) {
  return (
    <ul className={styles.virtues} data-count={virtues.length}>
      {virtues.map((v) => (
        <li key={v.id} data-reveal>
          <svg viewBox="0 0 120 120" aria-hidden="true">
            {art[v.id]}
          </svg>
          <div>
            <h3>{v.name}</h3>
            <p>{v.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
