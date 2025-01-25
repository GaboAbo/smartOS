import AxiosInstance from "./axiosInstance";

export interface Order {
  id?: number;
  client_name: string;
  status: string;
}

export interface Protocol {
  id: number;
  device_model: string;
  device_serial: string;
  status: string;
}

export interface DetailedOrder extends Order {
  maintenance_protocols?: Protocol[];
}

export const fetchAllOrders = async (): Promise<Order[]> => {
  const response = await AxiosInstance.get<Order | Order[]>(`device/order`);
  const data = response.data;
  return Array.isArray(data) ? data : [data];
};

export const fetchOrderById = async (id: number): Promise<DetailedOrder> => {
  const response = await AxiosInstance.get<DetailedOrder>(
    `device/order/${id}/`,
  );
  return response.data;
};

export const updateOrder = async (
  id: number,
  orderData: Order,
): Promise<Order> => {
  const response = await AxiosInstance.put<Order>(
    `device/order/${id}/`,
    orderData,
  );
  return response.data;
};
