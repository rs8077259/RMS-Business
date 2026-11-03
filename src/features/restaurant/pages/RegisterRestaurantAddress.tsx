import {
  Card,
  CardContent,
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
  type location_detail,
} from "@/components/map/Leaflet"

import { useEffect, useState } from "react"
import { useNavigate, useOutletContext, useParams } from "react-router"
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
import fetchRestaurant from "@/utils/fetchrestaurant"
import { FormIcon, LocateFixedIcon, MapIcon } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { fetch_location_ditail } from "@/utils/fetchLocation"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog"
import type { AppLayoutContext } from "../types/type"
export default function RegisterRestaurantAddress() {
  const params = useParams<{ id: string }>()
  const [markerPostion, setMarkerPosition] = useState<latlong | null>(null)
  const [districts, setDistricts] = useState([])
  const [states, setStates] = useState([])
  const [address, setAddress] = useState<Address | null>(null)
  const navigate = useNavigate()
  const [tempAddress, setTempAddress] = useState<Address | null>(null)
  const [tab,setTab]=useState('map')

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
  const [alertOpen, setAlertOpen] = useState(false);
  const {setCurrentStep } = useOutletContext<AppLayoutContext>();

  useEffect(function () {
    fetch_location_ditail(markerPostion).then((detail: location_detail) => {
      if (markerPostion) {
        setTempAddress(detail.address)
        setAlertOpen(true)
      }

      })
      },[markerPostion,setMarkerPosition])
  useEffect(() => {
    if (!useRestaurantStore.getState().restaurant) {
      if (params.id) {
        fetchRestaurant(params.id).then(()=>{setValue("restaurant_id", useRestaurantStore.getState().restaurant!.id)})

      }
    } else {
      setValue("restaurant_id", useRestaurantStore.getState().restaurant!.id)
    }

    laravelApi("public/data/states")
      .then((response) => setStates(response.data))
      .catch((error) => console.log(error))
  }, [])
  useEffect(() => {
    setValue("building", address?.amenity || address?.house_number || "")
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
        address?.sub_district ||
        ""
    )
    setValue(
      "district",
      address?.state_district ||
        address?.district ||
        address?.city_district ||
        ""
    )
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
        toast("Address Registerd", {
          description: "succesfully added your location to our server",
        })
        if (params.id) await fetchRestaurant(params.id, true)
        setCurrentStep(3)
        navigate(`../license`)
      }
    } catch (error) {
      const err = error as AxiosError
      if (err.response?.status === 422)
        toast("Unable to Process", {
          description:
            "Sorry but there is problem while prcessing you request please rechek and submit again",
        })
      else if (err.response?.status === 403)
        toast("Address write failed", {
          description: "You are not authorised to do this action",
        })
    }
  }

  return (
    <Card className="sm:w-[85%] md:min-w-[350px] max-h-[800px] m-auto my-7 p-2 md:max-w-[500px] dark:bg-background ring-0">

      <Button
        className="fixed top-10 right-0 h-10 w-10"
        onClick={() =>
          navigator.geolocation.getCurrentPosition((position) => {
            setMarkerPosition({
              lat: position.coords.latitude,
              lng: position.coords.longitude,
            })
          })
        }
      >
        <LocateFixedIcon size={10} />
      </Button>
      <CardHeader className="text-center">
        <CardTitle className="text-xl font-bold">Register Address</CardTitle>
      </CardHeader>
      <CardContent>
        <AlertDialog open={alertOpen} onOpenChange={setAlertOpen}>
                    <AlertDialogContent className="z-[99999]">
                      <AlertDialogHeader>
                        <AlertDialogTitle>Address Autofill</AlertDialogTitle>
                        <AlertDialogDescription>
                          Do you want to autofill your address based on your current location,all previous value will be removed
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>I'll fill it my own</AlertDialogCancel>
                        <AlertDialogAction onClick={()=>{setAddress (tempAddress)}}>Fill it</AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
        <Tabs value={tab} onValueChange={value=>setTab(value)}>
          <TabsList className="my-3">

            <TabsTrigger value="map">
              <MapIcon />
              Choose from map
            </TabsTrigger>
            <TabsTrigger value="form">
              <FormIcon />
              Fill Form
            </TabsTrigger>
          </TabsList>
          <TabsContent value="form" >
            <form id="registration-form" onSubmit={handleSubmit(submit)}>
              <Input
                hidden
                {...register("restaurant_id", { required: "needed" })}
              />

                <Field>
                  <FieldLabel htmlFor="input-field-building">House</FieldLabel>
                  <Input
                    id="input-field-building"
                  placeholder="house"
                  autoComplete="off"
                    type="text"
                    {...register("building", {
                      required: "building information can't be empty",
                    })}
                  />

                  <FieldDescription>
                    {errors.building?.message}
                  </FieldDescription>
                </Field>
                <Field>
                  <FieldLabel htmlFor="input-field-locality">
                    Localty/Village
                  </FieldLabel>
                <Input
                  autoComplete="off"
                    id="input-field-locality"
                    placeholder="village or locality name"
                    type="text"
                    {...register("locality", {
                      required: "locality can't be empty",
                    })}
                  />
                  <FieldDescription>
                    {errors.locality?.message}
                  </FieldDescription>
                </Field>
                <Field>
                  <FieldLabel htmlFor="input-field-suburb">Suburb</FieldLabel>
                  <Input
                  id="input-field-"
                  autoComplete="off"
                    placeholder="suburb"
                    type="text"
                    {...register("suburb")}
                  />
                  <FieldDescription>{errors.suburb?.message}</FieldDescription>
                </Field>
                <Field>
                  <FieldLabel htmlFor="input-field-city">City</FieldLabel>
                <Input
                  autoComplete="off"
                    id="input-field-city"
                    placeholder="city"
                    type="city"
                    {...register("city", { required: "city can't be empty" })}
                  />
                  <FieldDescription>{errors.city?.message}</FieldDescription>
                </Field>
                <Field>
                  <FieldLabel htmlFor="input-field-postcode">
                    PostCode
                  </FieldLabel>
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
                  />
                  <FieldDescription>
                    {errors.postcode?.message}
                  </FieldDescription>
                </Field>
              <Input
                hidden
                {...register("lat", { required: "this field is requird" })}
              />
              <Input
                hidden
                {...register("lng", { required: "this field is required" })}
              />
            </form>
          </TabsContent>
          <TabsContent value="map">
            <Controller
                          name="state"
                          control={control}
                          render={({ field, fieldState }) => (
                            <Field>
                              <FieldLabel htmlFor="input-field-state">State</FieldLabel>

                              <Combobox items={states} {...field} id={field.name} onValueChange={()=>{setValue('district','')}} >
                                <ComboboxInput placeholder="New Delhi" />
                                <ComboboxContent side="top">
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

                          <Controller
                            name="district"
                            control={control}
                            render={({ field, fieldState }) => (
                              <Field>
                                <FieldLabel htmlFor="input-field-district">
                                  District
                                </FieldLabel>

                                <Combobox items={districts} {...field} id={field.name} onValueChange={(value)=>setValue('district',value!)}>
                                  <ComboboxInput placeholder="Your District" />
                                  <ComboboxContent side="top" className='z-[99999999]'>
                                    <ComboboxEmpty>No items found.</ComboboxEmpty>

                                    <ComboboxList >
                                      {(item) => (
                                        <ComboboxItem
                                          key={item.district}
                                          value={item.district}
                                          onClick={() => {
                                            return item.district &&
                                            setMarkerPosition({
                                              lat: item.latitude,
                                              lng: item.longitude,
                                            })}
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


            <OSMComponent
              className="h-[326px] max-h-full w-full max-w-full"
              markerPosition={markerPostion}
              setMarkerPosition={setMarkerPosition}
            />

          </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        {tab==='map'?<Button className="ml-auto" onClick={()=>setTab('form')}>See in form</Button>:<Button type="submit" className="w-full py-3" form="registration-form">
          register address
        </Button>}

      </CardFooter>
    </Card>
  )
}
