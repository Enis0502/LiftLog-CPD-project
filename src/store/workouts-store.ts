import * as api from "@/data/api";
import { Workout } from "@/types";
import { create } from "zustand";

type Status = "idle" | "loading" | "error" | "ready";
type WorkoutData = Omit<Workout, "id">;

type WorkoutsState = {
  workouts: Workout[];
  status: Status;
  load: () => Promise<void>;
  refresh: () => Promise<void>;
  addWorkout: (data: WorkoutData) => Promise<Workout>;
  updateWorkout: (id: number, data: WorkoutData) => Promise<Workout>;
  deleteWorkout: (id: number) => void;
};

export const useWorkoutsStore = create<WorkoutsState>()((set, get) => ({
  workouts: [],
  status: "idle",

  load: async () => {
    if (get().status === "loading") return;
    set({ status: "loading" });
    try {
      const workouts = await api.fetchWorkouts();
      set({ workouts: workouts, status: "ready" });
    } catch (error) {
          console.log("Loading error:", error);

      set({ status: "error" });
    }
  },

  refresh: async () => {
    const workouts = await api.fetchWorkouts();
    set({ workouts: workouts, status: "ready" });
  },

  addWorkout: async (data) => {
    const workout = await api.saveWorkout(data);
    set((state) => ({ workouts: [workout, ...state.workouts] }));
    return workout;
  },

  updateWorkout: async (id, data) => {
    const updated = await api.updateWorkout(id, data);
    set((state) => ({
      workouts: state.workouts.map((w) => (w.id === id ? updated : w)),
    }));
    return updated;
  },

  deleteWorkout: (id) => {
    api.deleteWorkout(id);

    set((state) => ({
      workouts: state.workouts.filter((w) => w.id !== id),
    }));
  },
}));

export function useWorkout(id: string) {
  return useWorkoutsStore((state) =>
    state.workouts.find((workout) => workout.id === Number(id)),
  );
}
