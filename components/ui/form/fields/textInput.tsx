import { text_input } from "@/src/styles";
import React, { memo } from "react";
import { TextInput } from "react-native";

interface TextInputFieldProps {
  value: string;
  onValueChange: (newValue: string) => void;
}

const TextInputField = memo(({ value, onValueChange }: TextInputFieldProps) => {
  return (
    <TextInput
      className={text_input.basic}
      value={value}
      onChangeText={onValueChange}
    />
  );
});

TextInputField.displayName = "TextInputField";

export default TextInputField;
