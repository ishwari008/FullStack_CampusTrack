import axios from "axios";

const API = axios.create({
  baseURL: "https://fullstackcampustrack-backend.vercel.app",
});

export default API;