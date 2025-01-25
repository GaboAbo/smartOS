import React, { memo } from "react";
import { Pressable, Text, View } from "react-native";

interface BooleanFieldProps {
  value: boolean;
  onValueChange: (newValue: boolean) => void;
}

const BooleanField = memo(({ value, onValueChange }: BooleanFieldProps) => {
  return (
    <View className="w-[100%] flex flex-col items-center">
      <Pressable
        onPress={() => onValueChange(!value)}
        className={`w-full h-[44] rounded-sm border-2 flex items-center justify-center ${
          value ? "bg-red-500 border-red-500" : "bg-white border-gray-300"
        }`}
      >
        {value && value ? (
          <Text className="text-white text-3xl font-bold">✗</Text>
        ) : (
          <Text className="text-xl text-zinc-500">
            Seleccione para marcar defecto
          </Text>
        )}
      </Pressable>
    </View>
  );
});

BooleanField.displayName = "BooleanField";

export default BooleanField;
