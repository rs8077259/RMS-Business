import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Controller, useForm } from "react-hook-form"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useRestaurantStore } from "@/store/restaurantStore"
import OSMComponent, {
  type Address,
  type latlong,
} from "@/components/map/Leaflet"

import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router"
import laravelApi from "@/lib/api"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"
import type { RestaurantAddressForm } from "../api/registerRestaurantAddress"
import submitRestaurantAddress from "../api/registerRestaurantAddress"
import { toast } from "sonner"
import type { AxiosError } from "axios"
import fetchRestaurant from "@/middleware/fetchrestaurant"
import { LocateFixedIcon, } from "lucide-react"
export default function RegisterRestaurantAddress() {
  const params = useParams<{ context_id: string }>()
  const [markerPostion, setMarkerPosition] = useState<latlong | null>(null)
  const [districts, setDistricts] = useState([])
  const [states, setStates] = useState([])
  const [address, setAddress] = useState<Address | null>(null)
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    getValues,
    watch,
    control,
  } = useForm<RestaurantAddressForm>({
    defaultValues: {
      restaurant_id: "",
      building: "",
      locality: "",
      suburb: "",
      city: "",
      district: "",
      state: "",
      postcode: 0,
      lat: markerPostion?.lat || 44.0,
      lng: markerPostion?.lng || 44.0,
    },
  })
  useEffect(() => {
    if (!useRestaurantStore.getState().restaurant) {
      if (params.context_id) {
        fetchRestaurant(params.context_id)
        setValue('restaurant_id', useRestaurantStore.getState().restaurant!.id)
      }
    }
    else {
      setValue('restaurant_id',useRestaurantStore.getState().restaurant!.id)
    }

    laravelApi("public/data/states")
      .then((response) => setStates(response.data))
      .catch((error) => console.log(error))
  }, [])
  useEffect(() => {
    setValue("building", address?.amenity ||address?.house_number|| "")
    setValue(
      "locality",
      address?.village ||
        address?.residential ||
        address?.neighbourhood ||
        address?.locality ||
        address?.road ||
        ""
    )
    setValue("suburb", address?.county || address?.suburb || "")
    setValue(
      "city",
      address?.city_district ||
        address?.city ||
        address?.town ||
      address?.hamlet ||
      address?.sub_district||
        ""
    )
    setValue("district", address?.state_district || address?.district||address?.city_district|| "")
    setValue("state", address?.state || "")
    setValue("postcode", address?.postcode || 0)
    setValue("lat", markerPostion?.lat || 0.0)
    setValue("lng", markerPostion?.lng || 0.0)
  }, [address])
  useEffect(() => {
    if (getValues("state")) {
      laravelApi(`public/data/districts?state=${getValues("state")}`)
        .then((response) => setDistricts(response.data))
        .catch((error) => console.log(error))
    }
  }, [watch("state")])
  async function submit(addressForm: RestaurantAddressForm) {
    try {
      const resonse = await submitRestaurantAddress(addressForm)
      if (resonse.status === 201) {
        toast('Address Registerd', { description: "succesfully added your location to our server" })
        if(localStorage.getItem('context_id'))
          await fetchRestaurant(localStorage.getItem('context_id')!,true)
        navigate("../license")
      }

    }
    catch (error) {
      const err = error as AxiosError
    if (err.response?.status === 422)
        toast('Unable to Process', { description: "Sorry but there is problem while prcessing you request please rechek and submit again" })
      else if (err.response?.status === 403)
        toast("Address write failed", { description: "You are not authorised to do this action" })
    }
  }

  return (
    <Card className="max-w-300 min-w-260">
      <Button className="fixed top-10 right-0 w-10 h-10"
        onClick={() => (navigator.geolocation.getCurrentPosition((position) => { setMarkerPosition({ 'lat':position.coords.latitude,'lng':position.coords.longitude }) }))}

      >
        <LocateFixedIcon size={10}
         /></Button>
      <CardHeader>
        <CardTitle>Basic Detail!</CardTitle>

        <CardDescription>Fill the form to get started</CardDescription>
      </CardHeader>
      <CardContent>
        <form
          id="registration-form"
          onSubmit={handleSubmit(submit)}
        >
          <Input
          hidden
            {...register("restaurant_id", { required: "needed" })}
          />
          <div className="grid grid-cols-2 gap-2">
            <Controller
              name="state"
              control={control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel htmlFor="input-field-state">State</FieldLabel>

                  <Combobox items={states} {...field} id={field.name}>
                    <ComboboxInput placeholder="New Delhi" />
                    <ComboboxContent>
                      <ComboboxEmpty>No items found.</ComboboxEmpty>
                      <ComboboxList>
                        {(item) => (
                          <ComboboxItem
                            key={item}
                            value={item}
                            onClick={() => {
                              setValue("state", item)
                            }}
                          >
                            {item}
                          </ComboboxItem>
                        )}
                      </ComboboxList>
                    </ComboboxContent>
                  </Combobox>
                  <FieldDescription>select state</FieldDescription>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Field>
              <FieldLabel htmlFor="input-field-postcode">PostCode</FieldLabel>
              <Input
                id="input-field-postcode"
                placeholder="your postalcode"
                type="tel"
                {...register("postcode", {
                  required: "postcode can't be empty",
                  minLength: {
                    value: 6,
                    message: "postcode in india is of 6 number",
                  },
                  maxLength: 6,
                })}
              />
              <FieldDescription>{errors.postcode?.message}</FieldDescription>
            </Field>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <Controller
                name="district"
                control={control}
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel htmlFor="input-field-district">
                      District
                    </FieldLabel>

                    <Combobox items={districts} {...field} id={field.name} >
                      <ComboboxInput placeholder="Your District" />
                      <ComboboxContent>
                        <ComboboxEmpty >No items found.</ComboboxEmpty>

                        <ComboboxList  >
                          {(item) => (
                            <ComboboxItem
                              key={item.district}
                              value={item.district}
                              onClick={() =>
                                item.district &&
                                setMarkerPosition({
                                  lat: item.latitude,
                                  lng: item.longitude,
                                })
                              }
                            >
                              {item.district}
                            </ComboboxItem>
                          )}
                        </ComboboxList>
                      </ComboboxContent>
                    </Combobox>
                    <FieldDescription>select your district</FieldDescription>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Field>
                <FieldLabel htmlFor="input-field-building">House</FieldLabel>
                <Input
                  id="input-field-building"
                  placeholder="house"
                  type="text"
                  {...register("building", {
                    required: "building information can't be empty",
                  })}
                />

                <FieldDescription>{errors.building?.message}</FieldDescription>
              </Field>
              <Field>
                <FieldLabel htmlFor="input-field-locality">
                  Localty/Village
                </FieldLabel>
                <Input
                  id="input-field-locality"
                  placeholder="village or locality name"
                  type="text"
                  {...register("locality", {
                    required: "locality can't be empty",
                  })}
                />
                <FieldDescription>{errors.locality?.message}</FieldDescription>
              </Field>
              <Field>
                <FieldLabel htmlFor="input-field-suburb">Suburb</FieldLabel>
                <Input
                  id="input-field-"
                  placeholder="suburb"
                  type="text"
                  {...register("suburb")}
                />
                <FieldDescription>{errors.suburb?.message}</FieldDescription>
              </Field>
              <Field>
                <FieldLabel htmlFor="input-field-city">City</FieldLabel>
                <Input
                  id="input-field-city"
                  placeholder="city"
                  type="city"
                  {...register("city", { required: "city can't be empty" })}
                />
                <FieldDescription>{errors.city?.message}</FieldDescription>
              </Field>

            </div>
            <OSMComponent
              className="h-[326px] max-h-full w-full max-w-full"
              markerPosition={markerPostion}
              setMarkerPosition={setMarkerPosition}
              setAddress={setAddress}
            />
          </div>
          <Input
            hidden
            {...register("lat", { required: "this field is requird" })}
          />
          <Input
            hidden
            {...register("lng", { required: "this field is required" })}
          />
        </form>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Button
          type="submit"
          className="w-full"
          form="registration-form"
          variant={"outline"}
        >
          register address
        </Button>
      </CardFooter>
    </Card>
  )
}
