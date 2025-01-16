import { useCallback, useEffect, useState } from "react";
import { FlatList, RefreshControl, View } from "react-native";

import { fetchAllOrders, Order } from "@/src/api/orderService";

import { LoadingScreen } from "@/components/ui/loadingScreen";
import { OrderFilter } from "@/components/ui/filter/orderFilter";
import { ClientRow } from "@/components/ui/client/clientRow";
import { ClientLabels } from "@/components/ui/client/clientLabels";
import { Header } from "@/components/ui/header";

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadOrders = async () => {
    try {
      const data = await fetchAllOrders();
      setOrders(data);
    } catch (error) {
      console.error("An error has ocurred: ", error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadOrders();
    setRefreshing(false);
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const renderItem = useCallback((item: Order) => {
    return <ClientRow item={item} path="/order/[id]" />;
  }, []);

  if (loading) {
    return <LoadingScreen title="Cargando ordenes, por favor espere..." />;
  }

  return (
    <View className="flex justify-center items-center w-full h-full">
      <Header title text="Listado de Ordenes de mantenimiento" />
      <OrderFilter />
      <ClientLabels />
      <FlatList
        data={orders}
        renderItem={({ item }) => renderItem(item)}
        keyExtractor={(item) => item.id.toString()}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
    </View>
  );
}
