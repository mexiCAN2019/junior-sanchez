import type { Metadata } from "next";
import { BibleTimeline } from "@/components/faith/BibleTimeline";
import { MaryCrown } from "@/components/faith/MaryCrown";
import { JosephArt, SaintArt } from "@/components/faith/SaintArt";
import { Workshop } from "@/components/faith/Workshop";
import styles from "@/components/faith/faith.module.css";
import { LiturgicalCalendar } from "@/components/LiturgicalCalendar";
import { PageHeader } from "@/components/sections/PageHeader";
import { saints } from "@/content/saints";

export const metadata: Metadata = {
  title: "Faith",
  description: "Mary, St. Joseph, the saints I look up to, and a timeline of the whole Bible.",
};

export default function FaithPage() {
  return (
    <>
      <div className={styles.sky}>
        <PageHeader tone="altar" />
        <section className={`wrap ${styles.maryGrid}`} aria-labelledby="mary">
          <div className={styles.maryText}>
            <h2 id="mary">Mary</h2>
            <p className={styles.role}>Mother of God, and the first to say yes.</p>
            <p>
              Before any other saint on this page, there is her. An angel asked a teenager in a small town for
              everything, and she gave it without being told how it would go. From Nazareth to the foot of the
              cross, she stayed.
            </p>
            <p>
              Mary never points to herself. At Cana, her last recorded words are the best advice in the Gospels:
              &ldquo;Do whatever he tells you.&rdquo;
            </p>
            <blockquote>
              Behold, I am the handmaid of the Lord. May it be done to me according to your word.
              <cite>Luke 1:38</cite>
            </blockquote>
          </div>
          <MaryCrown />
        </section>
      </div>

      <section className={`section ${styles.horizon}`} aria-labelledby="joseph">
        <div className="wrap">
          <div className={styles.josephPanel}>
            <div className={styles.josephText}>
              <h2 id="joseph">St. Joseph</h2>
              <p className={styles.role}>Husband of Mary, guardian of Jesus, carpenter.</p>
              <p>
                Scripture doesn&rsquo;t record a single word he said. It records what he did: he woke up, and did
                as the angel told him. He took Mary home, got his family to Egypt in the night, and taught the
                maker of the world how to use a saw.
              </p>
              <p>
                He is patron of the universal Church, of workers and of fathers. His feasts are March 19 and, as
                St. Joseph the Worker, May 1.
              </p>
            </div>
            <JosephArt />
          </div>
        </div>

        <div className="wrap" style={{ marginTop: "clamp(72px, 10vw, 136px)" }}>
          <div className="section-head">
            <h2>Friends in high places</h2>
            <p>
              The saints I keep going back to. A mountaineer, a skier, a shepherd and a soldier: none of them
              started out as statues.
            </p>
          </div>
          <ul className={styles.saints}>
            {saints.map((s) => (
              <li key={s.id} data-reveal>
                <SaintArt id={s.id} />
                <h3>{s.name}</h3>
                <p className={styles.known}>{s.known}</p>
                <p className={styles.dates}>
                  {s.years}
                  <br />
                  Feast: {s.feast}
                </p>
                <p>{s.text}</p>
                {s.words && <p className={styles.words}>&ldquo;{s.words}&rdquo;</p>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`section ${styles.sand}`} aria-labelledby="timeline">
        <div className="wrap">
          <div className="section-head">
            <h2 id="timeline">The whole story, in twelve colors</h2>
            <p>
              The Bible is a library, which makes it easy to get lost in. Jeff Cavins&rsquo; timeline fixed that by
              pulling out the fourteen books that carry the story from beginning to end. Open a band to walk
              through it.
            </p>
          </div>
          <BibleTimeline />
        </div>
      </section>

      <section className={`section ${styles.clay}`} aria-labelledby="calendar">
        <div className="wrap chapter-grid">
          <div>
            <h2 id="calendar" style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)" }}>
              Keeping time
            </h2>
            <p style={{ marginTop: "1em" }}>
              The Church keeps time by seasons and feasts instead of quarters and sprints, and I find that rhythm
              grounding. This site follows along: the dot at the top of every page is today&rsquo;s liturgical color.
            </p>
          </div>
          <LiturgicalCalendar />
        </div>
      </section>

      <section className={styles.ground} aria-label="The carpenter's shop">
        <div className="wrap">
          <div className={styles.groundText}>
            <blockquote>&ldquo;Is he not the carpenter&rsquo;s son?&rdquo;</blockquote>
            <p>
              Matthew 13:55. They meant it as an insult. But God spent most of his life on earth at a workbench,
              which says something about ordinary work.
            </p>
          </div>
        </div>
        <Workshop />
      </section>
    </>
  );
}
