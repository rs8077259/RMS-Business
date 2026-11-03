import type { Franchise } from "./franchise"
import type { RestaurantType } from "./restaurant"
export type Business = {
  restaurants?: RestaurantType[],
  franchises?: Franchise[],
  total:number
}
