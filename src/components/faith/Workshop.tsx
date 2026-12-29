import styles from "./faith.module.css";

/** The carpenter's shop in Nazareth: hills, tools on the wall, and a plane at work on the bench. */
export function Workshop() {
  return (
    <svg viewBox="0 0 1200 470" className={styles.workshop} role="img" aria-label="A carpenter's bench in Nazareth, with a hand plane shaving a board">
      {/* Hills and the village */}
      <path d="M0 190Q160 90 330 150T640 120T930 140T1200 100V470H0z" fill="#b96f35" />
      <path d="M0 250Q220 170 420 215T800 190T1200 215V470H0z" fill="#a05a28" />
      <g fill="#e6b678">
        <path d="M770 142h70v54h-70zM846 160h52v38h-52zM716 164h48v34h-48zM904 150h38v46h-38z" />
        <path d="M784 126h34v16h-34z" />
      </g>
      <g fill="#6d3816">
        <path d="M798 170a8 8 0 0 1 16 0v26h-16zM728 178h10v10h-10zM862 172h10v10h-10zM918 164h10v12h-10z" />
      </g>
      {/* Olive trees */}
      <g fill="#6d6b2c">
        <path d="M640 176c-26 0-30-22-12-28 0-18 28-20 34-4 20-2 24 26 4 32zM988 178c-22 0-26-18-10-24 2-16 24-16 30-2 16 0 18 22 2 26z" />
      </g>
      <path d="M648 172v32M990 174v30" stroke="#4a2510" strokeWidth="6" strokeLinecap="round" />

      {/* Lumber leaning on the left */}
      <g stroke="#6d3816" strokeWidth="2">
        <path d="M60 372L128 40l22 5-66 327z" fill="#d79a58" />
        <path d="M96 372L186 66l20 6-84 300z" fill="#c4823f" />
        <path d="M136 372L240 96l18 7-96 269z" fill="#e2ad6c" />
      </g>

      {/* Bench */}
      <path d="M220 330H1010V362H220z" fill="#7a4420" />
      <path d="M220 330H1010V340H220z" fill="#935729" />
      <path d="M270 362h42l-14 108h-42zM916 362h42l14 108h-42z" fill="#5f3216" />
      <path d="M294 424H938v18H292z" fill="#5f3216" />

      {/* Board being planed */}
      <path d="M330 302H900V330H330z" fill="#e8b878" />
      <path d="M340 310q130-6 260 0t290-2M340 320q180 6 330 0t220 2" stroke="#c98f4e" strokeWidth="2.500" fill="none" />

      {/* The plane, and the shaving that curls out of it */}
      <g className={styles.plane}>
        <path d="M-70 302H70V280Q70 270 58 270H24L6 238H-14L-6 270H-40Q-46 246-62 250-72 254-66 270-70 272-70 280z" fill="#5a2f14" />
        <path d="M14 270L-8 232H2L28 270z" fill="#dfe3e6" />
        <path className={styles.curl} d="M10 268C22 226 66 224 68 254 69 276 40 276 42 257 44 244 58 247 56 257" fill="none" stroke="#f2cd95" strokeWidth="7" strokeLinecap="round" />
      </g>

      {/* Shavings, mallet, dowels */}
      <g fill="none" stroke="#f0c78c" strokeWidth="6" strokeLinecap="round">
        <path d="M400 462c-8-24 24-28 24-10 0 12-16 10-14 2M470 464c10-22 34-10 24 4M640 462c-10-20 20-30 24-12 2 12-14 12-12 2M740 464c6-18 28-12 22 2" />
      </g>
      <path d="M936 296h52v34h-52z" fill="#5a2f14" />
      <path d="M955 296V206h14v90z" fill="#c4823f" />

      {/* Saw */}
      <path d="M1050 372L1100 120l34 8-26 246z" fill="#dfe3e6" />
      <path d="M1096 122l8-46q26-16 42 6l-10 50z" fill="#5a2f14" />
    </svg>
  );
}
