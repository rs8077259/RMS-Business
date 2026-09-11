import type { Business } from "@/types/business"
import { create } from "zustand"

type BusinessStoreType={
  business: Business | null,
  setBusiness:(newBusiness:Business|null)=>void
}
export const useBusinessStore = create<BusinessStoreType>(set => ({
  business: null,
  setBusiness:(newBusiness)=>set({business:newBusiness})

}))
