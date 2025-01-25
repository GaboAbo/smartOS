import { text_input } from "@/src/styles";
import React, { memo } from "react";
import { TextInput } from "react-native";

interface TextInputFieldProps {
  value: string;
  onValueChange: (newValue: string) => void;
}

const NumericInputField = memo(
  ({ value, onValueChange }: TextInputFieldProps) => {
    return (
      <TextInput
        className={`${text_input.basic} h-[44]`}
        value={value}
        onChangeText={onValueChange}
        keyboardType="numeric"
        placeholder="Ingrese valor"
      />
    );
  },
);

NumericInputField.displayName = "NumericInputField";

export default NumericInputField;
