import { DimensionValue, Text, View } from "react-native";

type TableCellProps = {
  cell: string;
  w: DimensionValue;
};

export default function TableCell({ cell, w }: TableCellProps) {
  return (
    <View style={{ width: w }} className={`${w} p-1 justify-center`}>
      <Text className="text-center text-lg">{cell}</Text>
    </View>
  );
}
