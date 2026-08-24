import type { FileWithPreview } from "@/hooks/use-file-upload"
import laravelAuthApi from "@/lib/authApi"

export type restaurantForm = {
  name: string,
  phno: string,
  email: string,
  trademark:FileWithPreview|null
}
export default async function registerResturantForm(form: restaurantForm) {
  const formdata = new FormData()
  formdata.append('name', form.name)
  formdata.append('phno', form.phno)
  formdata.append('email', form.email)
  if (form.trademark) {
    formdata.append('trademark', form.trademark.file as File,form.trademark.file.name)
  }

  return laravelAuthApi.post('/restaurant/register',formdata)
}
