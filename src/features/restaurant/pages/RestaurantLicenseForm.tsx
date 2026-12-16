import Loader from "@/components/loader-ui/Loader";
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
import laravelAuthApi from "@/lib/authApi";
import fetchRestaurant from "@/utils/fetchrestaurant";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useOutletContext, useParams } from "react-router";
import { toast } from "sonner";
import type { AppLayoutContext } from "../types/type";
import { Alert } from "@/components/ui/alert";
import { AlertCircleIcon } from "lucide-react";
import { AlertDescription, AlertTitle } from "@/components/reui/alert";
import type { AxiosError } from "axios";

type LicenseForm = {
  fssai: string;
  gst: string;
};

export default function RestaurantLicenseForm() {
  const params = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { setCurrentStep } = useOutletContext<AppLayoutContext>();

  const [errorAlert, setErrorAlert] = useState<{
    header?: string;
    message?: string;
  }>({});
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<LicenseForm>({
    mode: "onChange",
    defaultValues: {
      fssai: "",
      gst: "",
    },
  });

  async function submit(data: LicenseForm) {
    setSubmitting(true);
    setErrorAlert({});

    try {
      const payload: LicenseForm = {
        fssai: data.fssai.trim(),
        gst: data.gst.trim().toUpperCase(),
      };

      const response = await laravelAuthApi.post(
        `/restaurant/${params.id}/license`,
        payload
      );

      if (response.status === 200 || response.status === 201) {
        toast.success("Licenses registered", {
          description: "Your license details have been saved for verification.",
        });
        if (params.id) {
          await fetchRestaurant(params.id, true);
        }
        setCurrentStep(4);
        navigate(`../timing`);
      }
    } catch (error) {
      const err = error as AxiosError;
      if (err.response?.status === 409) {
        setErrorAlert({
          header: "Duplicate license record",
          message:
            "Either the FSSAI or GST number is already registered with another restaurant.",
        });
      } else if (err.response?.status === 422) {
        setErrorAlert({
          header: "Invalid license details",
          message: "Please verify your 14-digit FSSAI and 15-character GSTIN.",
        });
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Card className="w-full max-w-md border-border/60 bg-card shadow-lg">
      <CardHeader className="space-y-1 text-center pb-2">
        <CardTitle className="text-xl font-semibold tracking-tight">
          Business & Food Licenses
        </CardTitle>
        <CardDescription className="text-sm text-muted-foreground">
          Enter your FSSAI and GST registration details for compliance.
        </CardDescription>
      </CardHeader>

      <CardContent className="pt-4 space-y-4">
        {errorAlert.header && (
          <Alert variant="destructive">
            <AlertCircleIcon className="size-4" />
            <AlertTitle>{errorAlert.header}</AlertTitle>
            <AlertDescription>{errorAlert.message}</AlertDescription>
          </Alert>
        )}

        <form
          onSubmit={handleSubmit(submit)}
          id="registration-form"
          className="flex flex-col gap-4"
          noValidate
        >
          {/* FSSAI License */}
          <Field className="space-y-1.5">
            <FieldLabel
              htmlFor="fssai_license"
              className="text-xs font-medium text-muted-foreground"
            >
              FSSAI License Number (14 digits)
            </FieldLabel>
            <Input
              id="fssai_license"
              autoComplete="off"
              inputMode="numeric"
              maxLength={14}
              placeholder="e.g. 12319678901234"
              type="text"
              aria-invalid={!!errors.fssai}
              className={`h-10 bg-background/60 font-mono tracking-wider ${
                errors.fssai
                  ? "border-destructive focus-visible:ring-destructive"
                  : ""
              }`}
              onKeyDown={(e) => {
                if (e.ctrlKey || e.metaKey || e.key === "Enter") return;
                if (
                  !/[0-9]/.test(e.key) &&
                  ![
                    "Backspace",
                    "Delete",
                    "ArrowLeft",
                    "ArrowRight",
                    "Tab",
                  ].includes(e.key)
                ) {
                  e.preventDefault();
                }
              }}
              {...register("fssai", {
                required: "FSSAI license number is required",
                pattern: {
                  value: /^\d{14}$/,
                  message: "FSSAI number must be exactly 14 digits",
                },
              })}
            />
            {errors.fssai && (
              <FieldDescription className="text-xs font-medium text-destructive">
                {errors.fssai.message}
              </FieldDescription>
            )}
          </Field>

          {/* GST Registration */}
          <Field className="space-y-1.5">
            <FieldLabel
              htmlFor="gst"
              className="text-xs font-medium text-muted-foreground"
            >
              GSTIN (15 characters)
            </FieldLabel>
            <Input
              id="gst"
              autoCapitalize="characters"
              autoComplete="off"
              maxLength={15}
              placeholder="e.g. 07AAACH7409R1Z2"
              type="text"
              aria-invalid={!!errors.gst}
              className={`h-10 bg-background/60 font-mono uppercase tracking-wider ${
                errors.gst
                  ? "border-destructive focus-visible:ring-destructive"
                  : ""
              }`}
              onKeyDown={(e) => {
                if (e.ctrlKey || e.metaKey || e.key === "Enter") return;
                if (
                  !/[a-zA-Z0-9]/.test(e.key) &&
                  ![
                    "Backspace",
                    "Delete",
                    "ArrowLeft",
                    "ArrowRight",
                    "Tab",
                  ].includes(e.key)
                ) {
                  e.preventDefault();
                }
              }}
              {...register("gst", {
                required: "GST registration number is required",
                minLength: {
                  value: 15,
                  message: "GSTIN must be exactly 15 characters",
                },
                maxLength: {
                  value: 15,
                  message: "GSTIN must be exactly 15 characters",
                },
              })}
            />
            {errors.gst && (
              <FieldDescription className="text-xs font-medium text-destructive">
                {errors.gst.message}
              </FieldDescription>
            )}
          </Field>
        </form>
      </CardContent>

      <CardFooter className="pt-2 pb-6">
        <Loader displayText="Submitting licenses..." show={submitting}>
          <Button
            type="submit"
            className="w-full h-10 font-medium"
            form="registration-form"
            disabled={submitting || !isValid}
          >
            Save & Continue to Timings
          </Button>
        </Loader>
      </CardFooter>
    </Card>
  );
}
