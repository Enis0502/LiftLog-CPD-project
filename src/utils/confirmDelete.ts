import { useWorkoutsStore } from "@/store/workouts-store";
import { Workout } from "@/types";
import { Alert } from "react-native";



export default function confirmDelete(workout: Workout) {
  Alert.alert("Delete workout?", `Workout "${workout.name}" will be deleted.`, [
    { text: "Cancel", style: "cancel" },
    {
      text: "Delete",
      style: "destructive",
      onPress: () => useWorkoutsStore.getState().deleteWorkout(workout.id),
    },
  ]);
}
