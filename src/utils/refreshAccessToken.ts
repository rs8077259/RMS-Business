import laravelApi from "@/lib/api";
import { useUserStore } from "@/store/userStore";
type access_token = {
  access_token: string,
  access_token_exp:number
}
export default async function refreshToken() {
  try{
    const response = await laravelApi.get<access_token>('refresh')
    localStorage.setItem('access_token_exp', (response.data.access_token_exp*1000 as unknown) as string);
    return true
  }
  catch {
    useUserStore.getState().setUser(null); //remove user from axios data store
    return false
  }


}
