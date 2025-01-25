import { container, text } from "@/src/styles";
import { Text, View } from "react-native";
import { BackPressable } from "../navigation/backPressable";

export const ErrorScreen = ({ msg }: { msg: string | null }) => {
  return (
    <View className={container.full}>
      <Text className={text.red}>{msg}</Text>
      <BackPressable title="Atras" addstyle="w-[80%]" depth={1} />
    </View>
  );
};
