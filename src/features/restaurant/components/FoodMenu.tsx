import Loader from "@/components/loader-ui/Loader"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import laravelAuthApi from "@/lib/authApi"
import {
  Citrus,
  Download,
  EllipsisVertical,
  FileSpreadsheet,
  Image,
  Upload,
} from "lucide-react"
import React, { useEffect, useState } from "react"
import { useParams } from "react-router"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import type { Food, FoodImages } from "@/types/foodMenu"
import vegLogo from "@/assets/images/veg.png"
import nonvegLogo from "@/assets/images/nonveg.png"
import UploadFoodImages from "./UploadFoodIages"
export default function FoodMenu() {
  function fetch_food() {
    laravelAuthApi
      .get(`restaurant/${params.id}/foodmenu`)
      .then(function (response) {
        const data: Food[] | undefined = response.data
        setFoodList(data)
      })
  }
  const [submitting, setSubmitting] = useState(false)
  const [foodList, setFoodList] = useState<Food[] | undefined>()
  const params = useParams()
  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    setSubmitting(true)
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    laravelAuthApi
      .post(`/restaurant/${params.id}/foodmenu`, formData)
      .then((response) => {
        console.log(response.data)
        fetch_food()
      })
      .finally(() => {
        setSubmitting(false)
      })
  }

  useEffect(function () {
    fetch_food()
  }, [])
  console.log(foodList)
  return (
    <div className="h-full w-full p-4">
      <header className="">
        <CardTitle className="mt-4 ml-5 text-2xl font-semibold">
          Food Menu
        </CardTitle>

        <div className="my-9 flex flex-row items-center justify-center gap-4 sm:gap-2">
          <span>
            <Input
              type="text"
              placeholder="food name"
              className="w-50 rounded-r-none border-r-0 md:w-80"
            />
            <Button variant={"outline"} className="rounded-l-none border-l-0">
              Search
            </Button>
          </span>
        </div>
      </header>
      <main className="w-full">
        <Card className="mx-auto mt-20 max-w-280 rounded-sm">
          <div className="flex h-full w-full flex-col">
            <CardHeader>
              <CardTitle>Manage Catering</CardTitle>
              <CardAction>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="bg-green-600 hover:bg-green-700">
                      <FileSpreadsheet />
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader className="flex flex-col items-center justify-center text-center">
                      <FileSpreadsheet className="text-green-600" />
                      <DialogTitle>spreadsheet menu</DialogTitle>
                    </DialogHeader>
                    <Tabs>
                      <TabsList>
                        <TabsTrigger value="download">
                          <Download />
                          download
                        </TabsTrigger>
                        <TabsTrigger value="upload">
                          <Upload />
                          upload
                        </TabsTrigger>
                      </TabsList>
                      <TabsContent value="download">
                        <h4 className="text-center text-xl font-semibold">
                          download spreadsheet
                        </h4>
                        <div className="mt-4 flex h-40 w-full flex-row items-center justify-center gap-3">
                          <Button className="h-40 w-40" variant={"outline"}>
                            Blank Sheet
                          </Button>
                          <Button className="h-40 w-40 bg-blue-600">
                            Filled Sheet
                          </Button>
                        </div>
                      </TabsContent>
                      <TabsContent value="upload">
                        <h4 className="text-center text-xl font-semibold">
                          upload spreadsheet
                        </h4>
                        <div className="mt-4 flex h-40 w-full flex-row items-center justify-center gap-3">
                          <form onSubmit={handleSubmit} id="spreadsheetform">
                            <Input type="file" name="spreadsheet" required />
                          </form>
                          <Loader
                            show={submitting}
                            displayText="uploading exel"
                          >
                            <Button form="spreadsheetform" type="submit">
                              <Upload />
                            </Button>
                          </Loader>
                        </div>
                      </TabsContent>
                    </Tabs>
                  </DialogContent>
                </Dialog>
              </CardAction>
            </CardHeader>
            <CardContent>
              <Table className="overflow-x-scroll">
                <TableCaption>list of food your restaurant offers</TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Time</TableHead>
                    <TableHead className="hidden sm:table-cell">
                      Food Type
                    </TableHead>
                    <TableHead className="hidden sm:table-cell">
                      Meal Type
                    </TableHead>
                    <TableHead className="hidden sm:table-cell">
                      Taste
                    </TableHead>
                    <TableHead className="hidden sm:table-cell">
                      Images
                    </TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {foodList?.map((value: Food, indexnum: number) => (
                    <TableRow className="hover:bg-background" key={indexnum}>
                      <TableCell>{value.name}</TableCell>
                      <TableCell>{value.price}</TableCell>
                      <TableCell>{value.cooking_time}</TableCell>
                      <TableCell
                        className="hidden w-20 sm:table-cell"
                        content=""
                      >
                        {value.food_type.type === "veg" ||
                        value.food_type.type === "vegan" ||
                        value.food_type.type === "jain" ? (
                          <img src={vegLogo} className="w-4" />
                        ) : (
                          <img src={nonvegLogo} className="w-4" />
                        )}
                      </TableCell>
                      <TableCell className="hidden sm:table-cell">
                        {value.meal_type.type}
                      </TableCell>
                      <TableCell className="hidden sm:table-cell">
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button variant="ghost">
                              <Citrus />
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent align="start">
                            <PopoverHeader>
                              <PopoverTitle>Tastes</PopoverTitle>
                            </PopoverHeader>
                            <Table>
                              <TableHeader>
                                <TableRow>
                                  <TableHead>Taste</TableHead>
                                  <TableHead>Intecity</TableHead>
                                </TableRow>
                              </TableHeader>
                              <TableBody>
                                {value.taste_categories?.map((value, index) => (
                                  <TableRow key={index}>
                                    <TableCell>{value.taste}</TableCell>
                                    <TableCell>{value.value}</TableCell>
                                  </TableRow>
                                ))}
                              </TableBody>
                            </Table>
                          </PopoverContent>
                        </Popover>
                      </TableCell>
                      <TableCell className="hidden sm:table-cell">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant={"ghost"}>
                              <Image />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="sm:max-w-[80%] md:min-w-[600px]">
                            <DialogHeader className="text-center text-xl font-bold">
                              Images for: {value.name}
                            </DialogHeader>
                            <div className="mt-5 flex w-full items-center justify-center">
                              {value.images?.length ? (
                                <Carousel className="w-60 md:w-90">
                                  <CarouselContent>
                                    {value.images.map((current: FoodImages) => {
                                      return (
                                        <CarouselItem key={current.id}>
                                          <img
                                            src={current.url}
                                            className="h-60 w-60 md:h-90 md:w-90"
                                          />
                                        </CarouselItem>
                                      )
                                    })}
                                  </CarouselContent>
                                  <CarouselPrevious />
                                  <CarouselNext />
                                </Carousel>
                              ) : (
                                "No images"
                              )}
                            </div>

                            <UploadFoodImages
                              food={value}
                              setFoodList={setFoodList}
                            />
                          </DialogContent>
                        </Dialog>
                      </TableCell>
                      <TableCell>
                        <EllipsisVertical />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </div>
        </Card>
      </main>
    </div>
  )
}
