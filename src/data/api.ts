import { WorkoutFormValues } from "@/app/new-workout";
import { Workout } from "@/types";
import { workouts } from "./workouts";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchWorkouts(
  options: { fail?: boolean } = {},
): Promise<Workout[]> {
  await wait(800);
  if (options.fail) throw new Error("Could not load workouts");
  return workouts;
}

export function getWorkout(id: string): Workout | undefined {
  return workouts.find((w) => String(w.id) === id);
}

export async function saveWorkout(params: WorkoutFormValues) {
  await wait(600);
  
}
