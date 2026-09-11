import { useUserStore } from "@/store/userStore"
import fetchUserFromServer from "./fetchUser"

export default async function auth() {
  if(!useUserStore.getState().user)
    await fetchUserFromServer()
  const user = useUserStore.getState()
  if (user?.user)
    return true
  return false
}
