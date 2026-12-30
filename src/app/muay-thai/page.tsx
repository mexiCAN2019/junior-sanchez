import type { Metadata } from "next";
import { EightLimbs } from "@/components/EightLimbs";
import { FightStyles } from "@/components/ring/FightStyles";
import { RoundTimer } from "@/components/RoundTimer";
import { NextChapter } from "@/components/sections/NextChapter";
import { PageHeader } from "@/components/sections/PageHeader";

export const metadata: Metadata = {
  title: "Muay Thai",
  description: "Training at Darkside Muay Thai under George Stallworth, the eight limbs, and the styles of Muay Thai.",
};

export default function MuayThaiPage() {
  return (
    <div className="tone-ring">
      <PageHeader tone="ring" />

      <section className="section" aria-label="Where I trained" style={{ paddingTop: 0 }}>
        <div className="wrap chapter-grid">
          <div className="prose">
            <p>
              I trained at <a href="https://dmtgym.com/">Darkside Muay Thai</a> in Dallas under George Stallworth, the
              gym&rsquo;s owner and head coach.
            </p>
            <p>
              Everything I know about this sport starts there. Muay Thai is humbling in the best way: conditioning you
              can&rsquo;t fake, technique that only shows up after the thousandth repetition, and a coach who sees the
              hand you dropped before you do.
            </p>
            <p>
              Before a fight, fighters perform the <em>wai kru ram muay</em>, a dance that honors their teachers. I love
              that a sport this hard begins with a thank you. Consider this page mine.
            </p>
          </div>
          <div>
            <EightLimbs />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="styles">
        <div className="wrap">
          <div className="section-head">
            <h2 id="styles">Same rules, different fighters</h2>
            <p>
              In Thailand, a fighter&rsquo;s style has a name. Gyms and historians count them differently, and most great
              fighters blend two or three, but these are the ones you&rsquo;ll hear.
            </p>
          </div>
          <FightStyles />
        </div>
      </section>

      <section className="section" aria-labelledby="rounds">
        <div className="wrap chapter-grid is-flipped">
          <div>
            <h2 id="rounds" style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)" }}>
              Five rounds
            </h2>
            <p style={{ marginTop: "1em" }}>
              Here&rsquo;s the timer I&rsquo;d want on the gym wall: five three-minute rounds, a minute of rest, a bell to
              start and finish, and a clap at ten seconds to empty the tank. Turn your sound on.
            </p>
            <p>
              Three minutes doesn&rsquo;t sound like a lot, but it feels like thirty during the fight. Start the clock
              and keep looking around. It&rsquo;ll follow you, so you can feel how long a round really is.
            </p>
          </div>
          <RoundTimer />
        </div>
      </section>

      <NextChapter after="ring" />
    </div>
  );
}
