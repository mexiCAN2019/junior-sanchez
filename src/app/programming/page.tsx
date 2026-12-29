import type { Metadata } from "next";
import loop from "@/components/code/Loop.module.css";
import { Pathfinder } from "@/components/code/Pathfinder";
import { SeeIt } from "@/components/code/SeeIt";
import { NextChapter } from "@/components/sections/NextChapter";
import { PageHeader } from "@/components/sections/PageHeader";
import { Terminal } from "@/components/Terminal";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Programming",
  description: "Creating solutions to problems, helping people see them, and keeping up with AI to do it better.",
};

export default function ProgrammingPage() {
  return (
    <div className="tone-code">
      <PageHeader tone="code" />

      <section className="section" aria-label="Why I program" style={{ paddingTop: 0 }}>
        <div className="wrap chapter-grid">
          <div className="prose">
            <p>
              The best feeling in programming is watching a problem stop being a problem. Someone is stuck, or slow, or
              doing the same thing by hand every week. You listen, you build something small, and then it just
              isn&rsquo;t an issue anymore.
            </p>
            <p>
              You can make that out of nothing. No lumber, no permission, just a clear idea of what&rsquo;s wrong and
              the patience to fix it.
            </p>
            <p>
              The part I love most is helping people see. Most hard problems are hard because they&rsquo;re invisible,
              buried in a spreadsheet or in somebody&rsquo;s head. Draw them well and half the work is done.
            </p>
          </div>
          <figure style={{ margin: 0 }}>
            <Terminal />
            <figcaption style={{ marginTop: 14, color: "var(--ink-2)" }}>
              A working shell. Try <code>help</code>, <code>date</code> or <code>cd court</code>.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section" aria-labelledby="see">
        <div className="wrap">
          <div className="section-head">
            <h2 id="see">A picture finds it first</h2>
          </div>
          <SeeIt />
        </div>
      </section>

      <section className="section" aria-labelledby="think">
        <div className="wrap">
          <div className="section-head">
            <h2 id="think">Watch an algorithm think</h2>
            <p>
              I can tell you one search is smarter than another, or you can watch both of them look for the same way out.
              The blue squares are everywhere it checked.
            </p>
          </div>
          <Pathfinder />
        </div>
      </section>

      <section className="section" aria-labelledby="ai">
        <div className="wrap chapter-grid">
          <div>
            <h2 id="ai" style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)" }}>
              Keeping up with AI
            </h2>
            <p style={{ marginTop: "1em" }}>
              The tools change every few months now, and I like keeping up. Not to chase what&rsquo;s new, but because
              each step shortens the distance between &ldquo;what if we could see this?&rdquo; and something on the
              screen you can click.
            </p>
            <p>
              AI doesn&rsquo;t pick the right problem, and it doesn&rsquo;t know whether the answer helped anybody.
              That&rsquo;s still the job. It does mean I can try three ideas in the time I used to spend on one.
            </p>
          </div>
          <ol className={loop.loop}>
            <li>
              <h3>Find the real problem</h3>
              <p>Ask what they&rsquo;re trying to do, not what they want built.</p>
            </li>
            <li>
              <h3>Draw what you wish you could see</h3>
              <p>On paper first. If the sketch doesn&rsquo;t help, the software won&rsquo;t.</p>
            </li>
            <li>
              <h3>Build it with the best tools there are</h3>
              <p>This is where AI earns its place: fast drafts, more options, fewer dead ends.</p>
            </li>
            <li>
              <h3>Check it, then show someone</h3>
              <p>Read every line, test it, and watch a person use it. Then start again at one.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="workbench">
        <div className="wrap">
          <div className="section-head">
            <h2 id="workbench">On the workbench</h2>
          </div>
          <div className="projects">
            {site.projects.map((p) => {
              const Tag = p.href ? "a" : "article";
              return (
                <Tag key={p.name} className="project" {...(p.href ? { href: p.href } : {})}>
                  <h3>{p.name}</h3>
                  <p>{p.description}</p>
                  <ul className="tags">
                    {p.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </Tag>
              );
            })}
          </div>
        </div>
      </section>

      <NextChapter after="code" />
    </div>
  );
}
