import AddExerciseCard from "@/components/AddExerciseCard";
import FilterCard from "@/components/FilterCard";
import FormField from "@/components/FormField";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import {
  DraftExercise,
  INTENSITIES,
  Workout,
  WorkoutFormValues,
} from "@/types";
import { validateWorkout, type WorkoutFormErrors } from "@/utils/validate";
import { toWorkoutData } from "@/utils/workoutForm";
import { Stack, useNavigation, useRouter } from "expo-router";
import {
  useHeaderHeight,
  usePreventRemove,
} from "expo-router/build/react-navigation/index.js";
import { useRef, useState } from "react";
import {
  ActivityIndicator,
  Keyboard,
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  Switch,
  Text,
  TextInputInstance,
  View,
} from "react-native";

function newExercise(id: number, setId: number): DraftExercise {
  return {
    id,
    name: "",
    sets: [{ id: setId, kg: "", reps: "" }],
  };
}

type Props = {
  initialValues: WorkoutFormValues | null;
  submitLabel: string;
  onSubmit: (data: Omit<Workout, "id">) => Promise<Workout>;
};

export default function WorkoutForm({
  initialValues,
  submitLabel,
  onSubmit,
}: Props) {
  const headerHeight = useHeaderHeight();
  const theme = useTheme();
  const durationRef = useRef<TextInputInstance>(null);
  const [values, setValues] = useState<WorkoutFormValues>(
    () =>
      initialValues ?? {
        name: "",
        duration: "",
        intensity: null,
        exercises: [newExercise(1, 2)],
        hasNotes: false,
        notes: "",
      },
  );

  const lastId = useRef(0);

  function newId() {
    if (lastId.current === 0) {
      for (const exercise of values.exercises) {
        lastId.current = Math.max(lastId.current, exercise.id);

        for (const set of exercise.sets) {
          lastId.current = Math.max(lastId.current, set.id);
        }
      }
    }

    return ++lastId.current;
  }
  const [showErrors, setShowErrors] = useState(false);
  const errors = validateWorkout(values);
  const visibleErrors: WorkoutFormErrors = showErrors ? errors : {};
  const isValid = Object.keys(errors).length === 0;

  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  const navigation = useNavigation();
  const savingRef = useRef(false);
  const allowDismiss = usePreventRemove(saving);

  function addExercise() {
    const exercise = newExercise(newId(), newId());

    setValues((prev) => ({
      ...prev,
      exercises: [...prev.exercises, exercise],
    }));
  }

  function removeExercise(id: number) {
    setValues((prev) => {
      return {
        ...prev,
        exercises: prev.exercises.filter((ex) => ex.id !== id),
      };
    });
  }

  function updateExercise(updatedExercise: DraftExercise) {
    setValues((prev) => ({
      ...prev,
      exercises: prev.exercises.map((ex) =>
        ex.id === updatedExercise.id ? updatedExercise : ex,
      ),
    }));
  }

  function updateField<K extends keyof WorkoutFormValues>(
    key: K,
    value: WorkoutFormValues[K],
  ) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  function close(saved?: Workout) {
  if (!navigation.isFocused()) return;

  if (router.canGoBack()) {
    router.back();
  } else if (initialValues && saved) {
    router.replace({
      pathname: "/workout/[id]",
      params: { id: saved.id },
    });
  } else {
    router.replace("/(tabs)/(workouts)");
  }
}

  async function save() {
    setShowErrors(true);

    if (Object.keys(errors).length > 0 || savingRef.current) {
      return;
    }

    savingRef.current = true;
    setSaving(true);
    setSaveError("");
    Keyboard.dismiss();

    let saved: Workout;

    try {
      saved = await onSubmit(toWorkoutData(values));
    } catch {
      setSaveError(`Could not save your workout. Tap ${submitLabel} to retry.`);
      return;
    } finally {
      savingRef.current = false;
      setSaving(false);
    }

    allowDismiss();
    close(saved);
  }

  return (
    <KeyboardAvoidingView
      behavior="padding"
      keyboardVerticalOffset={headerHeight}
      style={{ flex: 1 }}
      {...(saveError !== "" && (
        <Text
          role="alert"
          style={{
            color: theme.text.danger,
            padding: Spacing.md,
          }}
        >
          {saveError}
        </Text>
      ))}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={{ padding: Spacing.md, gap: Spacing.md }}
      >
        <Stack.Screen
          options={{
            headerRight: () => (
              <Pressable
                style={{ minWidth: 50, alignItems: "center" }}
                hitSlop={{ top: 15, bottom: 15 }}
                onPress={save}
                disabled={saving}
              >
                {saving ? (
                  <ActivityIndicator color={theme.text.primary} />
                ) : (
                  <Text style={{ color: theme.text.primary }}>
                    {submitLabel}
                  </Text>
                )}
              </Pressable>
            ),
          }}
        ></Stack.Screen>

        <FormField
          label="Workout name"
          value={values.name}
          onChangeText={(text) => updateField("name", text)}
          placeholder="Enter workout name..."
          autoCapitalize="words"
          returnKeyType="next"
          submitBehavior="submit"
          //onSubmitEditing={() => exerciseRef.current?.focus()}
          error={visibleErrors.name}
        />

        <View style={{ gap: Spacing.sm }}>
          <Text style={{ color: theme.text.primary }}>Workout intensity</Text>

          <View
            accessibilityRole="radiogroup"
            accessibilityLabel="Workout intensity"
            style={{
              flexDirection: "row",
              flexWrap: "wrap",
              gap: Spacing.sm,
            }}
          >
            {INTENSITIES.map((level) => (
              <FilterCard
                key={level}
                title={level}
                selected={values.intensity === level}
                onPress={() => updateField("intensity", level)}
              />
            ))}
          </View>

          {visibleErrors.intensity && (
            <Text role="alert" style={{ color: theme.text.danger }}>
              {visibleErrors.intensity}
            </Text>
          )}
        </View>

        <Pressable
          style={{
            backgroundColor: theme.cardBackground,
            borderRadius: 100,
            padding: Spacing.md,
            alignSelf: "flex-start",
          }}
          onPress={addExercise}
        >
          <Text style={{ color: theme.text.highlight, fontWeight: "bold" }}>
            + Add exercise
          </Text>
        </Pressable>

        {visibleErrors.exercisesError && (
          <Text style={{ color: theme.text.danger }}>
            {visibleErrors.exercisesError}
          </Text>
        )}

        {values.exercises.map((ex) => {
          return (
            <AddExerciseCard
              key={ex.id}
              exercise={ex}
              onChange={updateExercise}
              onRemove={() => removeExercise(ex.id)}
              getNextId={newId}
              errors={visibleErrors.exercises?.[ex.id]}
            ></AddExerciseCard>
          );
        })}

        <FormField
          label="Workout duration (minutes)"
          ref={durationRef}
          value={values.duration}
          onChangeText={(text) => updateField("duration", text)}
          placeholder="Enter workout duration..."
          keyboardType="number-pad"
          returnKeyType="done"
          submitBehavior="submit"
          //onSubmitEditing={() => setsRef.current?.focus()}
          error={visibleErrors.duration}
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
