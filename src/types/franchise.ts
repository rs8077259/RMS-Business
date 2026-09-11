import type { Trademark } from "./restaurant"

export type Franchise = {
  id: string
  name?: string | null
  email?: string | null
  phno?: string | null
  trademark?: Trademark | null
  roles: string[]
}
