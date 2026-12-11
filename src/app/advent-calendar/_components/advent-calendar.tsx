"use client";

import { useState, useTransition } from "react";
import { openDoor } from "../_lib/actions";
import styles from "./advent-calendar.module.css";

const days = Array.from({ length: 24 }, (_, index) => index + 1);

function Door({ day, locked }: { day: number; locked: boolean }) {
  const [animal, setAnimal] = useState<Awaited<ReturnType<typeof openDoor>>>(null);
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();

  function revealAnimal() {
    if (locked || animal || pending) return;

    setMessage("");
    startTransition(async () => {
      try {
        const revealed = await openDoor(day);
        setAnimal(revealed);
        setMessage(revealed ? `Day ${day}: ${revealed.name}!` : "This door isn’t ready yet.");
      } catch {
        setMessage("Couldn’t open the door. Try again.");
      }
    });
  }

  return (
    <li>
      <button
        type="button"
        className={`${styles.door} ${animal ? styles.revealed : ""}`}
        disabled={locked}
        aria-disabled={pending || Boolean(animal)}
        aria-label={animal ? `Day ${day}: ${animal.name}` : `Day ${day}, ${locked ? "locked" : "open door"}`}
        onClick={revealAnimal}
      >
        <span className={styles.day}>{day}</span>
        {animal ? (
          <span className={styles.animal}>
            <span className={styles.emoji} aria-hidden="true">{animal.emoji}</span>
            <span>{animal.name}</span>
          </span>
        ) : (
          <span className={styles.mark} aria-hidden="true">{pending ? "…" : locked ? "·" : "✦"}</span>
        )}
      </button>
      <span className={animal ? styles.visuallyHidden : styles.message} role="status">{message}</span>
    </li>
  );
}

export function AdventCalendar({ availableDays }: { availableDays: number }) {
  return (
    <ol className={styles.doors}>
      {days.map(day => <Door key={day} day={day} locked={day > availableDays} />)}
    </ol>
  );
}
