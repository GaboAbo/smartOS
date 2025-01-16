import { View } from "react-native";
import { Cell } from "../cell";

export const ClientLabels = () => {
  return (
    <View id="device_labels" className="w-full flex-row p-2 h-20">
      <Cell title width="w-1/12" label="ID" />
      <Cell title width="w-5/12" label="Cliente" />
      <Cell title width="w-3/12" label="Estado" />
      <Cell title width="w-3/12" label="Acciones" />
    </View>
  );
};
