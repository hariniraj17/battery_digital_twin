import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000",
  timeout: 5000,
});

export const getBattery = async () => {
  const res = await API.get("/battery");
  return res.data;
};

export const getTwin = async () => {
  const res = await API.get("/digital-twin");
  return res.data;
};

export const getPrediction = async () => {
  const res = await API.get("/prediction");
  return res.data;
};

export const getSystem = async () => {
  const res = await API.get("/system");
  return res.data;
};
