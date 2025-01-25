import { Text, View } from "react-native";

interface CellProps {
  label?: string | number;
  width: string;
  title: boolean;
}

export const Cell = ({ label, width, title = false }: CellProps) => {
  const size = title
    ? "sm:text-xl md:text-2xl font-bold"
    : "sm:text-md md:text-xl";

  return (
    <View
      className={`${width} flex justify-center items-center h-full bg-zinc-50 rounded-md`}
    >
      <Text className={`${size} text-center text-slate-800`}>{label}</Text>
    </View>
  );
};
