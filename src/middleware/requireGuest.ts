import { useUserStore } from "@/store/userStore";
import { redirect } from "react-router";
import fetchUserFromServer from "./fetchUser";

export default async function requireGuest() {
  if(!useUserStore.getState().user)
    await fetchUserFromServer()
  const user = useUserStore.getState()
  if (user?.user) {
    throw redirect('/dashboard/create')
  }
  return null
}
