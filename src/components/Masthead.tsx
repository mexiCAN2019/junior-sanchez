"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { chapters } from "@/content/chapters";
import { site } from "@/content/site";
import { useLiturgy } from "./LiturgyProvider";
import { ThemeToggle } from "./ThemeToggle";
import styles from "./Masthead.module.css";

export function Masthead() {
  const { today, hour } = useLiturgy();
  const pathname = usePathname();

  return (
    <header className={styles.bar}>
      <div className={`wrap ${styles.inner}`}>
        <Link href="/" className={styles.mark} aria-label={`${site.name}, home`}>
          {site.monogram}
        </Link>

        <p className={styles.almanac} aria-live="polite">
          <span className={styles.dot} aria-hidden="true" />
          {today ? (
            <span>
              {today.season.name}
              <span className={styles.hour}> · {hour}</span>
            </span>
          ) : (
            <span className={styles.placeholder}>Anno Domini</span>
          )}
        </p>

        <nav aria-label="Chapters">
          <ol className={styles.nav}>
            {chapters.map((c) => (
              <li key={c.href}>
                <Link
                  href={c.href}
                  className={`tone-${c.tone} ${pathname === c.href ? styles.active : ""}`}
                  aria-current={pathname === c.href ? "page" : undefined}
                  aria-label={`${c.title}: ${c.topic}`}
                >
                  <span className={styles.num}>{c.num}</span>
                  <span>{c.title}</span>
                </Link>
              </li>
            ))}
          </ol>
        </nav>

        <ThemeToggle />
      </div>
    </header>
  );
}
