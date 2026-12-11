"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useTransition } from "react";
import { openDoor } from "../_lib/actions";
import styles from "./advent-calendar.module.css";

const days = Array.from({ length: 24 }, (_, index) => index + 1);

type Animal = NonNullable<Awaited<ReturnType<typeof openDoor>>>;
type Surprise = { day: number; animal: Animal };

function Door({ day, locked, onReveal }: {
  day: number;
  locked: boolean;
  onReveal: (_surprise: Surprise) => void;
}) {
  const [animal, setAnimal] = useState<Animal | null>(null);
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();

  function revealAnimal() {
    if (locked || pending) return;

    if (animal) {
      onReveal({ day, animal });
      return;
    }

    setMessage("");
    startTransition(async () => {
      try {
        const revealed = await openDoor(day);
        if (!revealed) {
          setMessage("This door isn’t ready yet.");
          return;
        }

        setAnimal(revealed);
        onReveal({ day, animal: revealed });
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
        aria-disabled={pending}
        aria-haspopup={locked ? undefined : "dialog"}
        aria-label={animal ? `Day ${day}: see the ${animal.name} photo` : `Day ${day}, ${locked ? "locked" : "open door"}`}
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
      <span className={styles.message} role="status">{message}</span>
    </li>
  );
}

export function AdventCalendar({ availableDays }: { availableDays: number }) {
  const [surprise, setSurprise] = useState<Surprise | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (surprise && dialog.current && !dialog.current.open) {
      dialog.current.showModal();
    }
  }, [surprise]);

  return (
    <>
      <ol className={styles.doors}>
        {days.map(day => <Door key={day} day={day} locked={day > availableDays} onReveal={setSurprise} />)}
      </ol>
      <dialog
        ref={dialog}
        className={styles.reveal}
        aria-labelledby="animal-title"
        onClose={() => setSurprise(null)}
      >
        {surprise && (
          <>
            <Image
              className={styles.photo}
              src={`/advent-calendar/photo/${surprise.day}`}
              alt={surprise.animal.name}
              fill
              unoptimized
            />
            <div className={styles.caption}>
              <p>December {surprise.day}</p>
              <h2 id="animal-title">{surprise.animal.name}</h2>
            </div>
            <button
              className={styles.back}
              type="button"
              aria-label="Back to the calendar"
              onClick={() => dialog.current?.close()}
            >
              ♥
            </button>
            {surprise.animal.photoId && (
              <a className={styles.credit} href={`https://www.inaturalist.org/photos/${surprise.animal.photoId}`}>
                Photo source
              </a>
            )}
          </>
        )}
      </dialog>
    </>
  );
}
