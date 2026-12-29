import type { ReactNode } from "react";
import type { Saint } from "@/content/saints";
import styles from "./faith.module.css";

/** A medallion for each saint, drawn from the things they're remembered by. */
const art: Record<Saint["id"], { ground: string; body: ReactNode }> = {
  // Tau cross, birds, and the sun he called brother
  francis: {
    ground: "#c98f4e",
    body: (
      <>
        <circle cx="100" cy="86" r="46" fill="#f6d27a" />
        <path d="M58 62h84v18h-33v78H91V80H58z" fill="#5a3216" />
        <g fill="none" stroke="#fff8e8" strokeWidth="5" strokeLinecap="round" className={styles.birds}>
          <path d="M34 104q9-10 16 0 7-10 16 0" />
          <path d="M134 118q9-10 16 0 7-10 16 0" />
          <path d="M126 44q7-8 12 0 5-8 12 0" />
        </g>
        <path d="M0 168q50-22 100-6t100-6v44H0z" fill="#6f8f4a" />
      </>
    ),
  },
  // The offset cross and M of his coat of arms
  jpii: {
    ground: "#1f4f94",
    body: (
      <>
        <path d="M74 20h14v44h92v14H88v110H74V78H20V64h54z" fill="#f0c75e" />
        <path d="M108 150V98h13l15 27 15-27h13v52h-12v-29l-12 21h-8l-12-21v29z" fill="#f0c75e" />
      </>
    ),
  },
  // The climb, with a cross on the summit
  frassati: {
    ground: "#8fc3e6",
    body: (
      <>
        <path d="M-6 172L52 92l26 34 42-74 86 120z" fill="#6c7f93" />
        <path d="M120 52l23 32-13-5-9 10-9-11-10 6z" fill="#fff" />
        <path d="M52 92l14 18-9-2-6 7-10-7z" fill="#fff" />
        <path d="M117 20h6v10h10v6h-10v18h-6V36h-10v-6h10z" fill="#5a3216" />
        <path d="M30 184q36-20 48-26t30-28 12-52" fill="none" stroke="#fff3c9" strokeWidth="4" strokeDasharray="2 9" strokeLinecap="round" />
        <path d="M0 166q60-18 120-4t80-6v44H0z" fill="#3f6b45" />
      </>
    ),
  },
  // Three leaves, one stem
  patrick: {
    ground: "#e9dfb9",
    body: (
      <>
        <g fill="#2f7a45">
          {[0, 120, 240].map((r) => (
            <path key={r} transform={`rotate(${r} 100 96)`} d="M100 96C72 76 62 50 78 38c10-7 19-1 22 8 3-9 12-15 22-8 16 12 6 38-22 58z" />
          ))}
        </g>
        <g stroke="#e9dfb9" strokeWidth="2.500" strokeLinecap="round">
          {[0, 120, 240].map((r) => (
            <path key={r} transform={`rotate(${r} 100 96)`} d="M100 90V56" />
          ))}
        </g>
        <path d="M100 98c2 28 10 52 26 72" fill="none" stroke="#2f7a45" strokeWidth="8" strokeLinecap="round" />
      </>
    ),
  },
  // The gilded wooden rose he found in the Pyrenees
  josemaria: {
    ground: "#5a2b33",
    body: (
      <>
        <path d="M100 118v66M100 156q-26-4-34-24 26 0 34 24M100 168q24-6 30-24-24 2-30 24" fill="#8a7430" stroke="#8a7430" strokeWidth="6" strokeLinejoin="round" />
        {[0, 72, 144, 216, 288].map((r) => (
          <path key={r} transform={`rotate(${r} 100 80)`} d="M100 80C70 66 70 28 100 24c30 4 30 42 0 56z" fill="#e2b650" stroke="#8d6419" strokeWidth="3" />
        ))}
        {[36, 108, 180, 252, 324].map((r) => (
          <path key={r} transform={`rotate(${r} 100 80)`} d="M100 80c-16-8-16-30 0-34 16 4 16 26 0 34z" fill="#f2d07a" stroke="#8d6419" strokeWidth="3" />
        ))}
        <circle cx="100" cy="80" r="9" fill="#8d6419" />
      </>
    ),
  },
  // The IHS sun, and a ship headed east
  jesuits: {
    ground: "#b3332f",
    body: (
      <>
        <g stroke="#f6cf6a" strokeWidth="5" strokeLinecap="round">
          {Array.from({ length: 16 }, (_, i) => (
            <path key={i} transform={`rotate(${i * 22.5} 100 72)`} d={i % 2 ? "M100 24v-8" : "M100 24V8"} />
          ))}
        </g>
        <circle cx="100" cy="72" r="42" fill="#f6cf6a" />
        <path d="M74 60v28M88 60v28M108 60v28M88 74h20M130 64q-8-7-14-1t4 11 4 12-14-1M98 60v-14M92 51h12" fill="none" stroke="#7d1d1a" strokeWidth="5" strokeLinecap="round" />
        <path d="M0 154q17-10 34 0t34 0 34 0 34 0 34 0 34 0v46H0z" fill="#1f5f8f" />
        <g className={styles.ship}>
          <path d="M66 144h68l-12 20H78z" fill="#5a3216" />
          <path d="M98 142v-28M98 116q22 6 20 24H98zM94 120q-14 6-14 20h14z" fill="#fff8e8" stroke="#5a3216" strokeWidth="2" />
        </g>
      </>
    ),
  },
};

