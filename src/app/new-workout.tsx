import WorkoutForm from "@/components/WrokoutForm";
import { saveWorkout } from "@/data/api";

export default function NewWorkout() {
  return (
    <WorkoutForm
      initialValues={null}
      submitLabel="Done"
      onSubmit={saveWorkout}
    />
  );
}