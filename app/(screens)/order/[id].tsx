import { useCallback, useEffect, useState } from "react";
import { FlatList, RefreshControl, View } from "react-native";
import { useLocalSearchParams } from "expo-router";

import { BackPressable } from "@/components/navigation/backPressable";
import { NavPressable } from "@/components/navigation/navPressable";
import { SubmitPressable } from "@/components/navigation/submitOrderPressable";

import { Header } from "@/components/ui/header";
import { Row } from "@/components/ui/row";
import { LoadingScreen } from "@/components/ui/loadingScreen";
import { ErrorScreen } from "@/components/ui/error";

import { DeviceFilter } from "@/components/ui/filter/deviceFilter";
import { DeviceLabels } from "@/components/ui/device/deviceLabels";
import { ClientCard } from "@/components/ui/client/clientCard";
import StatusPicker from "@/components/ui/form/statusPicker";

import {
  DetailedOrder,
  fetchOrderById,
  Protocol,
} from "@/src/api/orderService";

export default function SingleOrder() {
  const { id } = useLocalSearchParams();
  const ID = parseInt(Array.isArray(id) ? id[0] : id);

  const [order, setOrder] = useState<DetailedOrder>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const [modalVisible, setModalVisible] = useState(false);
  const openModal = () => setModalVisible(true);
  const closeModal = () => setModalVisible(false);

  const loadOrder = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetchOrderById(ID);
      setOrder(response);
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error("An error has occurred: ", error.message, error.stack);
      } else {
        console.error("An unknown error occurred");
      }
      setError("Ha ocurrido un problema, por favor intente de nuevo.");
    } finally {
      setLoading(false);
    }
  }, [ID]);

  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetchOrderById(ID);
        if (isMounted) {
          setOrder(response);
        }
      } catch (error) {
        console.error("An error has occurred:", error);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, [ID]);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadOrder();
    setRefreshing(false);
  };

  const updateStatus = (newValue: string) => {
    setOrder((prevOrder) =>
      prevOrder ? { ...prevOrder, status: newValue } : prevOrder,
    );
  };

  const renderItem = useCallback((item: Protocol) => {
    return <Row item={item} path="/maintenance/[id]" />;
  }, []);

  if (!id) {
    console.error("No ID found");
    return;
  }

  if (loading) {
    return (
      <LoadingScreen title="Cargando orden de mantenimiento, por favor espere..." />
    );
  }

  if (!order) {
    return <ErrorScreen msg={error} />;
  }

  return (
    <View className="h-full">
      <Header title text={`Orden # ${id}`} />
      <ClientCard client_name={order?.client_name} date="31-05-2024" />
      <StatusPicker
        value={order?.status || "PR"}
        onValueChange={updateStatus}
      />
      <Header title={false} text="Listado de equipos" />
      <DeviceFilter isVisible={modalVisible} onClose={closeModal} />
      <DeviceLabels />
      <FlatList
        data={order.maintenance_protocols}
        renderItem={({ item }) => renderItem(item)}
        keyExtractor={(item) => item.id.toString()}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
      <NavPressable
        addstyle="w-full"
        title="Filtrar Equipos"
        onPress={openModal}
        disabled={false}
      />
      <SubmitPressable
        style="w-full"
        id={ID}
        order={{ client_name: order?.client_name, status: order?.status }}
      />
      <BackPressable title="Volver a Ordenes" addstyle="w-full" depth={1} />
    </View>
  );
}
