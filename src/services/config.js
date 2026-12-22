import axios from "axios";

const BASE_URL = "https://fakestoreapi.com";

export const api = axios.create({ baseURL: BASE_URL });

axios.interceptors.request.use((res) => res.data, (err) => Promise.reject(err))