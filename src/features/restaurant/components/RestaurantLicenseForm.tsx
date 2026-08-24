import Loader from "@/components/Loader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import laravelAuthApi from "@/lib/authApi";
import fetchRestaurant from "@/middleware/fetchrestaurant";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { toast } from "sonner";
type LicenseForm = {
  'fssai': string,
  'gst':string
}
export default function RestaurantLicenseForm() {
  const navigate = useNavigate()
  async function submit(data: LicenseForm) {
    setSubitting(true);
    if (localStorage.getItem('context') !== 'res') {
      throw Error('context don\'t match to restaurant ')
    }
    data.gst = data.gst.toUpperCase()
    laravelAuthApi.post(`/restaurant/${localStorage.getItem('context_id')}/license`, data).then(response => {
      if (response.status === 200){
        toast('license registered', { description: "we got you license, and will be processed soon" })
        if(localStorage.getItem('context_id')){
          fetchRestaurant(localStorage.getItem('context_id')!, true).then(()=>{navigate('../timing')})
        }

      }
    })
    setSubitting(false)
  }
  const { register, handleSubmit, formState: { errors } } = useForm<LicenseForm>({
    defaultValues: {
      fssai: '',
      gst:''
    }
  });
  const [submitting, setSubitting] = useState(false);

  return (
    <Card className="md:max-w-[30%] min-h-90 m-auto my-7 p-2 min-w-100 ">
      <CardHeader>

        <CardTitle>Basic Detail!</CardTitle>

        <CardDescription>
           Fill the form to get started
        </CardDescription>

      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(submit)} id="registration-form">

          <Field>


            <FieldLabel htmlFor="fssai_license">FSSAI LICENSE:</FieldLabel>
            <Input
              autoComplete="off"
              id="fssai_license"
              placeholder="12319678901234"
              type="number" {
              ...register('fssai', { required: "fssai can't be empty",minLength:{value:14,message:"must be of length 14"},maxLength:{value:14,message:"must be fo length 14"} })}
                />
                <FieldDescription>
                  {errors.fssai?.message}
                </FieldDescription>
          </Field>
          <Field>


            <FieldLabel htmlFor="gst">GST Registration:</FieldLabel>
                <Input autoCapitalize='on' autoComplete="off"
              id="gst"
              placeholder="02DUISP7872L85Z5"
              type="text" {
              ...register('gst', { required: "gst can't be empty",minLength:{value:15,message:"must be of lenght 15"},maxLength:{value:15,message:"must be of lenght 15"} })}
                />
                <FieldDescription>
                  {errors.gst?.message}
                </FieldDescription>
          </Field>
        </form>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Loader show={submitting} displayText="uploading your license">
          <Button type="submit" className="w-full" form="registration-form" variant={'outline'} >
          register my restaurant
          </Button>
        </Loader>

      </CardFooter>
    </Card>
  )
}
