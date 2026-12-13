import { useTheme } from "@/hooks/useTheme";
import { Ref } from "react";
import {
  Text,
  TextInput,
  TextInputInstance,
  TextInputProps,
  View,
} from "react-native";

type FormFieldProps = TextInputProps & {
  label: string;
  error?: string;
  ref?: Ref<TextInputInstance>;
};

export default function FormField({
  label,
  error,
  ref,
  ...inputProps
}: FormFieldProps) {
  const theme = useTheme();

  return (
    <View>
      <Text style={{ color: theme.text.primary }}>{label}</Text>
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
          paddingHorizontal: 12,
        }}
      />
      {error ? <Text style={{ color: theme.text.danger }}>{error}</Text> : null}
        
        
    </View>
  );
}
