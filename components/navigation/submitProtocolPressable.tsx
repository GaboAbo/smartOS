import { Alert, Pressable, Text, View } from "react-native";
import {
  MaintenanceProtocol,
  DeviceInfo,
  updateProtocol,
} from "@/src/api/protocolService";
import { router } from "expo-router";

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
      <Pressable
        onPress={handleSubmit}
        className="bg-blue-500 w-full rounded-md my-1 h-full justify-center"
      >
        <Text className="text-center text-2xl text-white">Guardar</Text>
      </Pressable>
    </View>
  );
};
