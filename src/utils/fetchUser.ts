import laravelAuthApi from "@/lib/authApi";
import { useUserStore } from "@/store/userStore";
import type { user } from "@/types/user";
import type { AxiosError, AxiosResponse } from "axios";

async function getUser() {
  return laravelAuthApi.get<user>('user');

}

export default async function fetchUserFromServer() {
  if (useUserStore.getState()?.user)
    return
  let res:AxiosResponse
  try {
    res = await getUser()
    useUserStore.getState().setUser(res.data)
  }
  catch (error) {
    const err = error as AxiosError
    if (err.response?.status === 404) {
      console.log("running else somewhere")
      useUserStore.getState().setUser(null)
      return
    }
  }


}
