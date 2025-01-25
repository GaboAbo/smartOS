import { View } from "react-native";
import { Cell } from "../cell";

export const ClientLabels = () => {
  return (
    <View id="labels" className="w-full flex-row p-2 h-20 justify-around">
      <Cell title width="w-[6%]" label="ID" />
      <Cell title width="w-[40%]" label="Cliente" />
      <Cell title width="w-[25%]" label="Estado" />
      <Cell title width="w-[25%]" label="Acciones" />
    </View>
  );
};
