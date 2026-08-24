import { useUserStore } from "@/store/userStore"
import fetchUserFromServer from "./fetchUser"
import { redirect } from "react-router"

export default async function requireUser() {
  if(!useUserStore.getState().user)
    await fetchUserFromServer()
  const user = useUserStore.getState()
  if (!user?.user) {
    throw redirect('/login')
  }
  return null
}
