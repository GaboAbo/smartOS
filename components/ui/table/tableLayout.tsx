import { FlatList, View } from "react-native";
import TableRow from "./tableRow";

import { OrderInfo } from "@/src/database/helpers/orderQueries";

interface TableLayoutProps {
  data: OrderInfo[];
}

export default function TableLayout({ data }: TableLayoutProps) {
  return (
    <View className="w-auto h-4/5 px-2">
      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <TableRow item={item} />}
      />
    </View>
  );
}
