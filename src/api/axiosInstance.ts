import axios from "axios";

/**
 * 192.168.50.120
 * 172.25.96.1
 * 172.25.99.2
 *  */

const AxiosInstance = axios.create({
  baseURL: "http://192.168.50.120:8000/api/",
  timeout: 10000,
});

export default AxiosInstance;
