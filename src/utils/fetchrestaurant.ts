import laravelAuthApi from "@/lib/authApi";
import { useRestaurantStore } from "@/store/restaurantStore";

export default async function fetchRestaurant(id?: string, refresh: boolean = false) {
  if (!id) {
    id = localStorage.getItem('context_id')||undefined
    if (!id) {
      throw new Error("context id not given in fetchRestaurant require id")
    }
  }
  if(!refresh)
    if (useRestaurantStore.getState().restaurant?.id === id)
      return true
  try {
    const response = await laravelAuthApi.get(`/restaurant/${id}`)
    if (response.status === 200) {
      useRestaurantStore.getState().setRestaurant(response.data)
      localStorage.setItem('context_id', response.data.id);
      localStorage.setItem('context', 'res')
      return true
    }
    else {
      useRestaurantStore.getState().setRestaurant(null);
      return false
    }
  }
  catch {
    useRestaurantStore.getState().setRestaurant(null);
    return false
  }
}
