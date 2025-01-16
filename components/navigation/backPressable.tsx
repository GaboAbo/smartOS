import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";

interface Depth {
  title: string;
  style: string;
  depth: number;
}

export const BackPressable = ({ title, style, depth = 1 }: Depth) => {
  return (
    <View className={`bottom-0 ${style} h-16 justify-center mt-2`}>
      <Pressable
        onPress={() => router.dismiss(depth)}
        className="bg-amber-500 rounded-md h-full justify-center"
      >
        <Text className="text-center text-2xl text-white">{title}</Text>
      </Pressable>
    </View>
  );
};
