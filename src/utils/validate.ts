import { WorkoutFormValues } from "@/types";
import { DraftExercise, DraftSet, INTENSITIES } from "@/types";

export type SetErrors = {
  kg?: string;
  reps?: string;
};

export type ExerciseErrors = {
  name?: string;
  setsError?: string;
  sets?: Record<number, SetErrors>;
};

export type WorkoutFormErrors = {
  name?: string;
  duration?: string;
  exercisesError?: string;
  exercises?: Record<number, ExerciseErrors>;
  intensity?: string;
};

function isPositiveInteger(input: string): boolean {
  const text = input.trim();

  return /^[1-9]\d*$/.test(text) && Number.isSafeInteger(Number(text));
}

function validateSet(set: DraftSet): SetErrors {
  const errors: SetErrors = {};

  const kg = set.kg.trim().replace(",", ".");

  if (!kg) {
    errors.kg = "Enter a weight.";
  } else if (
    !/^(0|[1-9]\d*)(\.\d{1,2})?$/.test(kg) ||
    !Number.isFinite(Number(kg))
  ) {
    errors.kg = "Use 0 or more with up to 2 decimals.";
  }

  if (!set.reps.trim()) {
    errors.reps = "Enter reps.";
  } else if (!isPositiveInteger(set.reps)) {
    errors.reps = "Use a whole number above 0.";
  }

  return errors;
}

function validateExercise(exercise: DraftExercise): ExerciseErrors {
  const errors: ExerciseErrors = {};

  const name = exercise.name.trim();

  if (!name) {
    errors.name = "Enter an exercise name.";
  } else if (name.length > 60) {
    errors.name = "Use at most 60 characters.";
  }

  if (exercise.sets.length === 0) {
    errors.setsError = "Add at least one set.";
  }

  for (const set of exercise.sets) {
    const setErrors = validateSet(set);

    if (Object.keys(setErrors).length > 0) {
      if (errors.sets === undefined || errors.sets === null) {
        errors.sets = {};
      }
      errors.sets[set.id] = setErrors;
    }
  }

  return errors;
}

export function validateWorkout(values: WorkoutFormValues): WorkoutFormErrors {
  const errors: WorkoutFormErrors = {};

  const name = values.name.trim();

  if (!name) {
    errors.name = "Enter a workout name.";
  } else if (name.length > 60) {
    errors.name = "Use at most 60 characters.";
  }

  if (!values.duration.trim()) {
    errors.duration = "Enter the workout duration.";
  } else if (!isPositiveInteger(values.duration)) {
    errors.duration = "Enter a whole number of minutes above 0.";
  }

  if (!values.intensity || !INTENSITIES.includes(values.intensity)) {
    errors.intensity = "Choose a workout intensity.";
  }

  if (values.exercises.length === 0) {
    errors.exercisesError = "Add at least one exercise.";
  }

  for (const exercise of values.exercises) {
    const exerciseErrors = validateExercise(exercise);

    if (Object.keys(exerciseErrors).length > 0) {
      errors.exercises ??= {};
      errors.exercises[exercise.id] = exerciseErrors;
    }
  }

  return errors;
}
