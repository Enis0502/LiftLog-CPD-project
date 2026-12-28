// import { Workout } from "@/types";
// import { workouts } from "./workouts";

// const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// export async function fetchWorkouts(
//   options: { fail?: boolean } = {},
// ): Promise<Workout[]> {
//   await wait(800);
//   if (options.fail) throw new Error("Could not load workouts");
//   return [...workouts];
// }

// export function getWorkout(id: string): Workout | undefined {
//   return workouts.find((w) => String(w.id) === id);
// }

// export async function saveWorkout(
//   data: Omit<Workout, "id">,
// ): Promise<Workout> {
//   await wait(600);

//   const id = Math.max(0, ...workouts.map((w) => w.id)) + 1;

//   const workout: Workout = {
//     ...data,
//     id,
//   };

//   workouts.unshift(workout);

//   return workout;
// }


// export async function updateWorkout(
//   id: number,
//   data: Omit<Workout, "id">,
// ): Promise<Workout> {
//   await wait(600);

//   const index = workouts.findIndex(
//     (workout) => workout.id === id,
//   );

//   if (index === -1) {
//     throw new Error("Workout not found");
//   }

//   const updated: Workout = { ...data, id };

//   workouts[index] = updated;

//   return updated;
// }

// export function deleteWorkout(id: number): void {
//   const index = workouts.findIndex(
//     (workout) => workout.id === id
//   );

//   if (index === -1) return;

//   workouts.splice(index, 1);
// }