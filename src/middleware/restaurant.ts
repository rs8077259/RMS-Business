import { useRestaurantStore } from "@/store/restaurantStore";
import type{ RestaurantType } from "@/types/restaurant";
import fetchRestaurant from "@/utils/fetchrestaurant";
import { createContext, data, type Params, type RouterContextProvider } from "react-router";

export const restaurantContext = createContext<RestaurantType|null>()
export default function restaurant({ params, context }: { params: Params<string>, context: Readonly<RouterContextProvider> }) {
  const restauantId = params.id
  let restaurant = useRestaurantStore.getState().restaurant;
  if (!restaurant?.id) {
    fetchRestaurant(restauantId, true)
    restaurant = useRestaurantStore.getState().restaurant
    context.set(restaurantContext, restaurant)
  }
  if (restaurant?.id === restauantId) {
    return
  }
  else {
    throw data({message:"can't find restaurnat"},{status:404})
  }
}
