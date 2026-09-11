import refreshToken from "@/utils/refreshAccessToken"
import axios, { AxiosError, } from "axios"

const laravelAuthApi = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
  headers: {
    Accept:"Application/json"
  }
})

laravelAuthApi.interceptors.request.use(
  async function (config) {
    const time = (localStorage.getItem('access_token_exp')as unknown) as number
    if ((time - Date.now()) < 1000)
      await refreshToken()
    return config
  },
  function (error) {
    Promise.reject(error)
  }
)
laravelAuthApi.interceptors.response.use(
  null,
  async function (error:AxiosError) {
    if (error.response?.status === 401) {
      if (!await refreshToken()) {
       error.response.status = 404
      }
      else{
        return laravelAuthApi(error.config!)
      }

    }
    return Promise.reject(error)
  }
)

export default laravelAuthApi;
