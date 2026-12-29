import Link from "next/link";
import { chapters, type Tone } from "@/content/chapters";

export function NextChapter({ after }: { after: Tone }) {
  const i = chapters.findIndex((c) => c.tone === after);
  const next = chapters[(i + 1) % chapters.length];
  return (
    <nav className={`next-chapter tone-${next.tone}`} aria-label="Next chapter">
      <Link href={next.href} className="wrap">
        <span className="label">Next: {next.topic}</span>
        <span className="next-title">{next.title}</span>
      </Link>
    </nav>
  );
}
