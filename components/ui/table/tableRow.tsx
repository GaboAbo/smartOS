import { DimensionValue, Pressable, Text, View } from "react-native";
import { Link } from "expo-router";

import { Order } from "@/src/api/orderService";

import TableCell from "./tableCell";

type TableRowProps = {
  item: Order;
};

export default function TableRow({ item }: TableRowProps) {
  /* w: Dynamic width for table cells */
  const w: DimensionValue = `${100 / (Object.values(item).length + 1)}%`;

  return (
    <View className="h-40 mt-1 mx-2 flex flex-row py-1 justify-between align-middle">
      {Object.values(item).map((cell, index) => (
        <TableCell key={index} cell={cell} w={w} />
      ))}

      <Link
        asChild
        href={{
          pathname: "/[order]",
          params: { order: item.id },
        }}
      >
        <Pressable
          style={{ width: w }}
          className="h-20 my-10 p-1 bg-sky-600 justify-center"
        >
          <Text className="font-medium text-xl text-white text-center">
            Press me
          </Text>
        </Pressable>
      </Link>
    </View>
  );
}
