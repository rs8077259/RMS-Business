import laravelAuthApi from "@/lib/authApi"

export type RestaurantAddressForm = {
  restaurant_id: string,
  building: string,
  locality: string,
  suburb: string,
  city: string,
  district: string,
  state: string,
  postcode: number,
  lat: number,
  lng:number
}

export default async function  submitRestaurantAddress(form: RestaurantAddressForm) {
  return laravelAuthApi.post(`/restaurant/${form.restaurant_id}/address`, form)
}
