import type { Metadata } from "next";
import { RallyCourt } from "@/components/RallyCourt";
import { NextChapter } from "@/components/sections/NextChapter";
import { PageHeader } from "@/components/sections/PageHeader";
import { Matches } from "@/components/tennis/Matches";
import { Shed } from "@/components/tennis/Shed";
import { SpinLab } from "@/components/tennis/SpinLab";
import { StrokeLab } from "@/components/tennis/StrokeLab";
import { TrophyWall } from "@/components/tennis/TrophyWall";

export const metadata: Metadata = {
  title: "Tennis",
  description: "How I found tennis in a tool shed, how the strokes work, the Big Three, and the best matches ever played.",
};

export default function TennisPage() {
  return (
    <div className="tone-court">
      <PageHeader tone="court" />

      <section className="section" aria-label="How I started" style={{ paddingTop: 0 }}>
        <div className="wrap chapter-grid is-flipped">
          <div className="prose">
            <p>
              I was fourteen, poking around my parents&rsquo; tool shed, when I found a tennis racquet. I
              took it outside, hit a ball, and that was that. I fell in love with the sport.
            </p>
            <p>
              I played in high school, then club tennis at Texas A&amp;M.
            </p>
            <p>
              I still play today, just for fun. It turns out that was the good part all along: a court, a friend on the
              other side of the net, and one more ball back.
            </p>
          </div>
          <Shed />
        </div>
      </section>

      <section className="section" aria-labelledby="mechanics">
        <div className="wrap">
          <div className="section-head">
            <h2 id="mechanics">Power comes from the ground</h2>
            <p>
              A good stroke is a whip. It starts in the legs and passes up through the hips, trunk and arm, each part
              a little faster than the last. Watch the lit-up links move up the body.
            </p>
          </div>
          <StrokeLab />
        </div>
      </section>

      <section className="section" aria-labelledby="spin">
        <div className="wrap">
          <div className="section-head">
            <h2 id="spin">Why topspin wins</h2>
            <p>
              Spin bends the ball&rsquo;s flight. Topspin pulls it down, so you can swing hard, clear the net by a
              meter and still land it. Take the spin away from the same swing and see where it goes.
            </p>
          </div>
          <SpinLab />
        </div>
      </section>

      <section className="section" aria-labelledby="big-three">
        <div className="wrap">
          <div className="section-head">
            <h2 id="big-three">The Big Three</h2>
            <p>
              Three men, sixty-six majors, one era. Each of them would have been the greatest ever if the other two
              hadn&rsquo;t shown up, and none of them would have been this good.
            </p>
          </div>
          <TrophyWall />
        </div>
      </section>

      <section className="section" aria-labelledby="matches">
        <div className="wrap">
          <div className="section-head">
            <h2 id="matches">Matches worth staying up for</h2>
            <p>The bar under each score is how long they were out there.</p>
          </div>
          <Matches />
        </div>
      </section>

      <section className="section" aria-labelledby="rally">
        <div className="wrap">
          <div className="section-head">
            <h2 id="rally">Your turn</h2>
            <p>Keep the rally going. It gets harder the longer you last.</p>
          </div>
          <RallyCourt />
        </div>
      </section>

      <NextChapter after="court" />
    </div>
  );
}
