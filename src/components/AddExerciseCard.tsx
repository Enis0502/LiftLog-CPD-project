import { FontSize, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { DraftExercise, DraftSet } from "@/types";
import type { ExerciseErrors } from "@/utils/validate";
import { Pressable, Text, View } from "react-native";
import ExerciseDetailsInput from "./ExerciseDetailsInput";
import FormField from "./FormField";

type Props = {
  exercise: DraftExercise;
  onChange: (exercise: DraftExercise) => void;
  onRemove: () => void;
  getNextId: () => number;
  errors?: ExerciseErrors;
};

export default function AddExerciseCard({
  exercise,
  onChange,
  onRemove,
  getNextId,
  errors,
}: Props) {
  const theme = useTheme();
  const sets = exercise.sets;

  function addSet() {
    const last = sets[sets.length - 1];

    const newSet: DraftSet = {
      id: getNextId(),
      kg: last?.kg ?? "",
      reps: last?.reps ?? "",
    };

    onChange({ ...exercise, sets: [...sets, newSet] });
  }

  function updateSet(
    id: number,
    changes: Partial<Pick<DraftSet, "kg" | "reps">>,
  ) {
    onChange({
      ...exercise,
      sets: sets.map((s) => (s.id === id ? { ...s, ...changes } : s)),
    });
  }

  function removeSet(id: number) {
    onChange({
      ...exercise,
      sets: sets.filter((s) => s.id !== id),
    });
  }

  return (
    <View
      style={[
        {
          padding: Spacing.md,
          backgroundColor: theme.cardBackground,
          borderRadius: 15,
          gap: Spacing.md,
        },
      ]}
    >
      <Pressable
        style={{
          backgroundColor: theme.background,
          borderRadius: 100,
          padding: Spacing.sm,
          alignSelf: "flex-start",
        }}
        onPress={onRemove}
      >
        <Text style={{ color: theme.text.danger }}>Remove Exercise</Text>
      </Pressable>

      <FormField
        label="Exercise name"
        value={exercise.name}
        onChangeText={(text) => {
          onChange({
            ...exercise,
            name: text,
          });
        }}
        placeholder="Enter exercise name..."
        autoCapitalize="words"
        error={errors?.name}
      />

      <View
        style={{
          flexDirection: "row",
          width: "100%",
          alignItems: "center",
          gap: 12,
        }}
      >
        <Text
          style={{
            color: theme.text.secondary,
            width: 36,
            textAlign: "center",
          }}
        >
          Set
        </Text>
        <Text
          style={{ color: theme.text.secondary, flex: 1, textAlign: "center" }}
        >
          Kg
        </Text>
        <Text
          style={{ color: theme.text.secondary, flex: 1, textAlign: "center" }}
        >
          Reps
        </Text>
      </View>

      {errors?.setsError && (
        <Text style={{ color: theme.text.danger }}>{errors.setsError}</Text>
      )}

      {sets.map((s, index) => (
        <ExerciseDetailsInput
          key={s.id}
          number={index + 1}
          kg={s.kg}
          reps={s.reps}
          errors={errors?.sets?.[s.id]}
          onChangeKg={(text) => updateSet(s.id, { kg: text })}
          onChangeReps={(text) => updateSet(s.id, { reps: text })}
          onRemove={() => removeSet(s.id)}
        />
      ))}

      <Pressable
        style={{
          borderRadius: 10,
          borderStyle: "dashed",
          borderColor: theme.text.secondary,
          borderWidth: 1,
          minHeight: 48,
          justifyContent: "center",
          alignItems: "center",
        }}
        onPress={addSet}
      >
        <Text style={{ color: theme.text.secondary, fontSize: FontSize.sm }}>
          + Add set
        </Text>
      </Pressable>
    </View>
  );
}
