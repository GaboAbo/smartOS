import { View } from "react-native";
import { Cell } from "../cell";

export const DeviceLabels = () => {
  return (
    <View className="w-full flex-row p-1 px-2 h-20">
      <Cell title width="w-3/12" label="Modelo" />
      <Cell title width="w-4/12" label="Serie" />
      <Cell title width="w-2/12" label="Estado" />
      <Cell title width="w-3/12" label="Acciones" />
    </View>
  );
};
