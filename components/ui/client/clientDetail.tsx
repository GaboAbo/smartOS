import { container, header, text } from "@/src/styles";
import { Text, View } from "react-native";

type ClientDetailProps = {
  label: string;
  value: string;
};

export const ClientDetail = ({ label, value }: ClientDetailProps) => {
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
