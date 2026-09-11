import ImageFileUpload from "@/components/file-upload-special-6"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverHeader, PopoverTrigger } from "@/components/ui/popover"
import laravelAuthApi from "@/lib/authApi"
import type { Food } from "@/types/foodMenu"
import { PlusIcon } from "@phosphor-icons/react/dist/ssr"
import { Upload } from "lucide-react"
import type React from "react"
import { useParams } from "react-router"

export default function UploadFoodImages({food,setFoodList }:{ food: Food,setFoodList:React.Dispatch<React.SetStateAction<Food[]|undefined>> }) {
  const params = useParams()
  function uploadImages(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    laravelAuthApi
      .post(`/restaurant/${params.id}/foodmenu/images`, formData)
      .then((res) => {
        if (res.data) {
          if (setFoodList) {
            setFoodList(foodl => foodl?.map((value) => {
              if (value.id === food.id) {
                if(value.images)
                  value.images = [...value.images,...res.data]
                else
                  value.images = res.data
              }
              return value;

            }))
          }
        }
      })
  }
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          className="absolute right-6 bottom-3 h-10 w-10 rounded-full"
          variant={"secondary"}
        >
          <PlusIcon />
        </Button>
      </PopoverTrigger>
      <PopoverContent>
        <PopoverHeader className="text-center">for:<b>{food.name}</b></PopoverHeader>
        <form onSubmit={uploadImages}>
          <div className="flex flex-col items-center justify-center py-2 gap-1">
            <input type="text" required hidden value={food.id} name="food_id" />
            <ImageFileUpload name="images[]"/>
            <Button><Upload /> Upload</Button>
          </div>
        </form>
      </PopoverContent>
    </Popover>
  )
}
