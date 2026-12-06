import { Workout } from "@/types";

export function longestWorkout(workouts: Workout[]): Workout | undefined {
  if (workouts.length === undefined) return undefined;

  return workouts.reduce((longest, w) =>
    w.duration > longest.duration ? w : longest,
  );
}
