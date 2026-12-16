import { useRestaurantStore } from "@/store/restaurantStore";
import { useUserStore } from "@/store/userStore";
import fetchUserFromServer from "../utils/fetchUser";
import { useFranchiseStore } from "@/store/franchiseStore";

export default async function hasPermission(permissions: string[]) {
  if (!useUserStore.getState().user) {
    await fetchUserFromServer()
  }
  let permission:string|undefined
  for (permission of permissions) {
    console.log(useUserStore.getState().user);
    if (!useUserStore.getState().user?.permissions.includes(permission))
      return false
  }
  return true
}
export function hasContextPermission(permissions: string[],context='res') {
  let permission:string|undefined
  for (permission of permissions) {
    if (context === 'res') {
      if (!useRestaurantStore.getState().restaurant?.permissions.includes(permission)) {
        return false
      }
    }
    else {
        if (!useFranchiseStore.getState().franchise?.permissions.includes(permission)) {
          return false
        }
      }
  }
  return true
}
