import axios from "axios";

const api = axios.create({
  baseURL:
    typeof window !== "undefined"
      ? process.env.NEXT_PUBLIC_BASE_URL
      : process.env.NEXT_PUBLIC_BASE_URL, // fallback safe for SSR
  withCredentials: true,
});

export default api;
