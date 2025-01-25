import { View } from "react-native";
import { useEffect, useState } from "react";

import { useLocalSearchParams } from "expo-router";

import { FormLayout } from "@/components/ui/form/formLayout";
import { BackPressable } from "@/components/navigation/backPressable";

import {
  fetchProtocolById,
  MaintenanceProtocol,
  DeviceInfo,
} from "@/src/api/protocolService";
import { LoadingScreen } from "@/components/ui/loadingScreen";
import { DeviceCard } from "@/components/ui/device/deviceCard";
import DeviceStatus from "@/components/ui/form/fields/status";
import Location from "@/components/ui/form/fields/location";
import { Header } from "@/components/ui/header";

const formModules = {
  endoscope: () => import("@/src/forms/endoscope"),
};

export default function Maintenance() {
  const { id } = useLocalSearchParams();

  const [deviceInfo, setDeviceInfo] = useState<DeviceInfo>();
  const [MP, setMP] = useState<MaintenanceProtocol[][]>();
  const [loading, setLoading] = useState(true);

  const protocolModule = async (moduleName: string) => {
    try {
      const module = await formModules[moduleName]();
      return module;
    } catch (error) {
      console.error(error);
    }
  };

  const updateData = (key: string, newValue: string) => {
    setDeviceInfo((prevData) =>
      prevData ? { ...prevData, [key]: newValue } : prevData,
    );
  };

  useEffect(() => {
    let isMounted = true;
    const loadProtocol = async () => {
      setLoading(true);
      try {
        const response = await fetchProtocolById(id);
        if (isMounted) {
          setDeviceInfo(response);
          setMP(response.fields);
        }
      } catch (error) {
        console.error("An error has occurred:", error);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadProtocol();

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (loading) {
    return (
      <LoadingScreen title="Cargando protocolo de mantenimiento, por favor espere..." />
    );
  }

  return (
    <View className="h-full">
      <Header title text="Informacion de equipo" />
      <DeviceCard
        part_number={deviceInfo?.device_model}
        serial_number={deviceInfo?.device_serial}
      />
      <Header title text="Protocolo de inspeccion" />
      <DeviceStatus
        value={deviceInfo?.status || "OPSO"}
        onValueChange={(newValue) => updateData("status", newValue)}
      />
      <Location
        value={deviceInfo?.location}
        onValueChange={(newValue) => updateData("location", newValue)}
      />
      <FormLayout id={id.toString()} deviceInfo={deviceInfo} formData={MP} />
      <BackPressable title="Volver al orden" style="w-full" depth={1} />
    </View>
  );
}
