import React, { memo } from "react";
import { Picker } from "@react-native-picker/picker";
import { Text, View } from "react-native";
import { container } from "@/src/styles";

interface PickerProps {
  value: string;
  onValueChange: (newValue: string) => void;
}

const StatusPicker = memo(({ value, onValueChange }: PickerProps) => {
  return (
    <View className={`${container.card} my-0`}>
      <View className={container.row}>
        <View className={`w-[25%] ${container.cell}`}>
          <Text className="text-center font-bold sm:text-md md:text-2xl text-slate-800">
            Estado
          </Text>
        </View>
        <View
          className={`w-[74%] h-full bg-slate-50 rounded-md justify-center`}
        >
          <Picker
            selectedValue={value}
            onValueChange={onValueChange}
            mode="dropdown"
          >
            <Picker.Item
              style={{ fontSize: 20 }}
              label="Programada"
              value="PR"
            />
            <Picker.Item
              style={{ fontSize: 20 }}
              label="Completada"
              value="CT"
            />
            <Picker.Item style={{ fontSize: 20 }} label="Atrasada" value="AT" />
          </Picker>
        </View>
      </View>
    </View>
  );
});

StatusPicker.displayName = "StatusPicker";

export default StatusPicker;
