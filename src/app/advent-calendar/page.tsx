import type { Metadata } from "next";
import { availableDays } from "./_lib/doors";
import { AdventCalendar } from "./_components/advent-calendar";
import styles from "./_components/advent-calendar.module.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "A little advent calendar",
  description: "Twenty-four little December surprises.",
  robots: { index: false, follow: false, nocache: true }
};

export default function AdventCalendarPage() {
  return (
    <main className={styles.page}>
      <section className={styles.calendar} aria-labelledby="advent-title">
        <header className={styles.header}>
          <span className={styles.stars} aria-hidden="true">✦ ✧ ✦</span>
          <p className={styles.eyebrow}>December 2026</p>
          <h1 id="advent-title">A little advent calendar</h1>
          <p>Behind each door, a little animal is waiting to say hello.</p>
        </header>
        <AdventCalendar availableDays={availableDays()} />
        <p className={styles.note}>A new door opens each day. Missed a day? It’ll still be here.</p>
      </section>
    </main>
  );
}
