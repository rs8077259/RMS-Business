import laravelApi from "@/lib/api";

export type RegisterFormData = {
  name: string,
  email: string,
  password: string,
  phno:string
}

export default async function send_register(data: RegisterFormData) {
  const formData = new FormData();
  formData.append('name', data?.name)
  formData.append('email', data?.email)
  formData.append('password', data?.password)
  formData.append('phno', data?.phno)
  return  laravelApi.post('/register', formData);
}
