import { useTheme } from "@/hooks/useTheme";
import { Ref } from "react";
import {
  StyleProp,
  Text,
  TextInput,
  TextInputInstance,
  TextInputProps,
  View,
  ViewStyle,
} from "react-native";

type FormFieldProps = TextInputProps & {
  label?: string;
  containerStyle?: StyleProp<ViewStyle>;
  error?: string;
  ref?: Ref<TextInputInstance>;
};

export default function FormField({
  label,
  error,
  ref,
  style,
  ...inputProps
}: FormFieldProps) {
  const theme = useTheme();

  return (
    <View style={{ flex: 1 }}>
      {label ? (
        <Text style={{ color: theme.text.primary }}>{label}</Text>
      ) : null}
      <TextInput
        {...inputProps}
        ref={ref}
        placeholderTextColor={theme.text.secondary}
        style={{
          borderRadius: 10,
          borderWidth: 1,
          borderColor: error ? theme.text.danger : theme.text.primary,
          color: theme.text.primary,
          minHeight: 48,
          minWidth: 50,
          paddingHorizontal: 12,
        }}
      />
      {error ? <Text style={{ color: theme.text.danger }}>{error}</Text> : null}
    </View>
  );
}
