import "server-only";

const animals = [
  // iNaturalist photos are CC0. The puppy is from the Non Pansere page.
  { emoji: "🦊", name: "Fox", photoId: 127174928 },
  { emoji: "🐰", name: "Bunny", photoId: 68317720 },
  { emoji: "🐻‍❄️", name: "Polar bear", photoId: 295419200 },
  { emoji: "🐿️", name: "Squirrel", photoId: 60496860 },
  { emoji: "🦔", name: "Hedgehog", photoId: 306547911 },
  { emoji: "🐧", name: "Penguin", photoId: 108375539 },
  { emoji: "🦦", name: "Otter", photoId: 111464596 },
  { emoji: "🦉", name: "Owl", photoId: 183882489 },
  { emoji: "🐹", name: "Hamster", photoId: 572397611 },
  { emoji: "🦌", name: "Deer", photoId: 382801803 },
  { emoji: "🐱", name: "Kitten", photoId: 253206184 },
  { emoji: "🦭", name: "Seal", photoId: 718078263 },
  { emoji: "🐥", name: "Chick", photoId: 369898571 },
  { emoji: "🐼", name: "Panda", photoId: 522833935 },
  { emoji: "🐶", name: "Puppy" },
  { emoji: "🐭", name: "Mouse", photoId: 596552320 },
  { emoji: "🦝", name: "Raccoon", photoId: 96565459 },
  { emoji: "🐑", name: "Lamb", photoId: 197449353 },
  { emoji: "🐨", name: "Koala", photoId: 334142508 },
  { emoji: "🦙", name: "Llama", photoId: 765872119 },
  { emoji: "🐢", name: "Turtle", photoId: 24613862 },
  { emoji: "🐸", name: "Frog", photoId: 527521769 },
  { emoji: "🐷", name: "Piglet", photoId: 540177435 },
  { emoji: "🐻", name: "Bear cub", photoId: 175881274 }
];

const decemberFirst = "2026-12-01";
const lastDoorDate = "2026-12-24";
const calendarDate = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Europe/Rome",
  year: "numeric",
  month: "2-digit",
  day: "2-digit"
});

export function availableDays(now = new Date()) {
  const date = calendarDate.format(now);

  if (date < decemberFirst) return 0;
  if (date >= lastDoorDate) return animals.length;

  return Number(date.slice(-2));
}

export function animalForDoor(day: number) {
  if (!Number.isInteger(day) || day < 1 || day > availableDays()) return null;

  return animals[day - 1];
}
