export type Trademark = {
  trademark?:undefined
}
export type RestaurantType = {
  id: string,
  name?: string | null,
  email?: string | null,
  phno?: string | null,
  trademark?: Trademark,
  permissions: string[],
  roles: string[],
  onboard_completed:boolean
  address:{building:string,locality:string,city:string,district:{state:string,district:string}}
}
