import type { Trademark } from "./restaurant"

export type Franchise = {
  id: string
  name?: string | null
  email?: string | null
  phno?: string | null
  trademark?: Trademark | null
  permissions: string[],
  roles: string[],
  address:{building:string,locality:string,city:string,district:{state:string,district:string}}
}
