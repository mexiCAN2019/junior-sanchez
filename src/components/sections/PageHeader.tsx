import { chapterFor, type Tone } from "@/content/chapters";

export function PageHeader({ tone }: { tone: Tone }) {
  const c = chapterFor(tone);
  return (
    <header className={`page-head tone-${tone}`}>
      <div className="wrap">
        <span className="chapter-numeral" aria-hidden="true">
          {c.num}
        </span>
        <p className="chapter-kicker label">{c.topic}</p>
        <h1 className="chapter-title">{c.title}</h1>
        <p className="chapter-tagline">{c.tagline}</p>
      </div>
    </header>
  );
}
