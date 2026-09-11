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
import { NavLink, useNavigate } from "react-router";
import Loader from "@/components/loader-ui/Loader";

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
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      'name': '',
      'email': '',
      'password': '',
      'phno':''
    }
  });
  return (
    <Card className="sm:w-full md:w-120 m-auto bg-background ring-0">
      <CardHeader className="text-center">
        <CardTitle className="font-bold text-3xl ">You cook, We'll take care of the serving</CardTitle>
        {loginError.header && (<Alert variant="destructive" className="max-x-md">
          <AlertCircleIcon />
          <AlertTitle>{loginError.header}</AlertTitle>
          <AlertDescription>{loginError.message}</AlertDescription>
        </Alert>)}
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(submit)} id="registration-form">
          <Field>
                <FieldLabel htmlFor="input-field-username" className="text-[1.7ch] ">Name</FieldLabel>
                <Input autoComplete="off"
              id="input-field-username"
              placeholder="Raj Singh"
                  type="text"
              {...register('name', { required: "name is required" })}

                />
                <FieldDescription>
                  {errors.name?.message}
                </FieldDescription>
          </Field>
          <Field>
                          <FieldLabel htmlFor="input-field-email" className="text-[1.7ch] ">Email</FieldLabel>
            <Input autoComplete="off"
            placeholder="youemail@rms.business"
                        id="input-field-email"
                        type="email" {
                        ...register('email', { required: "email can't be empty" })}
                          />
                          <FieldDescription>
                            {errors.email?.message}
                          </FieldDescription>
                    </Field>
          <Field>
                <FieldLabel htmlFor="input-field-phno" className="text-[1.7ch] ">Phone Number</FieldLabel>
            <Input autoComplete="off"
            placeholder="1234567890"
              id="input-field-phno"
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

          <Field>
                <FieldLabel htmlFor="input-field-password" className="text-[1.7ch] ">Password</FieldLabel>
            <Input autoComplete="off"
            placeholder="keep passoword strong"
              id="input-field-password"
              type="password"
              {...register('password', {
                required: "password can't be empty",
              })}
                />
                <FieldDescription>
                  {errors.password?.message}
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
        <span>already have an account? <Button variant="link" asChild className="p-0 m-0"><NavLink to={'/login'}>login</NavLink></Button></span>

      </CardFooter>
    </Card>
  )
}
