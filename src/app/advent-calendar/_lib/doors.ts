import "server-only";

const animals = [
  { emoji: "🦊", name: "Fox" },
  { emoji: "🐰", name: "Bunny" },
  { emoji: "🐻‍❄️", name: "Polar bear" },
  { emoji: "🐿️", name: "Squirrel" },
  { emoji: "🦔", name: "Hedgehog" },
  { emoji: "🐧", name: "Penguin" },
  { emoji: "🦦", name: "Otter" },
  { emoji: "🦉", name: "Owl" },
  { emoji: "🐹", name: "Hamster" },
  { emoji: "🦌", name: "Deer" },
  { emoji: "🐱", name: "Kitten" },
  { emoji: "🦭", name: "Seal" },
  { emoji: "🐥", name: "Chick" },
  { emoji: "🐼", name: "Panda" },
  { emoji: "🐶", name: "Puppy" },
  { emoji: "🐭", name: "Mouse" },
  { emoji: "🦝", name: "Raccoon" },
  { emoji: "🐑", name: "Lamb" },
  { emoji: "🐨", name: "Koala" },
  { emoji: "🦙", name: "Llama" },
  { emoji: "🐢", name: "Turtle" },
  { emoji: "🐸", name: "Frog" },
  { emoji: "🐷", name: "Piglet" },
  { emoji: "🐻", name: "Bear cub" }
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
