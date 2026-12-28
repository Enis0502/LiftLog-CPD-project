import { sampleWorkouts } from "@/data/sampleWorkouts";
import { Workout } from "@/types";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type WorkoutData = Omit<Workout, "id">;

type WorkoutsState = {
  workouts: Workout[];
  hydrated: boolean;
  addWorkout: (data: WorkoutData) => Workout;
  updateWorkout: (id: number, data: WorkoutData) => Workout;
  deleteWorkout: (id: number) => void;
};

export const useWorkoutsStore = create<WorkoutsState>()(
  persist(
    (set) => ({
      workouts: sampleWorkouts,
      hydrated: false,

      addWorkout: (data) => {
        const workout: Workout = { ...data, id: Date.now() };
        set((state) => ({ workouts: [workout, ...state.workouts] }));
        return workout;
      },

      updateWorkout: (id, data) => {
        const updated: Workout = { ...data, id };
        set((state) => ({
          workouts: state.workouts.map((w) => (w.id === id ? updated : w)),
        }));
        return updated;
      },

      deleteWorkout: (id) => {
        set((state) => ({
          workouts: state.workouts.filter((w) => w.id !== id),
        }));
      },
    }),
    {
      name: "liftLog-workouts",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ workouts: state.workouts }),
      version: 1,
      onRehydrateStorage: () => () => {
        useWorkoutsStore.setState({hydrated: true})
      }
    },
  ),
);

export function useWorkout(id: string) {
  return useWorkoutsStore((state) =>
    state.workouts.find((workout) => workout.id === Number(id)),
  );
}
