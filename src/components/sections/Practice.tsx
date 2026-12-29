import Link from "next/link";
import type { CSSProperties } from "react";
import { chapters } from "@/content/chapters";

export function Practice() {
  return (
    <section className="practice" id="practice">
      <div className="wrap">
        <div className="practice-head" data-reveal>
          <h2>
            Four practices, <em>one lesson.</em>
          </h2>
          <p>
            None of these can be learned by reading about them. You get better by repetition, by being
            corrected, and by showing up on the days you don&rsquo;t feel like it. Each has its own unit
            of work, and its own page.
          </p>
        </div>
        <ol className="units">
          {chapters.map((c, i) => (
            <li
              key={c.href}
              className={`unit tone-${c.tone}`}
              data-reveal
              style={{ "--delay": `${i * 0.08}s` } as CSSProperties}
            >
              <Link href={c.href}>
                <span className="unit-num">{c.topic}</span>
                <h3>{c.unit}</h3>
                <p>{c.unitText}</p>
                <span className="unit-go">Open {c.title}</span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
