import { Alert, Pressable, Text, View } from "react-native";
import {
  MaintenanceProtocol,
  DeviceInfo,
  updateProtocol,
} from "@/src/api/protocolService";
import { router } from "expo-router";
import { pressable, text } from "@/src/styles";

interface SubmitProps {
  id: number;
  deviceInfo: DeviceInfo;
  form: MaintenanceProtocol[][];
  style: string;
}

export const SubmitProtocolPressable = ({
  id,
  deviceInfo,
  form,
  style,
}: SubmitProps) => {
  const handleSubmit = () => {
    updateProtocol(id, {
      location: deviceInfo.location,
      status: deviceInfo.status,
      fields: form,
    });
    Alert.alert("", "Protocolo guardado exitosamente!", [], {
      cancelable: true,
    });
    router.dismiss(1);
  };
  return (
    <View
      className={`${style} absolute bottom-0 justify-center bg-slate-50 rounded-md h-16`}
    >
      <Pressable onPress={handleSubmit} className={pressable.submit}>
        <Text className={text.pressable}>Guardar</Text>
      </Pressable>
    </View>
  );
};
