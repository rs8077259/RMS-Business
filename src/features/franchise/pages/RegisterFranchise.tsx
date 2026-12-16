
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { useNavigate, useOutletContext } from "react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Pattern } from "../components/AvtarUpload";
import Loader from "@/components/loader-ui/Loader";
import fetchRestaurant from "@/utils/fetchrestaurant";
import type { AxiosError } from "axios";
import type { AppLayoutContext } from "../types/type";
import type { FileWithPreview } from "@/hooks/use-file-upload";
import laravelAuthApi from "@/lib/authApi";

export type restaurantForm = {
  name: string;
  phno: string;
  email: string;
  trademark: FileWithPreview | null;
};

type ServerFormError = {
  message?: string;
  errors?: {
    phno?: string[];
    email?: string[];
    name?: string[];
    trademark?: string[];
  };
};

type RegisterResponse = {
  id: string;
};

async function registerFranchiseForm(form: restaurantForm) {
  const formdata = new FormData();

  formdata.append("name", form.name.trim());
  formdata.append("phno", form.phno);
  formdata.append("email", form.email.trim());

  if (form.trademark?.file instanceof File) {
    formdata.append(
      "trademark",
      form.trademark.file,
      form.trademark.file.name
    );
  }

  return laravelAuthApi.post<RegisterResponse>(
    "/franchise/register",
    formdata
  );
}

export default function RegisterFranchise() {
  const navigate = useNavigate();
  const { setCurrentStep } = useOutletContext<AppLayoutContext>();

  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    setError,
  } = useForm<restaurantForm>({
    defaultValues: {
      name: "",
      email: "",
      phno: "",
      trademark: null,
    },
  });

  async function submit(form: restaurantForm) {
    if (submitting) return;

    setSubmitting(true);

    try {
      const response = await registerFranchiseForm(form);

      if (response.status !== 201 || !response.data.id) {
        throw new Error("Invalid registration response");
      }

      const franchiseId = response.data.id;

      await fetchRestaurant(franchiseId, true);

      setCurrentStep(2);

      toast.success("Franchise registered", {
        description: "Your franchise profile has been created.",
      });

      navigate(`../${franchiseId}/address/`);
    } catch (error) {
      const err = error as AxiosError<ServerFormError>;

      if (err.response?.status === 422) {
        const fieldErrors = err.response.data?.errors;

        if (fieldErrors?.name) {
          setError("name", {
            type: "server",
            message: fieldErrors.name.join(" | "),
          });
        }

        if (fieldErrors?.email) {
          setError("email", {
            type: "server",
            message: fieldErrors.email.join(" | "),
          });
        }

        if (fieldErrors?.phno) {
          setError("phno", {
            type: "server",
            message: fieldErrors.phno.join(" | "),
          });
        }

        if (fieldErrors?.trademark) {
          toast.error(fieldErrors.trademark.join(" | "));
        }

        toast.error("Please check the highlighted fields.");
      } else {
        toast.error(
          err.response?.data?.message ??
            "Something went wrong. Please try again."
        );
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Card className="w-full max-w-4xl border-border/60 bg-card shadow-lg">
      <CardHeader className="space-y-1 border-b border-border/50 px-6 py-5 sm:px-8">
        <CardTitle className="text-xl font-semibold tracking-tight">
          Register your franchise
        </CardTitle>

        <CardDescription className="text-sm">
          Add your brand logo and basic contact details to get started.
        </CardDescription>
      </CardHeader>

      <CardContent className="px-6 py-7 sm:px-8">
        <form
          onSubmit={handleSubmit(submit)}
          id="registration-form"
          noValidate
        >
          <div className="grid grid-cols-1 gap-8 md:grid-cols-[220px_minmax(0,1fr)]">
            {/* Logo Upload */}
            <div className="flex flex-col gap-3">
              <div className="text-sm font-medium">
                Franchise Logo
              </div>

              <div className="flex min-h-[230px] items-center justify-center rounded-xl border border-dashed border-border bg-muted/20 p-5 transition-colors hover:border-primary/50">
                <Pattern
                  onFileChange={(file: FileWithPreview | null) =>
                    setValue("trademark", file, {
                      shouldDirty: true,
                      shouldValidate: true,
                    })
                  }
                />
              </div>

              <p className="text-center text-xs text-muted-foreground">
                Upload your Franchise brand logo.
              </p>
            </div>

            {/* Franchise Details */}
            <div className="flex flex-col gap-6">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Name */}
                <Field className="space-y-2 sm:col-span-2">
                  <FieldLabel htmlFor="input-field-name">
                    Franchise Name
                  </FieldLabel>

                  <Input
                    id="input-field-name"
                    placeholder="e.g. Cafe Yum"
                    autoComplete="organization"
                    type="text"
                    aria-invalid={!!errors.name}
                    className={`h-11 bg-background ${
                      errors.name ? "border-destructive" : ""
                    }`}
                    {...register("name", {
                      required: "Franchise name is required",
                      minLength: {
                        value: 2,
                        message: "Name must contain at least 2 characters",
                      },
                    })}
                  />

                  {errors.name && (
                    <FieldDescription className="text-xs font-medium text-destructive">
                      {errors.name.message}
                    </FieldDescription>
                  )}
                </Field>

                {/* Email */}
                <Field className="space-y-2">
                  <FieldLabel htmlFor="input-field-email">
                    Business Email
                  </FieldLabel>

                  <Input
                    id="input-field-email"
                    placeholder="contact@cafeyum.com"
                    autoComplete="email"
                    type="email"
                    aria-invalid={!!errors.email}
                    className={`h-11 bg-background ${
                      errors.email ? "border-destructive" : ""
                    }`}
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Enter a valid email address",
                      },
                    })}
                  />

                  {errors.email && (
                    <FieldDescription className="text-xs font-medium text-destructive">
                      {errors.email.message}
                    </FieldDescription>
                  )}
                </Field>

                {/* Phone */}
                <Field className="space-y-2">
                  <FieldLabel htmlFor="input-field-phno">
                    Phone Number
                  </FieldLabel>

                  <Input
                    id="input-field-phno"
                    inputMode="numeric"
                    autoComplete="tel"
                    maxLength={15}
                    placeholder="9876543210"
                    type="tel"
                    aria-invalid={!!errors.phno}
                    className={`h-11 bg-background ${
                      errors.phno ? "border-destructive" : ""
                    }`}
                    {...register("phno", {
                      required: "Phone number is required",
                      pattern: {
                        value: /^\d{10,15}$/,
                        message: "Enter a valid phone number (10-15 digits)",
                      },
                    })}
                  />

                  {errors.phno && (
                    <FieldDescription className="text-xs font-medium text-destructive">
                      {errors.phno.message}
                    </FieldDescription>
                  )}
                </Field>
              </div>

              {/* Helpful Information */}
              <div className="rounded-lg bg-muted/30 px-4 py-3">
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Make sure your franchise name and contact details
                  are correct. You can add your address, licenses
                  and operating hours in the following steps.
                </p>
              </div>
            </div>
          </div>
        </form>
      </CardContent>

      <CardFooter className="flex justify-end border-t border-border/50 px-6 py-5 sm:px-8">
        <Loader
          displayText="Registering franchise..."
          show={submitting}
        >
          <Button
            type="submit"
            className="h-11 w-full px-8 font-medium sm:w-auto"
            form="registration-form"
            disabled={submitting}
          >
            Continue to Address
          </Button>
        </Loader>
      </CardFooter>
    </Card>
  );
}
