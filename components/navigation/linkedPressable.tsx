import { Link } from "expo-router";
import { Pressable, Text, View } from "react-native";

interface LinkProps {
  title: string;
  width: string;
  path: string;
  id: number;
}

export const LinkedPressable = ({ title, width, path, id }: LinkProps) => {
  return (
    <View className={`${width} justify-center bg-slate-50 rounded-md px-2`}>
      <Link
        href={{
          pathname: path,
          params: { id: id },
        }}
        asChild
      >
        <Pressable className="bg-blue-500 rounded-md m-2 h-4/5 justify-center">
          <Text className="text-center text-2xl text-white">{title}</Text>
        </Pressable>
      </Link>
    </View>
  );
};
