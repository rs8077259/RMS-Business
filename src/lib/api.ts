
import axios from "axios"

const laravelApi = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
  headers: {
    Accept:"Application/json"
  }
})


export default laravelApi;
