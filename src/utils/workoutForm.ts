import type { WorkoutFormValues } from "@/types";
import type { Workout } from "@/types";

export function toWorkoutData(values: WorkoutFormValues): Omit<Workout, "id"> {
  return {
    name: values.name.trim(),

    duration: Number(values.duration) * 60,

    intensity: values.intensity ?? undefined,

    exercise: values.exercises.map((ex) => ({
      id: ex.id,
      name: ex.name.trim(),

      sets: ex.sets.map((set) => ({
        weight: Number(set.kg.trim().replace(",", ".")),
        reps: Number(set.reps),
      })),
    })),

    notes: values.hasNotes ? values.notes.trim() || undefined : undefined,
  };
}


export function toFormValues(workout: Workout): WorkoutFormValues {
  let lastId = Math.max(
    0,
    ...workout.exercise.map((ex) => ex.id),
  );

  return {
    name: workout.name,
    duration: String(Math.floor(workout.duration / 60)),
    intensity: workout.intensity ?? null,
    hasNotes: Boolean(workout.notes),
    notes: workout.notes ?? "",

    exercises: workout.exercise.map((ex) => ({
      id: ex.id,
      name: ex.name,

      sets: ex.sets.map((set) => ({
        id: ++lastId,
        kg: String(set.weight),
        reps: String(set.reps),
      })),
    })),
  };
}