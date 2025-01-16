import { useMemo } from "react";
import { View } from "react-native";
import { container } from "@/src/styles";
import { ClientDetail } from "./clientDetail";

interface ClientData {
  client_name: string;
  date: string;
}

export const ClientCard = ({ client_name, date }: ClientData) => {
  const deviceInfo = useMemo(() => {
    return (
      <View className={container.card}>
        <ClientDetail label="Cliente" value={client_name} />
        <ClientDetail label="Fecha" value={date} />
      </View>
    );
  }, [client_name, date]);

  return deviceInfo;
};
