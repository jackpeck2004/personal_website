import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { animalForDoor } from "../../_lib/doors";

const headers = {
  "Cache-Control": "private, no-store",
  "X-Robots-Tag": "noindex"
};

export async function GET(_request: Request, { params }: { params: Promise<{ day: string }> }) {
  const { day } = await params;
  const door = Number(day);

  if (!animalForDoor(door)) {
    return new Response(null, { status: 404, headers });
  }

  const photo = await readFile(join(process.cwd(), "src/app/advent-calendar/_photos", `${door}.webp`));
  return new Response(new Uint8Array(photo), {
    headers: { ...headers, "Content-Type": "image/webp" }
  });
}
