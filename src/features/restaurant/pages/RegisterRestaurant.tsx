import { Button } from "@/components/ui/button";
import { Card, CardContent,CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import type { restaurantForm } from "../api/registerRestaurant";
import registerResturantForm from "../api/registerRestaurant";
import { useNavigate } from "react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Pattern } from "../components/AvtarUpload";
import type { FileWithPreview } from "@/hooks/use-file-upload";
import Loader from "@/components/loader-ui/Loader";
import fetchRestaurant from "@/utils/fetchrestaurant";
import type { AxiosError } from "axios";
import { useRestaurantStore } from "@/store/restaurantStore";
import { useOutletContext } from "react-router";
import type { AppLayoutContext } from "../types/type";

type serverFormError = {
  message:string
  errors: {
    phno?: string[],
    email?: string[],
    name?: string[]
  }
}
export default function RegisterRestaurant() {
  const navigate = useNavigate()
  const {setCurrentStep } = useOutletContext<AppLayoutContext>();
  const [submitting, setSubmitting] = useState(false);
  async function submit(form: restaurantForm) {
    setSubmitting(true)
    try {
      const response = await registerResturantForm(form);
      setSubmitting(false);
      if (response.status === 201) {
        await fetchRestaurant(response.data.id, true)//re fetch the restaurant
        toast('restaurant stored', { description: "restaurant registraion successfull" })
        setCurrentStep(2);
        navigate(`../${useRestaurantStore.getState().restaurant?.id}/address/`)
      }
    }
    catch (error) {
      setSubmitting(false)
      const err = error as AxiosError

      if (err.status === 422) {
        const serverformerror = err.response?.data as unknown as serverFormError
        if (serverformerror.errors.phno) setError('phno', { type: "server", message: serverformerror.errors.phno!.join(' | ') })
        if (serverformerror.errors.name) setError('name', { type: "server", message: serverformerror.errors.name!.join(' | ') })
        if(serverformerror.errors.email)setError('email', { type: "server", message: serverformerror.errors.email!.join(' | ') })
        toast.error('data not properly filled')
      }
    }
  }
  const { register, handleSubmit, formState: { errors },setValue,setError} = useForm<restaurantForm>({
    defaultValues: {
      'name':'',
      'email': '',
      'phno': '',
      'trademark':null,
    }
  });

  return (
    <Card className="sm:w-[85%] md:min-w-[350px] max-h-[800px] m-auto my-7 p-2 md:max-w-[500px] dark:bg-background ring-0">
      <CardHeader className="text-center">
        <CardTitle className="text-xl font-bold">Let's start with restaurant's name</CardTitle>

      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(submit)} id="registration-form">

          <Field>
            <Pattern onFileChange={(file:FileWithPreview|null)=>setValue('trademark',file)}/>
            <FieldLabel htmlFor="input-field-name">Name of restaurant:</FieldLabel>
                <Input
              id="input-field-name"
              placeholder="Cafe Yum"
              autoComplete="off"
              type="text" {
              ...register('name', { required: "restaurant name can't be empty" })}
                />
                <FieldDescription>
                  {errors.name?.message}
                </FieldDescription>
          </Field>
          <Field>
                <FieldLabel htmlFor="input-field-email">Email</FieldLabel>
                <Input
              id="input-field-email"
              placeholder="xyz@rms.com"
              autoComplete="off"
              required
              type="email" {
              ...register('email', { required: "email can't be empty" })}
                />
                <FieldDescription>
                  {errors.email?.message}
                </FieldDescription>
          </Field>
          <Field>
                <FieldLabel htmlFor="input-field-phno">Phone no</FieldLabel>
                <Input
              id="input-field-phno"
              inputMode="numeric"
              autoComplete="off"
              onKeyDown={(e) => {
                  if (
                    !/[0-9]/.test(e.key) &&
                    !["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab"].includes(
                      e.key
                    )
                  ) {
                    e.preventDefault();
                  }
                }}
              placeholder="phone number"
              type="tel"
              {...register('phno', {
                required: "phone number can't be empty",minLength:{value:10,message:"phone number lest then 10 digit"},
              })}
                />
                <FieldDescription>
                  {errors.phno?.message}
                </FieldDescription>
          </Field>

        </form>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Loader displayText="registering restaurnat" show={submitting}>
        <Button type="submit" className="w-full" form="registration-form"  disabled={submitting}>
          register my restaurant
        </Button>
        </Loader>

      </CardFooter>
    </Card>
  )
}
