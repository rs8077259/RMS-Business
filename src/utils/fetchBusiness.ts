import laravelAuthApi from "@/lib/authApi";
import { useBusinessStore } from "@/store/businessStore";
import type { Business } from "@/types/business";

export async function fetchBusiness() {
  try {
    const response = await laravelAuthApi('/business/')
    if (response.data) {
      const data = response.data as Business
      useBusinessStore.getState().setBusiness(data)
      return true
    }
  }
  catch (e) {
    console.log(e)
    return false
  }
  return false
}
