import { memo, useMemo } from "react";
import { Text, View } from "react-native";

import BooleanField from "./fields/boolean";
import PickerField from "./fields/picker";
import TextInputField from "./fields/textInput";
import NumericInputField from "./fields/numeric";
import DeviceStatus from "./fields/status";

interface FormRowProps {
  label: string;
  field: string;
  value: string | number | boolean;
  onValueChange: (newValue: string | number | boolean) => void;
}

export const FormRow = memo(
  ({ label, field, value, onValueChange }: FormRowProps) => {
    const renderField = useMemo(() => {
      switch (field) {
        case "picker":
          return (
            <PickerField value={String(value)} onValueChange={onValueChange} />
          );
        case "status":
          return (
            <DeviceStatus value={String(value)} onValueChange={onValueChange} />
          );
        case "text":
          return (
            <TextInputField
              value={String(value)}
              onValueChange={(text) => onValueChange(text)}
            />
          );
        case "location":
          return (
            <TextInputField
              value={String(value)}
              onValueChange={(text) => onValueChange(text)}
            />
          );
        case "number":
          return (
            <NumericInputField
              value={String(value)}
              onValueChange={(text) => onValueChange(Number(text))}
            />
          );
        case "boolean":
          return <BooleanField value={!!value} onValueChange={onValueChange} />;
      }
    }, [field, value, onValueChange]);

    if (renderField) {
      return (
        <View className="w-full flex-row p-1 px-2 gap-2 h-[70]">
          <View className="w-7/12 justify-center bg-slate-50 rounded-md px-2">
            <Text className="sm:text-sm md:text-xl text-blue-500">{label}</Text>
          </View>
          <View className="w-5/12 bg-slate-50 rounded-md justify-center p-2">
            {renderField}
          </View>
        </View>
      );
    }
  },
);

FormRow.displayName = "FormRow";
