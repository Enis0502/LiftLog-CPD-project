import { FontSize } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { Text, View } from "react-native";

type AvatarProps = { name: string; surname: string };

export default function ProfileAvatar({ name, surname }: AvatarProps) {
  const theme = useTheme();
  return (
    <View
      style={{
        backgroundColor: theme.cardBackground,
        width: 100,
        height: 100,
        borderRadius: 100,
        borderWidth: 2,
        borderColor: theme.text.highlight,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/*actual user credentials will be pulled from database*/}
      <Text
        style={{
          color: theme.text.highlight,
          fontSize: FontSize.xxl,
          fontWeight: "bold",
        }}
      >
        {name.slice(0, 1).toUpperCase()}{surname.slice(0, 1).toUpperCase()}
      </Text>
    </View>
  );
}
