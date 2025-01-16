import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";

export const OrderFilter = () => {
  const [scheduled, setScheduled] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [delayed, setDelayed] = useState(false);

  return (
    <View className="w-full flex p-2 my-2 gap-y-2 justify-center bg-zinc-200">
      <View className="justify-center rounded-lg bg-zinc-100">
        <TextInput
          className="border-4 m-2 px-2 border-gray-500 bg-white rounded-md sm:text-sm md:text-xl"
          placeholder="Buscar por ID"
        />
      </View>
      <View className="justify-center rounded-lg bg-zinc-100">
        <TextInput
          className="border-4 m-2 px-2 border-gray-500 bg-white rounded-md sm:text-sm md:text-xl"
          placeholder="Buscar por Cliente"
        />
      </View>
      <View className="p-2 flex flex-row justify-evenly rounded-lg bg-zinc-100">
        <Pressable
          onPress={() => setScheduled(!scheduled)}
          className={`w-40 h-12 rounded-2xl border-4 bg-white ${
            scheduled ? "border-green-500" : "border-gray-500"
          } flex items-center justify-center`}
        >
          <Text className="text-slate-800 text-xl">Programada</Text>
        </Pressable>
        <Pressable
          onPress={() => setCompleted(!completed)}
          className={`w-40 h-12 rounded-2xl border-4 bg-white ${
            completed ? "border-green-500" : "border-gray-500"
          } flex items-center justify-center`}
        >
          <Text className="text-slate-800 text-xl">Completada</Text>
        </Pressable>
        <Pressable
          onPress={() => setDelayed(!delayed)}
          className={`w-40 h-12 rounded-2xl border-4 bg-white ${
            delayed ? "border-green-500" : "border-gray-500"
          } flex items-center justify-center`}
        >
          <Text className="text-slate-800 text-xl">Atrasada</Text>
        </Pressable>
      </View>
    </View>
  );
};
