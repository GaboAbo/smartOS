import { container, header, text } from "@/src/styles";
import { Text, View } from "react-native";

type DeviceRowProps = {
  label: string;
  value: string;
};

export const DeviceRow = ({ label, value }: DeviceRowProps) => {
  return (
    <View className={container.row}>
      <View className={`w-[25%] ${container.cell}`}>
        <Text className={header.sub}>{label}</Text>
      </View>
      <View className={`w-[74%] ${container.cell}`}>
        <Text className={text.blue}>{value}</Text>
      </View>
    </View>
  );
};
