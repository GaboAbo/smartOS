import { Text, View } from "react-native";

interface HeaderProps {
  text: string;
  title: boolean;
}

export const Header = ({ text, title = false }: HeaderProps) => {
  const size = title ? "sm:text-2xl md:text-3xl" : "sm:text-xl md:text-2xl";

  return (
    <View className="flex justify-center items-center w-full my-2 h-[54] bg-zinc-50 rounded-md">
      <Text className={`${size} text-center font-bold text-slate-800`}>
        {text}
      </Text>
    </View>
  );
};
