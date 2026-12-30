import styles from "./faith.module.css";

const FATHER = { x: 130, y: 130 };
const SON = { x: 510, y: 130 };
const SPIRIT = { x: 320, y: 460 };
const GOD = { x: 320, y: 240 };

const rays = Array.from({ length: 12 }, (_, i) => i * 30);

/** The Shield of the Trinity, a medieval diagram of the creed, with an emblem for each Person. */
export function TrinityShield() {
  return (
    <svg
      viewBox="0 0 640 590"
      className={styles.trinity}
      role="img"
      aria-label="The Shield of the Trinity. The Father is God, the Son is God, the Holy Spirit is God. The Father is not the Son, the Son is not the Holy Spirit, and the Holy Spirit is not the Father."
    >
      {/* Outer bands: is not. Inner bands: is. */}
      <path d={`M${FATHER.x} ${FATHER.y}H${SON.x}L${SPIRIT.x} ${SPIRIT.y}z`} className={styles.isNot} />
      <path
        d={`M${GOD.x} ${GOD.y}L${FATHER.x} ${FATHER.y}M${GOD.x} ${GOD.y}L${SON.x} ${SON.y}M${GOD.x} ${GOD.y}L${SPIRIT.x} ${SPIRIT.y}`}
        className={styles.is}
      />

      <g className={styles.bandText}>
        <text x="320" y="139">is not</text>
        <text transform="translate(212 273) rotate(60)" y="9">is not</text>
        <text transform="translate(428 273) rotate(-60)" y="9">is not</text>
      </g>
      <g className={styles.bandText}>
        <text transform="translate(239 193) rotate(30)" y="9">is</text>
        <text transform="translate(401 193) rotate(-30)" y="9">is</text>
        <text x="320" y="334">is</text>
      </g>

      <circle cx={GOD.x} cy={GOD.y} r="58" className={styles.god} />
      <text x={GOD.x} y={GOD.y + 14} className={styles.godText}>God</text>

      {/* The Father: a crown over the world he made */}
      <g transform={`translate(${FATHER.x} ${FATHER.y})`}>
        <circle r="96" fill="#1c5f9c" className={styles.person} />
        <circle cy="14" r="35" fill="#8cc3ea" />
        <path d="M-32 0Q-14-14 0-2T4 20-14 34-34 22zM12-19Q30-12 34 4 24 14 16 4T12-19zM14 26l16-4-10 20-10 4z" fill="#5f9a56" />
        <path d="M-30-30l-6-32 19 14L0-70l17 22 19-14-6 32z" fill="#f4bf3a" />
        <text y="76" className={styles.personText}>Father</text>
      </g>

      {/* The Son: the cross, with light behind it */}
      <g transform={`translate(${SON.x} ${SON.y})`}>
        <circle r="96" fill="#a32a30" className={styles.person} />
        <g stroke="#f4bf3a" strokeWidth="4" strokeLinecap="round">
          {rays.map((a) => (
            <path key={a} d="M0-32V-46" transform={`translate(0 -20) rotate(${a + 15})`} />
          ))}
        </g>
        <path d="M-7-76H7v42h30v14H7V46H-7V-20H-37V-34H-7z" fill="#fff8e8" />
        <text y="76" className={styles.personText}>Son</text>
      </g>

      {/* The Holy Spirit: a dove coming down */}
      <g transform={`translate(${SPIRIT.x} ${SPIRIT.y})`}>
        <circle r="96" fill="#b9791a" className={styles.person} />
        <g fill="#fffdf6">
          <path d="M-5 6C-34 8-66-10-80-46A9 9 0 0 1-63-50 9 9 0 0 1-48-50 9 9 0 0 1-34-46 9 9 0 0 1-21-40 9 9 0 0 1-8-34z" />
          <path d="M-5 6C-34 8-66-10-80-46A9 9 0 0 1-63-50 9 9 0 0 1-48-50 9 9 0 0 1-34-46 9 9 0 0 1-21-40 9 9 0 0 1-8-34z" transform="scale(-1 1)" />
          <path d="M-7-36L-17-70A6 6 0 0 1-6-74 6 6 0 0 1 6-74 6 6 0 0 1 17-70L7-36z" />
          <ellipse cy="-14" rx="13" ry="27" />
          <circle cy="13" r="10" />
        </g>
        <path d="M-4 21h8L0 31z" fill="#7a3d10" />
        <text y="54" className={styles.personText}>Holy</text>
        <text y="80" className={styles.personText}>Spirit</text>
      </g>
    </svg>
  );
}
