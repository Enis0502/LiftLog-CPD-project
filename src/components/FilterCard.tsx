import { useTheme } from "@/hooks/useTheme";
import { styles } from "@/style/styles";
import { Pressable, Text } from "react-native";

type workoutProp = { title: string };

export default function FilterCard({ title }: workoutProp) {
  const theme = useTheme();
  return (
    <Pressable
      onPress={() => {
        console.log("filter pressed");
      }}
      style={[styles.filterButtons, { backgroundColor: theme.text.secondary }]}
    >
      <Text style={{ color: theme.text.primary }}>{title}</Text>
    </Pressable>
  );
}
