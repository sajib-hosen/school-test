import axios from "axios";
import { store } from "../redux/store/store";
import { DEFAULT_SERVER_URL } from "../utils/constents";

const $api = axios.create({
  baseURL: process.env.SERVER_BASE_URL || DEFAULT_SERVER_URL, // Replace with your backend URL
  // baseURL: process.env.SERVER_BASE_URL || "http://localhost:5000", // Replace with your backend URL
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

$api.interceptors.request.use((config) => {
  const token = store.getState().auth.token;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default $api;
