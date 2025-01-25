import { Alert, Pressable, Text, View } from "react-native";
import { Order, updateOrder } from "@/src/api/orderService";
import { router } from "expo-router";
import { pressable, text } from "@/src/styles";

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
      <Pressable onPress={handleSubmit} className={pressable.submit}>
        <Text className={text.pressable}>Guardar Orden</Text>
      </Pressable>
    </View>
  );
};
