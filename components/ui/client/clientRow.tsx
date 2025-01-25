import { View } from "react-native";

import { Order } from "@/src/api/orderService";
import { LinkedPressable } from "@/components/navigation/linkedPressable";

import { Cell } from "../cell";

import { Route } from "expo-router";

interface RowProps {
  item: Order;
  path: Route;
}

export const ClientRow = ({ item, path }: RowProps) => {
  return (
    <View className="flex flex-row justify-around w-full h-20 bg-zinc-200 p-2">
      <Cell title={false} width="w-[6%]" label={item.id} />
      <Cell title={false} width="w-[40%]" label={item.client_name} />
      <Cell title={false} width="w-[25%]" label={item.status} />
      <LinkedPressable
        title="Revisar"
        width="w-[25%]"
        path={path}
        id={item.id}
      />
    </View>
  );
};
