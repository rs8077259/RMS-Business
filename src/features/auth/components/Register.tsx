import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircleIcon } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { RegisterFormData } from "../api/register";
import send_register from "../api/register";
import type { AxiosError } from "axios";
import setTimeToLocalStorage from "../api/localstoragestore";
import { useNavigate } from "react-router";
import Loader from "@/components/Loader";

export default function Register() {
  const [submitting, setSubmitting] = useState(false);
  const [loginError, setLoginError] = useState({ header: "", message: "" })
  const navigate = useNavigate()

  //submit function defination
  async function submit(data: RegisterFormData | object) {
    setSubmitting(true);
    try{
      const response = await send_register(data as RegisterFormData)
      if (response.status === 201) {
        const jsonResponse = await response.data
        setTimeToLocalStorage(jsonResponse['token'])//tokenResponsetype
        setLoginError({ header: "", message: "" })
        setSubmitting(false);
        toast("Registeration Successfull", { description: "Welcome let's go" })
        navigate('/onboard')
      }
    }
    catch (err) {
      setSubmitting(false)
      const error = err as AxiosError
      if (error.response?.status === 409) {
        setLoginError({
          header: "User Already registered",
          message:"already have an account with same credential",
        })
      }
    }


  }
  const { register, handleSubmit, formState: { errors },getValues } = useForm({
    defaultValues: {
      'name': '',
      'email': '',
      'password': '',
      'confirm_password': '',
      'phno':''
    }
  });
  return (
    <Card className="sm:w-full md:w-120 m-auto">
      <CardHeader>
        <CardTitle>Register with us!</CardTitle>
        {loginError.header && (<Alert variant="destructive" className="max-x-md">
          <AlertCircleIcon />
          <AlertTitle>{loginError.header}</AlertTitle>
          <AlertDescription>{loginError.message}</AlertDescription>
        </Alert>)}
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(submit)} id="registration-form">
          <Field className="my-2">
                <FieldLabel htmlFor="input-field-username">Name</FieldLabel>
                <Input className="h-10 rounded-[8px]"
                  id="input-field-username"
                  type="text"
                  placeholder="Enter your name"
                  {...register('name', { required: "name is required" })}
                />
                <FieldDescription>
                  {errors.name?.message}
                </FieldDescription>
          </Field>
          <Field className="my-2">
                <FieldLabel htmlFor="input-field-phno">Phone Number</FieldLabel>
                <Input className="h-10 rounded-[8px]"
              id="input-field-phno"
              placeholder="Phone Number"
              type="tel"
              {...register('phno', {
                    required: 'phone number is required to contact', minLength: {
                      value: 10,
                      message:'number is less then 10'
                    },
                    maxLength:{
                      value: 12,
                      message:"phone number is grater then 12"
                  }
                  })}
                />
                <FieldDescription>
                  {errors.phno?.message}
                </FieldDescription>
          </Field>
          <Field className="my-2">
                <FieldLabel htmlFor="input-field-email">Email</FieldLabel>
                <Input className="h-10 rounded-[8px]"
              id="input-field-email"
              placeholder="xyz@rms.com"
              type="email" {
              ...register('email', { required: "email can't be empty" })}
                />
                <FieldDescription>
                  {errors.email?.message}
                </FieldDescription>
          </Field>
          <Field className="my-2">
                <FieldLabel htmlFor="input-field-password">Password</FieldLabel>
                <Input className="h-10 rounded-[8px]"
              id="input-field-password"
              placeholder="password"
              type="password"
              {...register('password', {
                required: "password can't be empty",
              })}
                />
                <FieldDescription>
                  {errors.password?.message}
                </FieldDescription>
          </Field>
          <Field className="my-2">
                <FieldLabel htmlFor="input-field-confirm-password">Confirm Password</FieldLabel>
            <Input className="h-10 rounded-[8px]"
              id="input-field-confirm-password"
              placeholder="password"
              type="password"
              {...register('confirm_password', {
                required: "this field can't be empty",
                validate: (value) => value === getValues('password') || "password don't match with this"
              })}
                />
                <FieldDescription>
                  {errors.confirm_password?.message}
                </FieldDescription>
          </Field>
        </form>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Loader show={submitting} >
          <Button type="submit" className="w-full h-10 text-[3ch]] rounded-[8px]" form="registration-form" >
            register
            </Button>
        </Loader>

      </CardFooter>
    </Card>
  )
}
