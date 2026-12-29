import Link from "next/link";
import { chapters } from "@/content/chapters";
import { site } from "@/content/site";
import { RoseWindow } from "../RoseWindow";
import { Typer } from "../Typer";

export function Hero() {
  return (
    <section className="hero">
      <RoseWindow className="hero-seal" />
      <div className="wrap hero-grid">
        <p className="hero-eyebrow label">A personal almanac · Vol. I</p>

        <h1 className="hero-title">
          <span className="sr-only">{site.name}: </span>
          {chapters.map((c, i) => (
            <span key={c.href} className="hero-line">
              <Link href={c.href} className={`hero-word tone-${c.tone} ${i % 2 ? "is-outline" : ""}`}>
                {c.title}
                {i < 2 ? "," : i === 3 ? "." : ""}
                <sup aria-hidden="true">{c.num}</sup>
              </Link>
              {i === 2 && <span className="hero-amp"> &amp;</span>}
            </span>
          ))}
        </h1>

        <div className="hero-aside">
          <p className="hero-hello">Hi — I&rsquo;m {site.firstName}.</p>
          <p>{site.intro}</p>
          <p className="hero-typer">
            I <Typer phrases={site.typer} />
          </p>
        </div>
      </div>
    </section>
  );
}
