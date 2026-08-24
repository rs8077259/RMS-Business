import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircleIcon } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { loginFormData } from "../api/login";
import login from "../api/login";
import setTimeToLocalStorage from "../api/localstoragestore";
import type { AxiosError } from "axios";
import type { loginResponse } from "../types/LoginResponse";
import { NavLink } from "react-router";
import Loader from "@/components/Loader";



export default function Login() {
  const [loginError, setLoginError] = useState({ header: "", message: "" })
  const [submitting,setSubmitting] = useState(false)

  //submit function defination
  async function submit(data: loginFormData | object) {
    setSubmitting(true)
    try {
      const response = await login(data as loginFormData)
      const JSONData:loginResponse = response.data
      setTimeToLocalStorage(JSONData['token'])
      setSubmitting(false)
      setLoginError({header:'',message:''})
      toast("Login Successfull", {description:"wecome again..."});
    }
    catch (error) {
      setSubmitting(false)
      const err = error as AxiosError
      setLoginError({ header: "login failed", message: (err.response!.data as {message:string})['message']})
    }
  }
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      'email': '',
      'password': '',
    }
  });
  return (
    <Card className="">
      <CardHeader>

        <CardTitle>Sign-In!</CardTitle>
        {loginError.header && (<Alert variant="destructive" className="max-x-md">
          <AlertCircleIcon />
          <AlertTitle>{loginError.header}</AlertTitle>
          <AlertDescription>{loginError.message}</AlertDescription>
        </Alert>)}
        <CardDescription>
            Enter your email below to login to your account
        </CardDescription>
        <CardAction>
              <Button variant="link" asChild><NavLink to={'/register'}>new user</NavLink></Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(submit)} id="registration-form">


          <Field>
                <FieldLabel htmlFor="input-field-email">Email</FieldLabel>
                <Input
              id="input-field-email"
              placeholder="xyz@rms.com"
              type="email" {
              ...register('email', { required: "email can't be empty" })}
                />
                <FieldDescription>
                  {errors.email?.message}
                </FieldDescription>
          </Field>
          <Field>
                <FieldLabel htmlFor="input-field-password">Password</FieldLabel>
                <Input
              id="input-field-password"
              placeholder="password"
              type="password"
              {...register('password', {
                required: "password can't be empty",minLength:{value:8,message:"password can't be less then 8 charater"}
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
        <Button type="submit" className="w-full" form="registration-form">
          login
        </Button>
      </Loader>

      </CardFooter>
    </Card>
  )
}
