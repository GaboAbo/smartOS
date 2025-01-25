import { pressable, text } from "@/src/styles";
import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";

interface Depth {
  title: string;
  addstyle: string;
  depth: number;
}

export const BackPressable = ({ title, addstyle, depth = 1 }: Depth) => {
  return (
    <View className={`bottom-0 ${addstyle} h-16 justify-center mt-2`}>
      <Pressable
        onPress={() => router.dismiss(depth)}
        className={pressable.back}
      >
        <Text className={text.pressable}>{title}</Text>
      </Pressable>
    </View>
  );
};
