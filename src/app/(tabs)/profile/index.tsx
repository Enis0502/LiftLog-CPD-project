import ProfileAvatar from "@/components/ProfileAvatar";
import { Spacing } from "@/constants/theme";
import { workouts } from "@/data/workouts";
import { useTheme } from "@/hooks/useTheme";
import { styles } from "@/style/styles";
import formatDuration from "@/utils/formatDuration";
import { longestWorkout } from "@/utils/longestWorkout";
import { workoutVolume } from "@/utils/workoutVolume";
import { Link } from "expo-router";
import { ScrollView, Text, View } from "react-native";

//type ProfileProps = {workouts: Workout[]}

export default function Profile() {
  const theme = useTheme();
  const longest = longestWorkout(workouts);
  return (
    <ScrollView
      contentContainerStyle={{
        justifyContent: "center",
        alignItems: "center",
        padding: Spacing.md,
      }}
    >
      <ProfileAvatar name="enis" surname="bulbulusic" />
      <Text style={[styles.t2, { color: theme.text.primary }]}>Enis</Text>
      <Text style={{ color: theme.text.secondary }}>
        enis.bulbulusic@stu.ibu.edu.ba
      </Text>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          alignSelf: "stretch",
          paddingVertical: Spacing.md,
          borderTopWidth: 1,
          borderBottomWidth: 1,
          borderColor: theme.text.secondary,
        }}
      >
        <View style={{ flex: 1, alignItems: "center" }}>
          <Text style={[styles.t2, { color: theme.text.primary }]}>
            {" "}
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
          <Text style={[styles.t2, { color: theme.text.primary }]}>
            {longest && (
              <Link href={`/workout/${longest.id}`}>{longest ? formatDuration(longest.duration) : "-"}</Link>
            )}
          </Text>
          <Text style={{ color: theme.text.secondary }}>longest</Text>
        </View>
      </View>
    </ScrollView>
  );
}
