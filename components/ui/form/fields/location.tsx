import { container, text_input } from "@/src/styles";
import React, { memo } from "react";
import { Text, TextInput, View } from "react-native";

interface TextInputFieldProps {
  value: string;
  onValueChange: (newValue: string) => void;
}

const Location = memo(({ value, onValueChange }: TextInputFieldProps) => {
  return (
    <View className={`${container.card} my-0`}>
      <View className={`${container.row} h-[60]`}>
        <View className={`w-[25%] ${container.cell} h-full`}>
          <Text className="text-center font-bold sm:text-md md:text-2xl text-slate-800">
            Ubicacion
          </Text>
        </View>
        <View className={`w-[74%] bg-slate-50 rounded-md justify-center`}>
          <TextInput
            className={`${text_input.basic} px-4 h-[60] border-0`}
            value={value}
            onChangeText={onValueChange}
            placeholder="Ingrese ubicacion de equipo"
          />
        </View>
      </View>
    </View>
  );
});

Location.displayName = "Location";

export default Location;
