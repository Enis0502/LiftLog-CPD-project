import { WorkoutFormValues } from "@/app/new-workout";

export type WorkoutFormErrors = Partial<
  Record<keyof WorkoutFormValues, string>
>;

export function validateWorkout(values: WorkoutFormValues): WorkoutFormErrors {
  const errors: WorkoutFormErrors = {};
  const workoutName = values.name.trim();
  const exerciseName = values.exercise.trim();
  const duration = Number(values.duration);
  const set = Number(values.set);
  const kgPattern = /^(0|[1-9]\d*)(\.\d{1,2})?$/;

  if (!workoutName) errors.name = "Enter a valid name";
  else if (workoutName.length > 60) errors.name = "Workout name too long";

  if (!exerciseName) errors.exercise = "Enter an exercise name";
  else if (exerciseName.length > 60) errors.exercise = "Exercise name too long";

  if (Number(values.duration) < 1 || !values.duration)
    errors.duration = "Workout must have valid duration.";
  else if (Number(values.duration[0]) === 0)
    errors.duration = "Duration must not start with 0";
  else if (Number.isNaN(duration))
    errors.duration = "Enter a number, not a word";

  if (Number(values.set) < 1 || !values.set)
    errors.set = "Workout must have valid number of sets.";
  else if (Number(values.set[0]) === 0)
    errors.set = "Sets must not start with 0";
  else if (Number.isNaN(set)) errors.set = "Enter a number, not a word";

  //i used regex for this
  if (!values.kg.trim()) {
    errors.kg = "Weight is required.";
  } else if (!kgPattern.test(values.kg)) {
    errors.kg = "Enter a valid weight (e.g. 10 or 10.5).";
  } else if (Number(values.kg) <= 0) {
    errors.kg = "Weight must be greater than zero.";
  }
  return errors;
}
