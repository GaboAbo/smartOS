import { Alert, Pressable, Text, View } from "react-native";
import { Order, updateOrder } from "@/src/api/orderService";
import { router } from "expo-router";

interface SubmitProps {
  id: number;
  order: Order;
  style: string;
}

export const SubmitPressable = ({ id, order, style }: SubmitProps) => {
  const handleSubmit = () => {
    updateOrder(id, { client_name: order.client_name, status: order.status });
    Alert.alert("", "Orden guardada exitosamente!", [], {
      cancelable: true,
    });
    router.dismiss(1);
  };
  return (
    <View
      className={`${style} sticky justify-center bg-slate-50 rounded-md h-16`}
    >
      <Pressable
        onPress={handleSubmit}
        className="bg-blue-500 w-full rounded-md my-1 h-full justify-center"
      >
        <Text className="text-center text-2xl text-white">Guardar Orden</Text>
      </Pressable>
    </View>
  );
};
