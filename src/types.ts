export const INTENSITIES = ["Light", "Moderate", "Intense"] as const;

export type Intensity = "Light" | "Moderate" | "Intense";

export type Exercise = {
    id: number,
    name: string,
    sets: WorkoutSet[]
}

export type WorkoutSet = {
    reps: number,
    weight: number //kg / lbs
    
}

export type Workout = {
    id: number,
    name: string,
    duration: number, //in seconds
    intensity?: Intensity,
    exercise : Exercise[],
    notes?: string  
}

export type WorkoutFormValues = {
  name: string;
  duration: string;
  intensity: Intensity | null;
  exercises: DraftExercise[];
  hasNotes: boolean;
  notes: string;
};

export type DraftSet = { id: number; kg: string; reps: string };
export type DraftExercise = { id: number; name: string; sets: DraftSet[] };
