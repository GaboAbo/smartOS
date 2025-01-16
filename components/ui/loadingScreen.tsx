import { ActivityIndicator, Text, View } from "react-native";

interface Title {
  title: string;
}

export const LoadingScreen = ({ title }: Title) => {
  return (
    <View className="flex justify-center items-center w-full h-full bg-zinc-400">
      <ActivityIndicator size="large" color="#007AFF" />
      <Text className="sm:text-md md:text-xl text-blue-800 text-center font-bold">
        {title}
      </Text>
    </View>
  );
};
