import { pressable, text } from "@/src/styles";
import { Pressable, Text, View } from "react-native";

interface NavPressableProps {
  title: string;
  onPress: () => void;
  disabled: boolean;
  addstyle: string;
}

export const NavPressable = ({
  title,
  onPress,
  disabled,
  addstyle,
}: NavPressableProps) => {
  return (
    <View className={`h-16 my-2 ${addstyle}`}>
      <Pressable
        className={pressable.filter}
        onPress={onPress}
        disabled={disabled}
      >
        <Text className={text.pressable}>{title}</Text>
      </Pressable>
    </View>
  );
};
