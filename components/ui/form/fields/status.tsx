import React, { memo } from "react";
import { Picker } from "@react-native-picker/picker";
import { Text, View } from "react-native";
import { container } from "@/src/styles";

interface DeviceStatusProps {
  value: string;
  onValueChange: (newValue: string) => void;
}

const DeviceStatus = memo(({ value, onValueChange }: DeviceStatusProps) => {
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
            style={{}}
            selectedValue={value}
            onValueChange={onValueChange}
            mode="dropdown"
          >
            <Picker.Item
              style={{ fontSize: 20 }}
              label="Sin revisar"
              value="SR"
            />
            <Picker.Item
              style={{ fontSize: 20 }}
              label="Operativo sin observaciones"
              value="OPSO"
            />
            <Picker.Item
              style={{ fontSize: 20 }}
              label="Operativo con observaciones"
              value="OPCO"
            />
            <Picker.Item
              style={{ fontSize: 20 }}
              label="Equipo pendiente"
              value="EPEN"
            />
            <Picker.Item
              style={{ fontSize: 20 }}
              label="Equipo en servicio tecnico"
              value="SSTT"
            />
            <Picker.Item
              style={{ fontSize: 20 }}
              label="Equipo reportado de baja"
              value="ERBJ"
            />
            <Picker.Item
              style={{ fontSize: 20 }}
              label="Equipo no disponible"
              value="ENDB"
            />
          </Picker>
        </View>
      </View>
    </View>
  );
});

DeviceStatus.displayName = "DeviceStatus";

export default DeviceStatus;
