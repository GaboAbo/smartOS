import { Pressable, Text, View } from "react-native";

import { Link, Route } from "expo-router";

import { pressable, text } from "@/src/styles";

interface LinkProps {
  title: string;
  width: string;
  path: Route;
  id?: number;
}

export const LinkedPressable = ({ title, width, path, id = 0 }: LinkProps) => {
  return (
    <View className={`${width} justify-center`}>
      <Link
        href={{
          pathname: path,
          params: { id: id },
        }}
        asChild
      >
        <Pressable className={pressable.linked}>
          <Text className={text.pressable}>{title}</Text>
        </Pressable>
      </Link>
    </View>
  );
};
