import laravelAuthApi from "@/lib/authApi";
import { useFranchiseStore } from "@/store/franchiseStore";

export default async function fetchFranchise(id?: string, refresh: boolean = false) {

  if(!refresh)
    if (useFranchiseStore.getState().franchise?.id === id)
      return true
  try {
    const response = await laravelAuthApi.get(`/franchise/${id}`)
    if (response.status === 200) {
      useFranchiseStore.getState().setFranchise(response.data)
      localStorage.setItem('context_id', response.data.id);
      localStorage.setItem('context', 'res')
      return true
    }
    else {
      useFranchiseStore.getState().setFranchise(null);
      return false
    }
  }
  catch {
    useFranchiseStore.getState().setFranchise(null);
    return false
  }
}
