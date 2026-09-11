type TasteCategories = {
  taste: string,
  value:string
}
export type FoodImages = {
  id: string,
  url: string,
}
export type Food = {
  id:string,
  name: string,
  price: number,
  cooking_time: number,
  images?:FoodImages[],
  food_type: {
    type:string
  },
  meal_type: {
    type:string
  },
  taste_categories?: TasteCategories[],

}
