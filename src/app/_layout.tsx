import { FontSize } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { Link, router, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Pressable, Text } from "react-native";

/*
may need updates later

Root Stack src/app/_layout.tsx
├── (tabs) Tabs src/app/(tabs)/_layout.tsx
│ ├── (workouts) Stack src/app/(tabs)/(workouts)/_layout.tsx
│ │ ├── index My workouts
│ │ └── workout/[id] Workout details
│ └── stats Stack src/app/(tabs)/profile/_layout.tsx
│ └── index Stats
├── about About LiftLog
├── new-workout New Workout (modal)
├── +not-found
├── login
└── register
*/

export const unstable_settings = {
  initialRouteName: "(tabs)",
};

export default function RootLayout() {
  const theme = useTheme();
  return (
    <>
      <StatusBar style="auto" />

      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: theme.background },
          headerTintColor: theme.text.primary,
          contentStyle: { backgroundColor: theme.background },
          headerBackButtonDisplayMode: "minimal",
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            title: "Home page",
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
        <Stack.Screen name="about" options={{ title: "About" }} />
        <Stack.Screen name="tabs" options={{ title: "aaaa" }}></Stack.Screen>
        <Stack.Screen
          name="workout"
          options={{ title: "opcije" }}
        ></Stack.Screen>

        <Stack.Screen
          name="(tabs)"
          options={{ headerShown: false }}
        ></Stack.Screen>

        <Stack.Screen
          name="new-workout"
          options={{
            title: "Add new workout",
            presentation: "modal",
            headerLeft: () => (
              <Pressable
                style={{ minWidth: 50, alignItems: "center" }}
                hitSlop={{ top: 15, bottom: 15 }}
                onPress={() => {
                  router.canGoBack()
                    ? router.back()
                    : router.replace("/(tabs)/(workouts)");
                }}
              >
                <Text style={{ color: theme.text.primary }}>Cancel</Text>
              </Pressable>
            ),
            headerRight: () => (
              <Pressable
                style={{ minWidth: 50, alignItems: "center" }}
                hitSlop={{ top: 15, bottom: 15 }}
                onPress={() => {
                  router.canGoBack()
                    ? router.back()
                    : router.replace("/(tabs)/(workouts)");
                }}
              >
                <Text style={{ color: theme.text.primary }}>Done</Text>
              </Pressable>
            ),
          }}
        ></Stack.Screen>
      </Stack>
    </>
  );
}
