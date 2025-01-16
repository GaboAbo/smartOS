import AxiosInstance from "./axiosInstance";

export interface DeviceInfo {
  id?: number;
  order?: number;
  device_type?: string;
  device_model?: string;
  device_serial?: string;
  location?: string;
  status?: string;
}

export interface MaintenanceProtocol {
  id: number;
  name: string;
  field: string;
  value: string | number | boolean;
}

export interface DetailedProtocol extends DeviceInfo {
  fields: MaintenanceProtocol[][];
}

export const fetchAllProtocols = async (): Promise<DeviceInfo> => {
  const response = await AxiosInstance.get<DeviceInfo>(`device/protocol`);
  return response.data;
};

export const fetchProtocolById = async (
  id: number,
): Promise<DetailedProtocol> => {
  const response = await AxiosInstance.get<DetailedProtocol>(
    `device/protocol/${id}/`,
  );
  return response.data;
};

export const updateProtocol = async (
  id: number,
  protocolData: DetailedProtocol,
): Promise<DetailedProtocol> => {
  console.log(protocolData.status, protocolData.location);
  const response = await AxiosInstance.put<DetailedProtocol>(
    `device/protocol/${id}/`,
    protocolData,
  );
  return response.data;
};
