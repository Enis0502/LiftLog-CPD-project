import { FontSize, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import type { SetErrors } from "@/utils/validate";
import { Pressable, Text, View } from "react-native";
import FormField from "./FormField";

type ExerciseInputProps = {
  number: number;
  kg: string;
  reps: string;
  errors?: SetErrors;
  onChangeKg: (text: string) => void;
  onChangeReps: (text: string) => void;
  onRemove: () => void;
  kgError?: string;
  repsError?: string;
};

export default function ExerciseDetailsInput({
  number,
  kg,
  reps,
  errors,
  onChangeKg,
  onChangeReps,
  onRemove,
}: ExerciseInputProps) {
  const theme = useTheme();

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: Spacing.sm,
        width: "100%",
      }}
    >
      <Text
        style={{
          color: theme.text.primary,
          fontSize: FontSize.md,
          width: 36,
          textAlign: "center",
        }}
      >
        {number}
      </Text>
      <FormField
        label=""
        value={kg}
        onChangeText={onChangeKg}
        keyboardType="decimal-pad"
        placeholder="0"
        error={errors?.kg}
      />

      <FormField
        label=""
        value={reps}
        onChangeText={onChangeReps}
        keyboardType="numeric"
        placeholder="0"
        error={errors?.reps}
      />
      <Pressable
        style={{
          backgroundColor: theme.background,
          borderRadius: 100,
          minHeight: 48,
          minWidth: 24,
          justifyContent: "center",
          alignItems: "center",
        }}
        onPress={onRemove}
      >
        <Text style={{ color: theme.text.danger, fontSize: FontSize.xxl }}>
          -
        </Text>
      </Pressable>
    </View>
  );
}