export function SaintArt({ id }: { id: Saint["id"] }) {
  const { ground, body } = art[id];
  return (
    <svg viewBox="0 0 200 200" className={styles.medal} aria-hidden="true">
      <defs>
        <clipPath id={`medal-${id}`}>
          <circle cx="100" cy="100" r="90" />
        </clipPath>
      </defs>
      <circle cx="100" cy="100" r="98" fill="#c79a3e" />
      <circle cx="100" cy="100" r="93" fill="#fff6df" />
      <g clipPath={`url(#medal-${id})`}>
        <rect width="200" height="200" fill={ground} />
        {body}
      </g>
    </svg>
  );
}

/** Joseph with his flowering staff and a carpenter's square. */
export function JosephArt() {
  return (
    <svg viewBox="0 0 440 560" className={styles.joseph} role="img" aria-label="St. Joseph holding a flowering staff and a carpenter's square">
      <path d="M30 560V230a190 190 0 0 1 380 0v330z" fill="#f0d5a4" />
      <circle cx="220" cy="168" r="92" fill="#f7e6bf" stroke="#b9822f" strokeWidth="5" />
      {/* Robe and cloak */}
      <path d="M220 232C166 236 128 270 116 330 104 400 98 480 94 560H346C342 480 336 400 324 330 312 270 274 236 220 232z" fill="#7a4722" />
      <path d="M220 240C196 244 186 262 184 300L172 560H268L256 300C254 262 244 244 220 240z" fill="#d9b06f" />
      <path d="M200 330L194 560M240 330L246 560" stroke="#b48645" strokeWidth="4" fill="none" />
      <path d="M182 392H258V408H181z" fill="#5a3216" />
      {/* Head */}
      <path d="M206 214h28v34q-14 10-28 0z" fill="#b97f55" />
      <ellipse cx="220" cy="174" rx="37" ry="46" fill="#cd9468" />
      <path d="M180 178C176 128 196 114 220 114S264 128 260 178C254 158 246 146 220 146S186 158 180 178z" fill="#3b2314" />
      <path d="M183 180C184 226 200 246 220 246S256 226 257 180C250 200 240 202 220 202S190 200 183 180z" fill="#3b2314" />
      <path d="M200 176q7 5 14 0M226 176q7 5 14 0M220 180v14M211 212q9 5 18 0" stroke="#3b2314" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M211 212q9 5 18 0" stroke="#cd9468" strokeWidth="3" strokeLinecap="round" fill="none" />
      {/* Staff with lilies */}
      <path d="M112 560L126 150" stroke="#5a3216" strokeWidth="11" strokeLinecap="round" />
      <g fill="#fffdf4" stroke="#c9b27a" strokeWidth="2">
        <path d="M126 152c-24-4-32-24-28-42 12 4 20 12 24 22 0-14 4-26 14-34 8 12 8 26 2 36 8-6 18-8 28-4-6 16-20 24-40 22z" />
        <path d="M122 214c-18 2-30-8-32-22 12-2 22 2 30 10zM126 262c16 0 28-10 28-24-12 0-20 4-28 12z" />
      </g>
      <path d="M118 330C104 344 100 366 112 380L168 366 172 338z" fill="#8c5429" />
      <circle cx="119" cy="356" r="17" fill="#cd9468" />
      {/* Carpenter's square */}
      <path d="M296 300h18v118h72v18h-90z" fill="#e3e6e8" stroke="#6f7a82" strokeWidth="3" />
      <path d="M314 320h-7M314 340h-7M314 360h-7M314 380h-7M314 400h-7M334 418v7M354 418v7M372 418v7" stroke="#6f7a82" strokeWidth="2" />
      <path d="M322 330C338 344 342 366 330 380L276 370 270 340z" fill="#8c5429" />
      <circle cx="304" cy="362" r="17" fill="#cd9468" />
    </svg>
  );
}
