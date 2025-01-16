import { View } from "react-native";
import { Order } from "@/src/api/orderService";
import { LinkedPressable } from "@/components/navigation/linkedPressable";
import { Cell } from "../cell";

interface RowProps {
  item: Order;
  path: string;
}

export const ClientRow = ({ item, path }: RowProps) => {
  return (
    <View className="flex flex-row justify-center w-full h-20 bg-zinc-200 p-2">
      <Cell title={false} width="w-1/12" label={item.id} />
      <Cell title={false} width="w-5/12" label={item.client_name} />
      <Cell title={false} width="w-3/12" label={item.status} />
      <LinkedPressable
        title="Revisar"
        width="w-3/12"
        path={path}
        id={item.id}
      />
    </View>
  );
};
