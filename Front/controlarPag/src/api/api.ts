
import axios from "axios";

export const api = axios.create({
  baseURL: "https://localhost:7135" // Esse é o localhost da minha api, talvez mude quando vocês todarem
});

export default api;