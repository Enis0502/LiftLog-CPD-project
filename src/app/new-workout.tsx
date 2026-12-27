import WorkoutForm from "@/components/WorkoutForm";
import { useWorkoutsStore } from "@/store/workouts-store";

export default function NewWorkout() {
  const addWorkout = useWorkoutsStore((state) => state.addWorkout);
  return (
    <WorkoutForm
      initialValues={null}
      submitLabel="Done"
      onSubmit={addWorkout}
    />
  );
}
