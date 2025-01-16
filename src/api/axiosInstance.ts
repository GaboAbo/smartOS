import axios from "axios";

const AxiosInstance = axios.create({
  baseURL: "http://192.168.50.120:8000/api/",
  timeout: 10000,
});

export default AxiosInstance;
