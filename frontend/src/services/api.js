import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const getUsage = (params = {}) =>
  API.get("/usage", { params });

export const getSummary = (params = {}) =>
  API.get("/usage/summary", { params });

export const getServices = (params = {}) =>
  API.get("/usage/services", { params });

export const getAlerts = () =>
  API.get("/usage/alerts");

export default API;