import { r1, type Joints, type V } from "@/lib/figure";
import styles from "./Figure.module.css";

export type Segment = "legs" | "hips" | "trunk" | "shoulder" | "elbow" | "wrist";

interface FigureProps {
  joints: Joints;
  /** Segments to light up in the accent color. */
  active?: Segment[];
  gear: "racquet" | "gloves";
}

function Bone({ a, b, w, on, far }: { a: V; b: V; w: number; on?: boolean; far?: boolean }) {
  return (
    <line
      x1={r1(a[0])}
      y1={r1(a[1])}
      x2={r1(b[0])}
      y2={r1(b[1])}
      strokeWidth={w}
      className={`${styles.bone} ${far ? styles.far : ""} ${on ? styles.on : ""}`}
    />
  );
}

export function Figure({ joints: j, active = [], gear }: FigureProps) {
  const on = (s: Segment) => active.includes(s);
  const mid: V = [j.hip[0] * 0.55 + j.neck[0] * 0.45, j.hip[1] * 0.55 + j.neck[1] * 0.45];
  const [cx, cy] = j.racCenter;
  return (
    <g>
      {/* Far side */}
      <Bone a={j.neck} b={j.elbowL} w={12} far />
      <Bone a={j.elbowL} b={j.handL} w={10} far />
      {gear === "gloves" && <circle cx={r1(j.handL[0])} cy={r1(j.handL[1])} r={10} className={styles.gloveFar} />}
      <Bone a={j.hip} b={j.kneeF} w={18} on={on("legs")} far />
      <Bone a={j.kneeF} b={j.footF} w={13} on={on("legs")} far />
      <Bone a={j.footF} b={j.toeF} w={9} far />

      {/* Near side */}
      <Bone a={j.hip} b={j.kneeB} w={19} on={on("legs")} />
      <Bone a={j.kneeB} b={j.footB} w={14} on={on("legs")} />
      <Bone a={j.footB} b={j.toeB} w={10} />
      <Bone a={mid} b={[j.neck[0], j.neck[1] + 6]} w={29} on={on("trunk")} />
      <Bone a={j.hip} b={mid} w={25} on={on("hips")} />
      <Bone a={j.neck} b={j.head} w={10} />
      <circle cx={r1(j.head[0])} cy={r1(j.head[1])} r={14} className={styles.head} />

      {gear === "racquet" && (
        <g className={styles.racquet}>
          <line x1={r1(j.handR[0])} y1={r1(j.handR[1])} x2={r1(j.racThroat[0])} y2={r1(j.racThroat[1])} strokeWidth={5} />
          <ellipse
            cx={r1(cx)}
            cy={r1(cy)}
            rx={r1(8 + 9 * j.racScale)}
            ry={11}
            transform={`rotate(${r1(j.racAngle)} ${r1(cx)} ${r1(cy)})`}
            strokeWidth={3.5}
          />
        </g>
      )}
      <Bone a={j.neck} b={j.elbowR} w={13} on={on("shoulder")} />
      <Bone a={j.elbowR} b={j.handR} w={11} on={on("elbow")} />
      {gear === "gloves" ? (
        <circle cx={r1(j.handR[0])} cy={r1(j.handR[1])} r={11} className={styles.glove} />
      ) : (
        <circle cx={r1(j.handR[0])} cy={r1(j.handR[1])} r={7} className={`${styles.hand} ${on("wrist") ? styles.handOn : ""}`} />
      )}
    </g>
  );
}
