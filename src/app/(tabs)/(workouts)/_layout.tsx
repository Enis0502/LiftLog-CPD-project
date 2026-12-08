import { FontSize } from "@/constants/theme";
import { useHeaderOptions } from "@/hooks/use-header-options";
import { useTheme } from "@/hooks/useTheme";
import { Link, Stack } from "expo-router";


export const unstable_settings = {
  initialRouteName: "index",
};

export default function WorkoutsLayout() {
  const headerOptions = useHeaderOptions();
  const theme = useTheme();
  return (
    <Stack
      screenOptions= {headerOptions}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "My workouts",
          headerRight: () => (
            <Link
              href="/about"
              style={{ color: theme.text.primary, fontSize: FontSize.xxs }}
            >
              About
            </Link>
          ),
        }}
      />
      <Stack.Screen name="workout/[id]" options={{ title: "" }} />
    </Stack>
  );
}
