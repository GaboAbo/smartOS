import React, { memo } from "react";
import { Picker } from "@react-native-picker/picker";

interface PickerFieldProps {
  value: string;
  onValueChange: (newValue: string) => void;
}

const PickerField = memo(({ value, onValueChange }: PickerFieldProps) => {
  return (
    <Picker
      style={{ height: 60 }}
      selectedValue={value}
      onValueChange={onValueChange}
      mode="dropdown"
    >
      <Picker.Item label="OK" value="OK" />
      <Picker.Item label="No critico" value="NC" />
      <Picker.Item label="Critico" value="CT" />
      <Picker.Item label="No aplica" value="NA" />
    </Picker>
  );
});

PickerField.displayName = "PickerField";

export default PickerField;
