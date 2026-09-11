import Loader from "@/components/loader-ui/Loader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import laravelAuthApi from "@/lib/authApi";
import fetchRestaurant from "@/utils/fetchrestaurant";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router";
import { toast } from "sonner";
type LicenseForm = {
  'fssai': string,
  'gst':string
}
export default function RestaurantLicenseForm() {
  const params = useParams<{ id: string }>()
  const navigate = useNavigate()
  async function submit(data: LicenseForm) {
    setSubitting(true);
    data.gst = data.gst.toUpperCase()
    laravelAuthApi.post(`/restaurant/${params.id}/license`, data).then(response => {
      if (response.status === 200){
        toast('license registered', { description: "we got you license, and will be processed soon" })
        if(params.id){
          fetchRestaurant(params.id, true).then(()=>{navigate(`../timing`)})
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
    <Card className="md:max-w-[30%] min-h-90 m-auto my-7 p-2 min-w-100 bg-background ring-0 ">
      <CardHeader>
        <CardTitle className="text-3xl font-bold">You'r Business License</CardTitle>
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
        <Loader show={submitting}>
          <Button type="submit" className="w-full" form="registration-form">
            submit license
          </Button>
        </Loader>

      </CardFooter>
    </Card>
  )
}
