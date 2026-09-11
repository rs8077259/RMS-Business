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
import { useState } from "react"
import { useRestaurantStore } from "@/store/restaurantStore"
import { Check, Plus } from "lucide-react"
import { cn } from "cn"
import * as z from "zod"
import laravelAuthApi from "@/lib/authApi"
import { useParams } from "react-router"

export default function Employees() {
  const params = useParams<{id:string}>()
  const permission = z.object({
    email: z.email('email required'),
    permissions:z.array(z.string(),'permission can\'t be empty').min(1)
  })
  const [selected, setSelected] = useState<string[]>(['restaurant.view'])
  const restaurant = useRestaurantStore((state) => state.restaurant)
  function toggle(permission: string) {
    if (permission === 'restaurant.view') {
      if (selected.includes(permission)) {
        alert('can\'t remove the \'restaurant.view\' permission it\'s the most baic and required ')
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
    if (value === 'restaurant.view') {
         alert('can\'t remove the \'restaurant.view\' permission it\'s the most baic and required ')
         return
       }
      setSelected((current) => current.filter((item) => item !== value));
    };
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof permission>>({
    defaultValues: {
      email:undefined,
      permissions: selected,
    },
  })
  return (
    <div className="flex h-full w-full flex-col">
      <header className="min-h-[10ch]"></header>
      <main className="flex-1">
        <Dialog>
          <DialogTrigger asChild>
            <Button>add users</Button>
          </DialogTrigger>
          <DialogOverlay className="absolute inset-0" />
          <DialogContent onPointerDownOutside={(e)=>e.preventDefault()}>
            <form onSubmit={handleSubmit((data: z.infer<typeof permission>) => {
              laravelAuthApi.post(`restaurant/${params.id}/employee`, data)
            })} id="registration-form">
              <Field>
                <FieldLabel htmlFor="input-field-name">
                  email of user:
                </FieldLabel>
                <Input
                  id="input-field-name"
                  placeholder="example@rms.business"
                  type="text"
                  {...register("email", {
                    required: "email can't be empty",
                  })}
                />
                <FieldDescription>{errors.email?.message}</FieldDescription>
              </Field>
              <Field>
                <FieldLabel htmlFor="input-field-name">permissions:</FieldLabel>
                <Tags>
                  <TagsTrigger>
                    {selected.map((value) => {
                      const tag = restaurant?.permissions.find(
                        (val) => val === value
                      )
                      return <TagsValue key={tag} onRemove={()=>remove(tag!)}>{tag}</TagsValue>
                    })}
                  </TagsTrigger>
                  <TagsContent className="">
                    <TagsInput placeholder="type permission here..." />
                    <TagsList >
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
                              {v}
                            </TagsItem>
                          )
                        })}
                      </TagsGroup>
                    </TagsList>
                  </TagsContent>
                </Tags>
                <FieldDescription>{errors.permissions?.message}</FieldDescription>
              </Field>
              <Button className="ml-69"><Plus/> Add Employee</Button>
            </form>
          </DialogContent>
        </Dialog>
      </main>
    </div>
  )
}
