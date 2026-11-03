import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogOverlay,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { useForm } from "react-hook-form"
import { Input } from "@/components/ui/input"
import {
  Tags,
  TagsContent,
  TagsGroup,
  TagsInput,
  TagsItem,
  TagsList,
  TagsTrigger,
  TagsValue,
} from "@/components/kibo-ui/tags"
import { useEffect, useState } from "react"
import { useRestaurantStore } from "@/store/restaurantStore"
import { Check, Hourglass, Plus, Users } from "lucide-react"
import { cn } from "cn"
import * as z from "zod"
import laravelAuthApi from "@/lib/authApi"
import { useParams } from "react-router"
import { Spinner } from "@/components/ui/spinner"
import Page from "../components/Dashboard/Page"
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { permissionsToGen } from "../utils/permissions"
import EmployeeTable from "../components/EmployeeTable"
import { toast } from "sonner"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import PendingEmployeeTable from "../components/PendingEmployeeTable"
import { zodResolver } from "@hookform/resolvers/zod";

export default function Employees() {
  const params = useParams<{ id: string }>()
  const zodvalidation = z.object({
    email: z.email("Email Required"),
    permissions: z.array(z.string(), "permission can't be empty").min(1),
  })
  const [selected, setSelected] = useState<string[]>(["restaurant.view"])
  const [submitting, setSubmitting] = useState(false)
  const restaurant = useRestaurantStore((state) => state.restaurant)
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<z.infer<typeof zodvalidation>>({
    defaultValues: {
      email: undefined,
      permissions: [],
    },
    resolver:zodResolver(zodvalidation)
  })

  useEffect(() => {

    setValue("permissions", selected)

  }, [])
  useEffect(() => {
    setValue("permissions", selected)
  }, [selected, setSelected])

  function toggle(permission: string) {
    if (permission === "restaurant.view") {
      if (selected.includes(permission)) {
        alert(
          "can't remove the 'restaurant.view' permission it's the most baic and required "
        )
        return
      }
    }
    setSelected((current) =>
      current.includes(permission)
        ? current.filter((item) => item !== permission)
        : [...current, permission]
    )
  }
  const remove = (value: string) => {
    if (value === "restaurant.view") {
      alert(
        "can't remove the 'restaurant.view' permission it's the most baic and required "
      )
      return
    }
    setSelected((current) => current.filter((item) => item !== value))
  }

  return (
    <Page title="Employees">
      <Card className="mx-auto mt-20 max-w-280 rounded-sm">
        <div className="flex h-full w-full flex-col">
          <CardHeader>
            <CardTitle>Manage Employee</CardTitle>
            <CardAction>
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="text-[13px] font-bold">
                    <Plus /> users
                  </Button>
                </DialogTrigger>
                <DialogOverlay className="absolute inset-0" />
                <DialogContent onPointerDownOutside={(e) => e.preventDefault()}>
                  <form
                    onSubmit={handleSubmit(
                      (data: z.infer<typeof zodvalidation>) => {
                        setSubmitting(true)
                        laravelAuthApi
                          .post(`restaurant/${params.id}/employee`, data)
                          .then(res => {
                            if (res.status === 200) {
                              toast.success('Successfully created a request to add user')
                            }
                          })
                          .finally(() => setSubmitting(false))
                      }
                    )}
                    id="registration-form"
                  >
                    <Field>
                      <FieldLabel htmlFor="input-field-name">
                        email of user:
                      </FieldLabel>
                      <Input
                        autoComplete="off"
                        id="input-field-name"
                        placeholder="example@rms.business"
                        type="text"
                        {...register("email", {
                          required: "email can't be empty",
                        })}
                      />
                      <FieldDescription>
                        {errors.email?.message}
                      </FieldDescription>
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="input-field-name">
                        permissions:
                      </FieldLabel>
                      <Tags>
                        <TagsTrigger>
                          {selected.map((value) => {
                            const tag = restaurant?.permissions.find(
                              (val) => val === value
                            )
                            return (
                              <TagsValue
                                key={tag}
                                onRemove={() => remove(tag!)}
                              >
                                {tag && tag in permissionsToGen ? permissionsToGen[tag as keyof typeof permissionsToGen]: tag}
                              </TagsValue>
                            )
                          })}
                        </TagsTrigger>
                        <TagsContent className="">
                          <TagsInput placeholder="type permission here..." />
                          <TagsList>
                            <TagsGroup heading="Permissions">
                              {restaurant?.permissions.map((v) => {
                                return (

                                  <TagsItem
                                    key={v}
                                    value={v}
                                    onSelect={() => toggle(v)}
                                  >
                                    <Check
                                      className={cn(
                                        "size-4",
                                        selected.includes(v)
                                          ? "opacity-100"
                                          : "opacity-0"
                                      )}
                                    />
                                    {v && v in permissionsToGen ? permissionsToGen[v as keyof typeof permissionsToGen]:v}
                                  </TagsItem>
                                )
                              })}
                            </TagsGroup>
                          </TagsList>
                        </TagsContent>
                      </Tags>
                      <FieldDescription>
                        {errors.permissions?.message}
                      </FieldDescription>
                    </Field>
                    <Button disabled={submitting} className="ml-69">
                      {submitting ? <Spinner /> : <Plus />} Add Employee
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </CardAction>
          </CardHeader>
          <CardContent className="flex-1">
            <Tabs defaultValue='employees'>
              <TabsList>
                <TabsTrigger value="employees">
                  <Users />
                  Employees
                </TabsTrigger>
                <TabsTrigger value="pending">
                  <Hourglass />
                  Pending Request
                </TabsTrigger>
              </TabsList>
              <TabsContent value="employees">
                <EmployeeTable/>
              </TabsContent>
              <TabsContent value="pending">
                <PendingEmployeeTable/>
              </TabsContent>
            </Tabs>

          </CardContent>
        </div>
      </Card>
    </Page>
  )
}
