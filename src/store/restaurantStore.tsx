import { create } from "zustand"

export type RestaurantType = {
  id: string,
  name?: string | null,
  email?: string | null,
  phno?: string | null,
  trademark?: string | null,
  address_id?: string | null,
  licence_id?: string | null,
  franchise_id?:string|null,
  permissions:string[]
}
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
