"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useTransition } from "react";
import { openDoor } from "../_lib/actions";
import styles from "./advent-calendar.module.css";

const days = Array.from({ length: 24 }, (_, index) => index + 1);

type DoorPhoto = NonNullable<Awaited<ReturnType<typeof openDoor>>>;
type Surprise = { day: number; photo: DoorPhoto };

function Door({ day, locked, onReveal }: {
  day: number;
  locked: boolean;
  onReveal: (_surprise: Surprise) => void;
}) {
  const [photo, setPhoto] = useState<DoorPhoto | null>(null);
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();

  function revealAnimal() {
    if (locked || pending) return;

    if (photo) {
      onReveal({ day, photo });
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

        setPhoto(revealed);
        onReveal({ day, photo: revealed });
      } catch {
        setMessage("Couldn’t open the door. Try again.");
      }
    });
  }

  return (
    <li>
      <button
        type="button"
        className={`${styles.door} ${photo ? styles.revealed : ""}`}
        disabled={locked}
        aria-disabled={pending}
        aria-haspopup={locked ? undefined : "dialog"}
        aria-label={photo ? `Day ${day}: ${photo.name}, see photo` : `Day ${day}, ${locked ? "locked" : "open door"}`}
        onClick={revealAnimal}
      >
        <span className={styles.day}>{day}</span>
        {photo ? (
          <span className={styles.preview}>
            <span className={styles.emoji} aria-hidden="true">{photo.emoji}</span>
            <span>{photo.name}</span>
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
  const photoRatio = surprise?.photo.ratio ?? 4 / 3;
  const credit = surprise?.photo.credit;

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
        style={{
          aspectRatio: photoRatio,
          width: `min(680px, calc(100vw - 28px), calc(${92 * photoRatio}svh - 14px))`
        }}
        aria-labelledby="photo-title"
        onClose={() => setSurprise(null)}
      >
        {surprise && (
          <>
            <div className={styles.photoFrame}>
              <Image
                className={styles.photo}
                src={`/advent-calendar/photo/${surprise.day}`}
                alt={surprise.photo.name}
                fill
                unoptimized
              />
            </div>
            <div className={styles.caption}>
              <p>December {surprise.day}</p>
              <h2 id="photo-title">{surprise.photo.name}</h2>
            </div>
            <button
              className={styles.back}
              type="button"
              aria-label="Back to the calendar"
              onClick={() => dialog.current?.close()}
            >
              ♥
            </button>
            {credit && (
              <p className={styles.credit}>
                <a href={`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(credit.file)}`}>{credit.author}</a>
                {" · "}
                <a href={`https://creativecommons.org/licenses/${credit.license}/`}>
                  CC {credit.license.toUpperCase().replace("/", " ")}
                </a>
                {" · resized"}
              </p>
            )}
          </>
        )}
      </dialog>
    </>
  );
}
