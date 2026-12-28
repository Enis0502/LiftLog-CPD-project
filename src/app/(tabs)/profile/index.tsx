import AboutCard from "@/components/AboutCard";
import EmptyState from "@/components/EmptyState";
import ProfileAvatar from "@/components/ProfileAvatar";
import { FontSize, Spacing } from "@/constants/theme";
import { sampleWorkouts } from "@/data/sampleWorkouts";
import { useTheme } from "@/hooks/useTheme";
import { useWorkoutsStore } from "@/store/workouts-store";
import { styles } from "@/style/styles";
import formatDuration from "@/utils/formatDuration";
import { longestWorkout } from "@/utils/longestWorkout";
import { workoutVolume } from "@/utils/workoutVolume";
import { Link } from "expo-router";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";

export default function Profile() {
  const theme = useTheme();
  const workouts = useWorkoutsStore((state) => state.workouts);
  const hydrated = useWorkoutsStore((state) => state.hydrated);
  const longest = longestWorkout(workouts);

  async function resetWorkouts() {
    await useWorkoutsStore.persist.clearStorage();
    useWorkoutsStore.setState({ workouts: sampleWorkouts });
  }

  function confirmReset() {
    {
      Alert.alert("Delete workout data?", `All workout data will be deleted.`, [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            resetWorkouts();
          },
        },
      ]);
    }
  }

  return (
    <ScrollView
      contentContainerStyle={{
        justifyContent: "center",
        alignItems: "center",
        padding: Spacing.md,
        gap: Spacing.md,
      }}
    >
      <ProfileAvatar name="enis" surname="bulbulusic" />
      <Text style={[styles.t2, { color: theme.text.primary }]}>Enis</Text>
      <Text style={{ color: theme.text.secondary, marginBottom: Spacing.md }}>
        enis.bulbulusic@stu.ibu.edu.ba
      </Text>
      {!hydrated ? (
        <ActivityIndicator style={{ flex: 1 }} />
      ) : workouts.length === 0 ? (
        <EmptyState
          title="No workouts yet!"
          message="Complete a workout to see your statistics."
        />
      ) : (
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            paddingVertical: Spacing.md,
            borderTopWidth: 1,
            borderBottomWidth: 1,
            borderColor: theme.text.secondary,
            marginBottom: Spacing.md,
          }}
        >
          <View style={{ flex: 1, alignItems: "center" }}>
            <Text style={[styles.t2, { color: theme.text.primary }]}>
              {workouts.length}
            </Text>
            <Text style={{ color: theme.text.secondary }}>workouts</Text>
          </View>

          <View
            style={{
              width: 1,
              height: 32,
              backgroundColor: theme.text.secondary,
            }}
          />

          <View style={{ flex: 1, alignItems: "center" }}>
            <Text style={[styles.t2, { color: theme.text.primary }]}>
              {workouts.reduce((sum, w) => sum + workoutVolume(w), 0)}
            </Text>
            <Text style={{ color: theme.text.secondary }}>kg lifted</Text>
          </View>

          <View
            style={{
              width: 1,
              height: 32,
              backgroundColor: theme.text.secondary,
            }}
          />

          <View style={{ flex: 1, alignItems: "center" }}>
            <Text style={[styles.t2, { color: theme.text.highlight }]}>
              {longest && (
                <Link href={`/workout/${longest.id}`}>
                  {longest ? formatDuration(longest.duration) : "-"}
                </Link>
              )}
            </Text>
            <Text style={{ color: theme.text.secondary }}>longest</Text>
          </View>
        </View>
      )}
      <View
        style={{
          width: "100%",
          gap: Spacing.sm,
        }}
      >
        <Text style={[styles.t3, { color: theme.text.primary }]}>
          Preferences
        </Text>
        <AboutCard
          icon="settings"
          title="Weight unit"
          text="Used across your workouts"
        />
        <AboutCard
          icon="user"
          title="Weight unit"
          text="Used across your workouts"
        />

        <Pressable
          style={{
            backgroundColor: theme.cardBackground,
            borderRadius: 15,
            alignItems: "center",
            padding: Spacing.md,
          }}
          onPress={confirmReset}
        >
          <Text style={{ color: theme.text.danger, fontSize: FontSize.lg }}>
            Remove data
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
