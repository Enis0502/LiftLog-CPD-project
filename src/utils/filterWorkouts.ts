import { Workout } from "@/types";

export const FILTERS = ["All", "Short", "Medium", "Long"] as const;
export type Filter = (typeof FILTERS)[number];

export default function useWorkoutFilter(workouts: Workout[], filter: Filter) {
  if (filter === "Short") return workouts.filter((w) => w.duration < 2700);
  if (filter === "Medium")
    return workouts.filter((w) => w.duration >= 2700 && w.duration < 5400);
  if (filter === "Long") return workouts.filter((w) => w.duration >= 5400);
  return workouts;
}
