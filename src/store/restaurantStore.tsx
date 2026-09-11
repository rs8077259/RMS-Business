import { create } from "zustand"
import type { RestaurantType } from "@/types/restaurant"

type RestaurantStore = {
  restaurant: null | RestaurantType,
  setRestaurant :(newResturant:RestaurantType|null)=>void,
}
type RestaurantsStore = {
  restaurantIds: string[],
  setRestaurantIds:((restaurantIdsList:string[])=>void)
}
export const useRestaurantStore = create<RestaurantStore>(set => ({
  restaurant: null,
  setRestaurant:(newRestaurant)=>set({restaurant:newRestaurant})

}))

export const useRestaurantsStore = create<RestaurantsStore>(set => ({
  restaurantIds: [],
  setRestaurantIds : (restaurantIdsList)=>set({restaurantIds:restaurantIdsList})
}))
