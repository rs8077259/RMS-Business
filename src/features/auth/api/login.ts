import laravelApi from "@/lib/api"


export type loginFormData = {
  email: string,
  password:string
}

export default async function login(data:loginFormData) {
  return laravelApi.post('/login',data,{withCredentials:true})
}
