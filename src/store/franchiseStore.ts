import { create } from "zustand"
import type { Franchise } from "@/types/franchise"
type FranchiseStore = {
  franchise: null | Franchise,
  setFranchise :(newFranchise:Franchise|null)=>void,
}
type FranchisesStore = {
  franchiseIds: string[],
  setFranchiseIds:((franchiseIdsList:string[])=>void)
}
export const useFranchiseStore = create<FranchiseStore>(set => ({
  franchise: null,
  setFranchise:(newFranchise)=>set({franchise:newFranchise})

}))

export const useFranchisesStore = create<FranchisesStore>(set => ({
  franchiseIds: [],
  setFranchiseIds : (franchiseIdsList)=>set({franchiseIds:franchiseIdsList})
}))
