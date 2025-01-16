import { pressable } from "@/src/styles";
import { Pressable, Text, View } from "react-native";

interface NavPressableProps {
  title: string;
  onPress: () => void;
  disabled: boolean;
  style: string;
}

export const NavPressable = ({
  title,
  onPress,
  disabled,
  style,
}: NavPressableProps) => {
  return (
    <View className={`${style} h-16 my-2`}>
      <Pressable
        className={pressable.filter}
        onPress={onPress}
        disabled={disabled}
      >
        <Text className="text-center text-2xl text-white">{title}</Text>
      </Pressable>
    </View>
  );
};
