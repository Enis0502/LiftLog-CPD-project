import { useTheme } from "@/hooks/useTheme";
import { Text, View } from "react-native";

export default function NewWorkout() {
    const theme = useTheme();
  return (
    <View>
      <Text style={{color:theme.text.primary}}> here will be added a new workout </Text>
    </View>
  );
}
