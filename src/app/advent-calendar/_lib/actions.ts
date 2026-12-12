"use server";

import { photoForDoor } from "./doors";

export async function openDoor(day: number) {
  return photoForDoor(day);
}
