import React, { memo } from "react";
import { Pressable, Text } from "react-native";

interface BooleanFieldProps {
  value: boolean;
  onValueChange: (newValue: boolean) => void;
}

const BooleanField = memo(({ value, onValueChange }: BooleanFieldProps) => {
  return (
    <Pressable
      onPress={() => onValueChange(!value)}
      className={`w-full h-12 rounded-md border-2 ${
        value ? "bg-red-500 border-red-500" : "bg-white border-gray-300"
      } flex items-center justify-center`}
    >
      {value && <Text className="text-white text-3xl font-bold">✗</Text>}
    </Pressable>
  );
});

export default BooleanField;
