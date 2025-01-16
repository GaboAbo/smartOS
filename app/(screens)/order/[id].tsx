import { useLocalSearchParams } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { FlatList, RefreshControl, View } from "react-native";

import { BackPressable } from "@/components/navigation/backPressable";
import { LoadingScreen } from "@/components/ui/loadingScreen";
import { DeviceFilter } from "@/components/ui/filter/deviceFilter";
import {
  DetailedOrder,
  fetchOrderById,
  Protocol,
} from "@/src/api/orderService";
import { Row } from "@/components/ui/row";
import { DeviceLabels } from "@/components/ui/device/deviceLabels";
import { Header } from "@/components/ui/header";
import { ClientCard } from "@/components/ui/client/clientCard";
import { NavPressable } from "@/components/navigation/navPressable";
import { SubmitPressable } from "@/components/navigation/submitOrderPressable";
import StatusPicker from "@/components/ui/form/statusPicker";

export default function SingleOrder() {
  const { id } = useLocalSearchParams();

  const [order, setOrder] = useState<DetailedOrder>();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [modalVisible, setModalVisible] = useState(false);
  const openModal = () => setModalVisible(true);
  const closeModal = () => setModalVisible(false);

  const loadOrder = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetchOrderById(id);
      setOrder(response);
    } catch (error) {
      console.error("An error has occurred:", error);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetchOrderById(id);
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
  }, [id]);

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

  if (loading) {
    return (
      <LoadingScreen title="Cargando orden de mantenimiento, por favor espere..." />
    );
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
        style="w-full"
        title="Filtrar equipos"
        onPress={openModal}
        disabled={false}
      />
      <SubmitPressable
        style="w-full"
        id={parseInt(id)}
        order={{ client_name: order?.client_name, status: order?.status }}
      />
      <BackPressable title="Volver al inicio" style="w-full" depth={1} />
    </View>
  );
}
