import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Controller, useForm } from "react-hook-form";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import OSMComponent, {
  type Address,
  type latlong,
  type location_detail,
} from "@/components/map/Leaflet";
import { useEffect, useState } from "react";
import { useNavigate, useOutletContext, useParams } from "react-router";
import laravelApi from "@/lib/api";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { toast } from "sonner";
import type { AxiosError } from "axios";
import {
  ArrowRight,
  FileText,
  LocateFixed,
  MapPin,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { fetch_location_ditail } from "@/utils/fetchLocation";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import Loader from "@/components/loader-ui/Loader";
import type { AppLayoutContext } from "../types/type";
import laravelAuthApi from "@/lib/authApi"
import { useFranchiseStore } from "@/store/franchiseStore";
import fetchFranchise from "@/utils/fetchFrancise";

export type FranchiseAddressForm = {
  restaurant_id: string,
  building: string,
  locality: string,
  suburb: string,
  city: string,
  district: string,
  state: string,
  postcode: number,
  lat: number,
  lng:number
}
async function  submitFranchiseAddress(form: FranchiseAddressForm) {
  return laravelAuthApi.post(`/franchise/${form.restaurant_id}/address`, form)
}

export default function RegisterFranchiseAddress() {
  const params = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { setCurrentStep } = useOutletContext<AppLayoutContext>();

  const [markerPosition, setMarkerPosition] = useState<latlong | null>(null);
  const [districts, setDistricts] = useState<string[]>([]);
  const [states, setStates] = useState<string[]>([]);
  const [address, setAddress] = useState<Address | null>(null);
  const [tempAddress, setTempAddress] = useState<Address | null>(null);
  const [tab, setTab] = useState("map");
  const [alertOpen, setAlertOpen] = useState(false);
  const [locating, setLocating] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    setValue,
    watch,
    control,
  } = useForm<FranchiseAddressForm>({
    mode: "onChange",
    defaultValues: {
      restaurant_id: "",
      building: "",
      locality: "",
      suburb: "",
      city: "",
      district: "",
      state: "",
      postcode: undefined,
      lat: 28.6139,
      lng: 77.209,
    },
  });

  const selectedState = watch("state");

  // Reverse geocode when marker changes
  useEffect(() => {
    if (!markerPosition) return;
    fetch_location_ditail(markerPosition).then((detail: location_detail) => {
      if (detail?.address) {
        setTempAddress(detail.address);
        setAlertOpen(true);
      }
    });
  }, [markerPosition]);

  // Load franchise & states
  useEffect(() => {
    const existingFranchise = useFranchiseStore.getState().franchise;
    if (!existingFranchise && params.id) {
      fetchFranchise(params.id).then(() => {
        const id = useFranchiseStore.getState().franchise?.id;
        if (id) setValue("restaurant_id", id, { shouldValidate: true });
      });
    } else if (existingFranchise) {
      setValue("restaurant_id", existingFranchise.id, { shouldValidate: true });
    }

    laravelApi("public/data/states")
      .then((response) => setStates(response.data))
      .catch((error) => console.error(error));
  }, [params.id, setValue]);

  // Autofill form when user confirms map address
  useEffect(() => {
    if (!address) return;
    setValue("building", address.amenity || address.house_number || "", {
      shouldValidate: true,
    });
    setValue(
      "locality",
      address.village ||
        address.residential ||
        address.neighbourhood ||
        address.locality ||
        address.road ||
        "",
      { shouldValidate: true }
    );
    setValue("suburb", address.county || address.suburb || "", {
      shouldValidate: true,
    });
    setValue(
      "city",
      address.city_district ||
        address.city ||
        address.town ||
        address.hamlet ||
        address.sub_district ||
        "",
      { shouldValidate: true }
    );
    setValue(
      "district",
      address.state_district ||
        address.district ||
        address.city_district ||
        "",
      { shouldValidate: true }
    );
    setValue("state", address.state || "", { shouldValidate: true });
    if (address.postcode) {
      setValue("postcode", Number(address.postcode), { shouldValidate: true });
    }
    if (markerPosition) {
      setValue("lat", markerPosition.lat, { shouldValidate: true });
      setValue("lng", markerPosition.lng, { shouldValidate: true });
    }
  }, [address, markerPosition, setValue]);

  // Fetch districts when state changes
  useEffect(() => {
    if (!selectedState) {
      setDistricts([]);
      return;
    }
    laravelApi(`public/data/districts?state=${encodeURIComponent(selectedState)}`)
      .then((response) => setDistricts(response.data))
      .catch((error) => console.error(error));
  }, [selectedState]);

  function handleLocateMe() {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser.");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setMarkerPosition({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        setLocating(false);
      },
      () => {
        toast.error("Unable to fetch your location. Check browser permissions.");
        setLocating(false);
      }
    );
  }

  async function submit(addressForm: FranchiseAddressForm) {
    setSubmitting(true);
    try {
      const response = await submitFranchiseAddress(addressForm);
      if (response.status === 201) {
        toast.success("Address registered", {
          description: "Your franchise location has been saved.",
        });
        if (params.id) await fetchFranchise(params.id, true);
        setCurrentStep(3);
        navigate(`../license`);
      }
    } catch (error) {
      const err = error as AxiosError;
      if (err.response?.status === 422) {
        toast.error("Invalid address details", {
          description:
            "Please review all fields (including State & District) and try again.",
        });
      } else if (err.response?.status === 403) {
        toast.error("Permission denied", {
          description: "You are not authorized to perform this action.",
        });
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <AlertDialog open={alertOpen} onOpenChange={setAlertOpen}>
        <AlertDialogContent className="z-[99999]">
          <AlertDialogHeader>
            <AlertDialogTitle>Autofill address from pin?</AlertDialogTitle>
            <AlertDialogDescription>
              This will populate your address fields using the selected map location and overwrite existing entries.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep current</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                setAddress(tempAddress);
                setTab("form");
              }}
            >
              Autofill & Review
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Card className="w-full max-w-lg border-border/60 bg-card shadow-lg">
        <CardHeader className="space-y-1 text-center pb-3">
          <CardTitle className="text-xl font-semibold tracking-tight">
            Franchise location & address
          </CardTitle>
          <CardDescription className="text-sm text-muted-foreground">
            Pin your outlet on the map to autofill, or enter your address manually.
          </CardDescription>
        </CardHeader>

        <CardContent className="pt-1">
          <Tabs value={tab} onValueChange={setTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-5">
              <TabsTrigger value="map" className="gap-2">
                <MapPin className="size-4" />
                Choose on Map
              </TabsTrigger>
              <TabsTrigger value="form" className="gap-2">
                <FileText className="size-4" />
                Address Details
              </TabsTrigger>
            </TabsList>

            {/* MAP TAB */}
            <TabsContent value="map" className="space-y-4 mt-0">
              <div className="relative z-20 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* State Combobox */}
                <Controller
                  name="state"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field className="space-y-1.5">
                      <FieldLabel className="text-xs font-medium text-muted-foreground">
                        State
                      </FieldLabel>
                      <Combobox
                        items={states}
                        {...field}
                        id={field.name}
                        onValueChange={(val) => {
                          setValue("state", val || "", { shouldValidate: true });
                          setValue("district", "", { shouldValidate: true });
                        }}
                      >
                        <ComboboxInput
                          placeholder="Select state"
                          className="h-10 bg-background/60"
                        />
                        <ComboboxContent side="bottom" className="z-50">
                          <ComboboxEmpty>No state found.</ComboboxEmpty>
                          <ComboboxList>
                            {(item) => (
                              <ComboboxItem
                                key={item}
                                value={item}
                                onClick={() => {
                                  setValue("state", item, {
                                    shouldValidate: true,
                                  });
                                  setValue("district", "", {
                                    shouldValidate: true,
                                  });
                                }}
                              >
                                {item}
                              </ComboboxItem>
                            )}
                          </ComboboxList>
                        </ComboboxContent>
                      </Combobox>
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />

                {/* District Combobox */}
                <Controller
                  name="district"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field className="space-y-1.5">
                      <FieldLabel className="text-xs font-medium text-muted-foreground">
                        District
                      </FieldLabel>
                      <Combobox
                        items={districts}
                        {...field}
                        id={field.name}
                        onValueChange={(value) =>
                          setValue("district", value || "", {
                            shouldValidate: true,
                          })
                        }
                      >
                        <ComboboxInput
                          placeholder={
                            selectedState ? "Select district" : "Select state first"
                          }
                          disabled={!selectedState}
                          className="h-10 bg-background/60"
                        />
                        <ComboboxContent side="bottom" className="z-50">
                          <ComboboxEmpty>No district found.</ComboboxEmpty>
                          <ComboboxList>
                            {(item) => (
                              <ComboboxItem
                                key={item.district}
                                value={item.district}
                                onClick={() => {
                                  if (item.district) {
                                    setValue("district", item.district, {
                                      shouldValidate: true,
                                    });
                                    setMarkerPosition({
                                      lat: item.latitude,
                                      lng: item.longitude,
                                    });
                                  }
                                }}
                              >
                                {item.district}
                              </ComboboxItem>
                            )}
                          </ComboboxList>
                        </ComboboxContent>
                      </Combobox>
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              </div>

              {/* Map Container with isolated stacking context */}
              <div className="relative isolate z-0 overflow-hidden rounded-lg border border-border/70">
                <Button
                  type="button"
                  size="sm"
                  disabled={locating}
                  onClick={handleLocateMe}
                  className="absolute top-3 right-3 z-[1000] gap-1.5 bg-zinc-900/90 text-white hover:bg-zinc-900 shadow-md border border-white/15"
                >
                  <LocateFixed
                    className={`size-3.5 ${locating ? "animate-spin" : ""}`}
                  />
                  <span className="text-xs font-medium">
                    {locating ? "Locating..." : "Use current location"}
                  </span>
                </Button>

                <OSMComponent
                  className="h-[300px] w-full"
                  markerPosition={markerPosition}
                  setMarkerPosition={setMarkerPosition}
                />
              </div>

              <p className="text-xs text-muted-foreground text-center">
                Click anywhere on the map to drop a pin at your franchise's entrance.
              </p>
            </TabsContent>

            {/* FORM TAB */}
            <TabsContent value="form" className="mt-0">
              <form
                id="registration-form"
                onSubmit={handleSubmit(submit)}
                className="flex flex-col gap-4"
                noValidate
              >
                <input
                  type="hidden"
                  {...register("restaurant_id", {
                    required: "Franchise ID missing",
                  })}
                />
                <input
                  type="hidden"
                  {...register("lat", { required: "Latitude is required" })}
                />
                <input
                  type="hidden"
                  {...register("lng", { required: "Longitude is required" })}
                />

                {/* Building & Locality */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field className="space-y-1.5">
                    <FieldLabel
                      htmlFor="input-field-building"
                      className="text-xs font-medium text-muted-foreground"
                    >
                      Building / Shop No.
                    </FieldLabel>
                    <Input
                      id="input-field-building"
                      placeholder="e.g. Shop 12, Plaza Mall"
                      autoComplete="address-line1"
                      type="text"
                      aria-invalid={!!errors.building}
                      className={`h-10 bg-background/60 ${
                        errors.building
                          ? "border-destructive focus-visible:ring-destructive"
                          : ""
                      }`}
                      {...register("building", {
                        required: "Building / shop info is required",
                      })}
                    />
                    {errors.building && (
                      <FieldDescription className="text-xs font-medium text-destructive">
                        {errors.building.message}
                      </FieldDescription>
                    )}
                  </Field>

                  <Field className="space-y-1.5">
                    <FieldLabel
                      htmlFor="input-field-locality"
                      className="text-xs font-medium text-muted-foreground"
                    >
                      Locality / Street
                    </FieldLabel>
                    <Input
                      id="input-field-locality"
                      placeholder="e.g. Connaught Place"
                      autoComplete="address-line2"
                      type="text"
                      aria-invalid={!!errors.locality}
                      className={`h-10 bg-background/60 ${
                        errors.locality
                          ? "border-destructive focus-visible:ring-destructive"
                          : ""
                      }`}
                      {...register("locality", {
                        required: "Locality is required",
                      })}
                    />
                    {errors.locality && (
                      <FieldDescription className="text-xs font-medium text-destructive">
                        {errors.locality.message}
                      </FieldDescription>
                    )}
                  </Field>
                </div>

                {/* Suburb & City */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field className="space-y-1.5">
                    <FieldLabel
                      htmlFor="input-field-suburb"
                      className="text-xs font-medium text-muted-foreground"
                    >
                      Suburb / Area (Optional)
                    </FieldLabel>
                    <Input
                      id="input-field-suburb"
                      placeholder="e.g. Central Delhi"
                      autoComplete="address-level3"
                      type="text"
                      className="h-10 bg-background/60"
                      {...register("suburb")}
                    />
                  </Field>

                  <Field className="space-y-1.5">
                    <FieldLabel
                      htmlFor="input-field-city"
                      className="text-xs font-medium text-muted-foreground"
                    >
                      City
                    </FieldLabel>
                    <Input
                      id="input-field-city"
                      placeholder="e.g. New Delhi"
                      autoComplete="address-level2"
                      type="text"
                      aria-invalid={!!errors.city}
                      className={`h-10 bg-background/60 ${
                        errors.city
                          ? "border-destructive focus-visible:ring-destructive"
                          : ""
                      }`}
                      {...register("city", { required: "City is required" })}
                    />
                    {errors.city && (
                      <FieldDescription className="text-xs font-medium text-destructive">
                        {errors.city.message}
                      </FieldDescription>
                    )}
                  </Field>
                </div>

                {/* State, District & Postcode */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Field className="space-y-1.5">
                    <FieldLabel
                      htmlFor="input-field-state-text"
                      className="text-xs font-medium text-muted-foreground"
                    >
                      State
                    </FieldLabel>
                    <Input
                      id="input-field-state-text"
                      placeholder="Delhi"
                      type="text"
                      aria-invalid={!!errors.state}
                      className={`h-10 bg-background/60 ${
                        errors.state
                          ? "border-destructive focus-visible:ring-destructive"
                          : ""
                      }`}
                      {...register("state", { required: "State is required" })}
                    />
                    {errors.state && (
                      <FieldDescription className="text-xs font-medium text-destructive">
                        {errors.state.message}
                      </FieldDescription>
                    )}
                  </Field>

                  <Field className="space-y-1.5">
                    <FieldLabel
                      htmlFor="input-field-district-text"
                      className="text-xs font-medium text-muted-foreground"
                    >
                      District
                    </FieldLabel>
                    <Input
                      id="input-field-district-text"
                      placeholder="New Delhi"
                      type="text"
                      aria-invalid={!!errors.district}
                      className={`h-10 bg-background/60 ${
                        errors.district
                          ? "border-destructive focus-visible:ring-destructive"
                          : ""
                      }`}
                      {...register("district", {
                        required: "District is required",
                      })}
                    />
                    {errors.district && (
                      <FieldDescription className="text-xs font-medium text-destructive">
                        {errors.district.message}
                      </FieldDescription>
                    )}
                  </Field>

                  <Field className="space-y-1.5">
                    <FieldLabel
                      htmlFor="input-field-postcode"
                      className="text-xs font-medium text-muted-foreground"
                    >
                      PIN Code
                    </FieldLabel>
                    <Input
                      id="input-field-postcode"
                      placeholder="110001"
                      inputMode="numeric"
                      maxLength={6}
                      type="tel"
                      autoComplete="postal-code"
                      aria-invalid={!!errors.postcode}
                      className={`h-10 bg-background/60 ${
                        errors.postcode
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
                      {...register("postcode", {
                        required: "PIN code is required",
                        minLength: {
                          value: 6,
                          message: "Must be 6 digits",
                        },
                        maxLength: 6,
                      })}
                    />
                    {errors.postcode && (
                      <FieldDescription className="text-xs font-medium text-destructive">
                        {errors.postcode.message}
                      </FieldDescription>
                    )}
                  </Field>
                </div>
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>

        <CardFooter className="pt-2 pb-6">
          {tab === "map" ? (
            <Button
              type="button"
              className="w-full h-10 font-medium gap-2"
              onClick={() => setTab("form")}
            >
              Review Address Details
              <ArrowRight className="size-4" />
            </Button>
          ) : (
            <Loader displayText="Saving address..." show={submitting}>
              <Button
                type="submit"
                className="w-full h-10 font-medium"
                form="registration-form"
                disabled={submitting || !isValid}
              >
                Save & Continue to Licenses
              </Button>
            </Loader>
          )}
        </CardFooter>
      </Card>
    </>
  );
}
