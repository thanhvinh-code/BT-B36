import axios from "axios";
import { keysLocalStorage, localStorageUtil } from "../util/localStorage";

const BASE_URL = "https://movienew.cybersoft.edu.vn/api";

export const axiosCustom = axios.create({
  baseURL: BASE_URL,
  headers: {
    TokenCybersoft:
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0ZW5Mb3AiOiJCb3RjYW1wIiwiaGFuSGFuZExhbSI6IkJjODUiLCJIZXRGaXNrIjoiMDQtMDgtMjAyNSIsIk5nYXkiOiJUVCIsIk5hdGhAYm9vdGNhbXAuZWR1LnZuIjoiZmFuLXNyaSIsIkR1bmdjYXkiOiJGYW4gU1JJIC0gQiBDYW1wIE1vdmllIE5ldyIsIkhldEZpc2tIaXN0b3J5IjoiMi8xMS8yMDI0IiwiZXhww6F5IjoxNzc1MTUyODAwfQ.nWTdDrnG6ew_ZQC1Qs2JRbFfYRi3jRjLpK7U3uNYfwc",
  },
});

// attach Authorization if user logged in
axiosCustom.interceptors.request.use((config) => {
  const info = localStorageUtil.get(keysLocalStorage.INFO_USER);
  if (info?.accessToken) {
    config.headers.Authorization = "Bearer " + info.accessToken;
  }
  return config;
});

export default axiosCustom;
