import { useMemo } from "react";
import { View } from "react-native";
import { DeviceRow } from "./deviceRow";
import { container } from "@/src/styles";

export interface DeviceData {
  part_number: string;
  serial_number: string;
}

export const DeviceCard = ({ part_number, serial_number }: DeviceData) => {
  const deviceInfo = useMemo(() => {
    return (
      <View className={`${container.card} bg-zinc-400`}>
        <DeviceRow label="Modelo" value={part_number} />
        <DeviceRow label="Serie" value={serial_number} />
      </View>
    );
  }, [part_number, serial_number]);

  return deviceInfo;
};
