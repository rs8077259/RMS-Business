import { useState } from "react";
import { useForm } from "react-hook-form";
import { NavLink, useNavigate } from "react-router";
import type { AxiosError } from "axios";
import { AlertCircleIcon, EyeIcon, EyeOffIcon } from "lucide-react";
import { toast } from "sonner";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import Loader from "@/components/loader-ui/Loader";
import fetchUserFromServer from "@/utils/fetchUser";

import setTimeToLocalStorage from "../api/localstoragestore";
import login, { type loginFormData } from "../api/login";
import type { loginResponse } from "../types/LoginResponse";

export default function Login() {
  const navigate = useNavigate();
  const [loginError, setLoginError] = useState({ header: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<loginFormData>({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(data: loginFormData) {
    setSubmitting(true);
    setLoginError({ header: "", message: "" });

    try {
      console.log(data)
      const response = await login(data);
      const jsonData: loginResponse = response.data;

      setTimeToLocalStorage(jsonData.token);
      await fetchUserFromServer();

      toast.success("Login Successful", {
        description: "Welcome back to RMS Business.",
      });

      navigate("/dashboard/restaurant", { replace: true });
    } catch (error) {
      const err = error as AxiosError<{ message?: string }>;
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Unable to connect to the server. Please try again.";

      setLoginError({
        header: "Sign-in failed",
        message: errorMessage,
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md shadow-sm">
        <CardHeader className="space-y-1.5 text-center">
          <CardTitle className="text-2xl font-bold tracking-tight sm:text-3xl">
            Sign in to RMS Business
          </CardTitle>
          <CardDescription>
            Enter your credentials to access your account
          </CardDescription>

          {loginError.header && (
            <Alert variant="destructive" className="mt-4 text-left">
              <AlertCircleIcon className="h-4 w-4" />
              <AlertTitle>{loginError.header}</AlertTitle>
              <AlertDescription>{loginError.message}</AlertDescription>
            </Alert>
          )}
        </CardHeader>

        <CardContent>
          <form
            onSubmit={handleSubmit(onSubmit)}
            id="login-form"
            className="space-y-4"
            noValidate
          >
            <Field>
              <FieldLabel htmlFor="input-field-email">Email</FieldLabel>
              <Input
                id="input-field-email"
                placeholder="name@rms.com"
                type="email"
                autoComplete="email"
                disabled={submitting}
                aria-invalid={!!errors.email}
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Please enter a valid email address",
                  },
                })}
              />
              {errors.email && (
                <FieldDescription className="text-destructive">
                  {errors.email.message}
                </FieldDescription>
              )}
            </Field>

            <Field>
              <FieldLabel htmlFor="input-field-password">Password</FieldLabel>
              <div className="relative">
                <Input
                  id="input-field-password"
                  placeholder="••••••••"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  disabled={submitting}
                  aria-invalid={!!errors.password}
                  className="pr-10"
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 8,
                      message: "Password must be at least 8 characters",
                    },
                  })}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  disabled={submitting}
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="text-muted-foreground hover:text-foreground absolute top-1/2 right-1 h-7 w-7 -translate-y-1/2"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOffIcon className="h-4 w-4" />
                  ) : (
                    <EyeIcon className="h-4 w-4" />
                  )}
                </Button>
              </div>
              {errors.password && (
                <FieldDescription className="text-destructive">
                  {errors.password.message}
                </FieldDescription>
              )}
            </Field>
          </form>
        </CardContent>

        <CardFooter className="flex-col gap-4">
          <Loader show={submitting}>
            <Button
              type="submit"
              className="w-full"
              form="login-form"
              disabled={submitting}
            >
              Sign in
            </Button>
          </Loader>

          <p className="text-muted-foreground text-center text-sm">
            Don&apos;t have an account?{" "}
            <Button variant="link" asChild className="h-auto p-0 font-medium">
              <NavLink to="/register">Register</NavLink>
            </Button>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
