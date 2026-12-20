import EmptyState from "@/components/EmptyState";
import WorkoutForm from "@/components/WrokoutForm";
import { getWorkout, updateWorkout } from "@/data/api";
import { toFormValues } from "@/utils/workoutForm";
import { useLocalSearchParams } from "expo-router";

export default function EditWorkout() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const workout = getWorkout(id);

  if (!workout) {
    return (
      <EmptyState
        title="Workout not found"
        message="This workout does not exist."
      />
    );
  }

  const initialValues = toFormValues(workout);

  return (
    <WorkoutForm
      key={workout.id}
      initialValues={initialValues}
      submitLabel="Save"
      onSubmit={(data, signal) => {
        const minutesUnchanged =
          data.duration === Number(initialValues.duration) * 60;

        const duration = minutesUnchanged ? workout.duration : data.duration;

        return updateWorkout(workout.id, { ...data, duration }, signal);
      }}
    />
  );
}
