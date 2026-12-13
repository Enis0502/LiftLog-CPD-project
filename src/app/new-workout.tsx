import FormField from "@/components/FormField";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { validateWorkout } from "@/utils/validate";
import { Stack, useRouter } from "expo-router";
import { useHeaderHeight } from "expo-router/build/react-navigation/index.js";
import { useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  Switch,
  Text,
  TextInputInstance,
  View,
} from "react-native";

export type WorkoutFormValues = {
  name: string;
  duration: string;
  exercise: string;
  set: string;
  kg: string;
  hasNotes: boolean;
  notes: string;
};

export default function NewWorkout() {
  const headerHeight = useHeaderHeight();
  const theme = useTheme();
  const router = useRouter();
  const exerciseRef = useRef<TextInputInstance>(null);
  const durationRef = useRef<TextInputInstance>(null);
  const setsRef = useRef<TextInputInstance>(null);
  const kgRef = useRef<TextInputInstance>(null);
  const [values, setValues] = useState<WorkoutFormValues>({
    name: "",
    duration: "",
    exercise: "",
    set: "",
    kg: "",
    hasNotes: false,
    notes: "",
  });
  const [showErrors, setShowErrors] = useState(false);
  const errors = validateWorkout(values);
  const visibleErrors = showErrors ? errors : {};
  const isValid = Object.keys(errors).length === 0;

  function updateField<K extends keyof WorkoutFormValues>(
    key: K,
    value: WorkoutFormValues[K],
  ) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  return (
    <KeyboardAvoidingView
      behavior="padding"
      keyboardVerticalOffset={headerHeight}
      style={{ flex: 1 }}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={{ padding: Spacing.md }}
      >
        <Stack.Screen
          options={{
            headerRight: () => (
              <Pressable
                style={{ minWidth: 50, alignItems: "center" }}
                hitSlop={{ top: 15, bottom: 15 }}
                onPress={() => {
                  if (!isValid) {
                    console.log(visibleErrors);
                    console.log(isValid);
                    setShowErrors(true);
                  } else {
                    console.log(values);
                    router.canGoBack()
                      ? router.back()
                      : router.replace("/(tabs)/(workouts)");
                  }
                }}
              >
                <Text style={{ color: theme.text.primary }}>Done</Text>
              </Pressable>
            ),
          }}
        ></Stack.Screen>
        <Text style={{ color: theme.text.primary }}>
          here will be added a new workout
        </Text>
        <FormField
          label="Workout name"
          value={values.name}
          onChangeText={(text) => updateField("name", text)}
          placeholder="Enter workout name..."
          autoCapitalize="words"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => exerciseRef.current?.focus()}
          error={visibleErrors.name}
        />

        <FormField
          label="Exercise name"
          ref={exerciseRef}
          value={values.exercise}
          onChangeText={(text) => updateField("exercise", text)}
          placeholder="Enter exercise name..."
          autoCapitalize="words"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => durationRef.current?.focus()}
          error={visibleErrors.exercise}
        />

        <FormField
          label="Workout duration (minutes)"
          ref={durationRef}
          value={values.duration}
          onChangeText={(text) => updateField("duration", text)}
          placeholder="Enter workout duration..."
          keyboardType="number-pad"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => setsRef.current?.focus()}
          error={visibleErrors.duration}
        />

        <FormField
          label="Sets"
          ref={setsRef}
          value={values.set}
          onChangeText={(text) => updateField("set", text)}
          placeholder="Enter number of sets..."
          keyboardType="number-pad"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => kgRef.current?.focus()}
          error={visibleErrors.set}
        />

        <FormField
          label="Weight (kg)"
          ref={kgRef}
          value={values.kg}
          onChangeText={(text) => updateField("kg", text)}
          placeholder="Enter weight..."
          keyboardType="decimal-pad"
          returnKeyType="done"
          error={visibleErrors.kg}
        />

        <View style={{ flexDirection: "row" }}>
          <Text style={{ color: theme.text.primary }}>Add notes</Text>
          <Switch
            value={values.hasNotes}
            onValueChange={(v) => updateField("hasNotes", v)}
            trackColor={{
              true: theme.text.danger,
              false: theme.text.highlight,
            }}
            accessibilityLabel="Add notes"
          />
        </View>

        {values.hasNotes ? (
          <FormField
            label="Workout notes"
            value={values.notes}
            onChangeText={(text) => updateField("notes", text)}
            placeholder="Enter workout notes..."
            multiline
          ></FormField>
        ) : null}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
