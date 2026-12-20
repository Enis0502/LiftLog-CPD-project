import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { Pressable, Text } from "react-native";

type Props = {
  title: string;
  selected: boolean;
  onPress: () => void;
};

export default function FilterCard({
  title,
  selected,
  onPress,
}: Props) {
  const theme = useTheme();

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ checked: selected }}
      style={({ pressed }) => ({
        flexGrow: 1,
        minHeight: 48,
        paddingHorizontal: 12,
        paddingVertical: Spacing.sm,
        borderRadius: 24,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: selected
          ? theme.text.highlight
          : theme.cardBackground,
        opacity: pressed ? 0.75 : 1,
      })}
    >
      <Text
        style={{
          color: selected
            ? theme.background
            : theme.text.primary,
          fontWeight: selected ? "700" : "400",
        }}
      >
        {title}
      </Text>
    </Pressable>
  );
}