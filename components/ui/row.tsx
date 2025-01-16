import { View } from "react-native";
import { Cell } from "./cell";
import { LinkedPressable } from "../navigation/linkedPressable";
import { Protocol } from "@/src/api/orderService";

interface RowProps {
  item: Protocol;
  path: string;
}

export const Row = ({ item, path }: RowProps) => {
  return (
    <View className="flex justify-around w-full h-20 bg-zinc-100 border-4 border-slate-500 rounded-sm flex-row py-2 my-1">
      <Cell title={false} width="w-[25%]" label={item.device_model} />
      <Cell title={false} width="w-[30%]" label={item.device_serial} />
      <Cell title={false} width="w-[15%]" label={item.status} />
      <LinkedPressable
        title="Ejecutar"
        width="w-[25%]"
        path={path}
        id={item.id}
      />
    </View>
  );
};
