"use server";

import { animalForDoor } from "./doors";

export async function openDoor(day: number) {
  return animalForDoor(day);
}
