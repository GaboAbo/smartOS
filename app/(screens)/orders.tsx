import { useCallback, useEffect, useState } from "react";
import { FlatList, RefreshControl, Text, View } from "react-native";

import { fetchAllOrders, Order } from "@/src/api/orderService";

import { LoadingScreen } from "@/components/ui/loadingScreen";
import { OrderFilter } from "@/components/ui/filter/orderFilter";
import { ClientRow } from "@/components/ui/client/clientRow";
import { ClientLabels } from "@/components/ui/client/clientLabels";
import { Header } from "@/components/ui/header";
import { ErrorScreen } from "@/components/ui/error";
import { text } from "@/src/styles";

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const loadOrders = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchAllOrders();
      setOrders(data);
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
  }, []);

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  const onRefresh = async () => {
    if (refreshing) return;
    setRefreshing(true);
    await loadOrders();
    setRefreshing(false);
  };

  const renderItem = useCallback(({ item }: { item: Order | undefined }) => {
    if (!item) {
      return null;
    }
    return <ClientRow item={item} path="/order/[id]" />;
  }, []);

  if (loading) {
    return <LoadingScreen title="Cargando ordenes, por favor espere..." />;
  }

  if (error) {
    return <ErrorScreen msg={error} />;
  }

  if (orders.length === 0) {
    return (
      <View className="flex justify-center items-center w-full h-full">
        <Text className={text.information}>
          Actualmente no hay Ordenes asignadas
        </Text>
      </View>
    );
  }

  return (
    <View className="flex justify-center items-center w-full h-full">
      <Header title text="Listado de Ordenes de mantenimiento" />
      <OrderFilter />
      <ClientLabels />
      <FlatList
        data={orders}
        renderItem={renderItem}
        keyExtractor={(item) => `${item?.id ?? "No-id"}`}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
    </View>
  );
}
