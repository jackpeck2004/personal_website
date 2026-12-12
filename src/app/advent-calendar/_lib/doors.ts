import "server-only";

const photos = [
  { emoji: "🎄", name: "By the Christmas tree", ratio: 9 / 16 },
  {
    emoji: "🐶", name: "Golden retriever", ratio: 4 / 3,
    credit: { author: "MichaelMcPhee", file: "Callie the golden retriever puppy.jpg", license: "by/3.0" }
  },
  { emoji: "✨", name: "All dressed up", ratio: 3 / 4 },
  {
    emoji: "🐾", name: "Bernese mountain dog", ratio: 4 / 3,
    credit: { author: "Scovetta", file: "Bernese Puppy.jpg", license: "by/3.0" }
  },
  { emoji: "🍽️", name: "A table for two", ratio: 3 / 4 },
  { emoji: "🥤", name: "A little drink break", ratio: 9 / 16 },
  {
    emoji: "🐶", name: "Golden retriever", ratio: 3 / 2,
    credit: { author: "Marlies Kloet", file: "Adante Power of Gold pup.jpg", license: "by-sa/3.0" }
  },
  { emoji: "☀️", name: "Two in the sun", ratio: 9 / 16 },
  {
    emoji: "🐾", name: "Bernese mountain dog", ratio: 3 / 4,
    credit: { author: "Nataliagutorre", file: "Boyero de Berna cachorro.jpg", license: "by-sa/4.0" }
  },
  { emoji: "🚲", name: "A bike ride", ratio: 9 / 16 },
  { emoji: "🎉", name: "A night to celebrate", ratio: 9 / 16 },
  {
    emoji: "🐶", name: "Golden retrievers", ratio: 3 / 2,
    credit: { author: "Dirk Vorderstraße", file: "Erste Welpenstunde H-Wurf Lightning Dreams (10577019724).jpg", license: "by/2.0" }
  },
  { emoji: "🛍️", name: "Peekaboo", ratio: 9 / 16 },
  {
    emoji: "🐾", name: "Bernese mountain dog", ratio: 3 / 2,
    credit: { author: "Takashi Hososhima", file: "Bernese Mountain Dog close.jpg", license: "by-sa/2.0" }
  },
  { emoji: "🎡", name: "A little magic", ratio: 9 / 16 },
  {
    emoji: "🐶", name: "Golden retriever", ratio: 830 / 1250,
    credit: { author: "Bob Haarmans", file: "Catching the halloween spider - 6275134766.jpg", license: "by/2.0" }
  },
  { emoji: "📸", name: "A day out together", ratio: 9 / 16 },
  { emoji: "❤️", name: "A little kiss", ratio: 9 / 16 },
  {
    emoji: "🐾", name: "Bernese mountain dog", ratio: 3 / 2,
    credit: { author: "FriendlyToaster", file: "3-BerneseMountainDogInGrass.jpg", license: "by/4.0" }
  },
  { emoji: "🏰", name: "A castle for two", ratio: 16 / 9 },
  {
    emoji: "🐶", name: "Golden retriever", ratio: 4 / 3,
    credit: { author: "Hebrew Matio", file: "Dog Breeds.jpg", license: "by-sa/4.0" }
  },
  { emoji: "🌉", name: "By Tower Bridge", ratio: 9 / 16 },
  { emoji: "🧥", name: "All bundled up", ratio: 9 / 16 },
  {
    emoji: "🐾", name: "Bernese mountain dog", ratio: 4 / 3,
    credit: { author: "Jaclyn", file: "Snow dog.jpg", license: "by-sa/3.0" }
  }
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
  if (date >= lastDoorDate) return photos.length;

  return Number(date.slice(-2));
}

export function photoForDoor(day: number) {
  if (!Number.isInteger(day) || day < 1 || day > availableDays()) return null;

  return photos[day - 1];
}
