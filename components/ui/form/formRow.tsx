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
        <View className="w-full h-[50] flex-row justify-evenly py-[2]">
          <View className="w-[56%] h-[46] justify-center bg-slate-50 rounded-md">
            <Text className="sm:text-sm md:text-xl text-slate-800 font-bold pl-2">
              {label}
            </Text>
          </View>
          <View className="w-[40%] h-[46] bg-slate-50 rounded-md justify-center">
            {renderField}
          </View>
        </View>
      );
    }
  },
);

FormRow.displayName = "FormRow";
