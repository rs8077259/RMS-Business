import React, { useEffect, useMemo, useState } from "react"
import { useParams } from "react-router"
import {
  Citrus,
  Clock,
  Download,
  EllipsisVertical,
  FileSpreadsheet,
  Image as ImageIcon,
  Search,
  Upload,
  UtensilsCrossed,
  X,
} from "lucide-react"

import Loader from "@/components/loader-ui/Loader"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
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
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import laravelAuthApi from "@/lib/authApi"
import type { Food, FoodImages } from "@/types/foodMenu"
import vegLogo from "@/assets/images/veg.png"
import nonvegLogo from "@/assets/images/nonveg.png"
import UploadFoodImages from "./UploadFoodIages"

export default function FoodMenu() {
  const params = useParams()
  const [submitting, setSubmitting] = useState(false)
  const [loading, setLoading] = useState(true)
  const [foodList, setFoodList] = useState<Food[] | undefined>()
  const [searchQuery, setSearchQuery] = useState("")

  function fetch_food() {
    setLoading(true)
    laravelAuthApi
      .get(`restaurant/${params.id}/foodmenu`)
      .then((response) => {
        setFoodList(response.data)
      })
      .finally(() => {
        setLoading(false)
      })
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitting(true)
    const formData = new FormData(event.currentTarget)

    laravelAuthApi
      .post(`/restaurant/${params.id}/foodmenu`, formData)
      .then(() => {
        fetch_food()
      })
      .finally(() => {
        setSubmitting(false)
      })
  }

  useEffect(() => {
    fetch_food()
  }, [params.id])

  const filteredFood = useMemo(() => {
    if (!foodList) return []
    const q = searchQuery.trim().toLowerCase()
    if (!q) return foodList
    return foodList.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.meal_type?.type?.toLowerCase().includes(q) ||
        item.food_type?.type?.toLowerCase().includes(q)
    )
  }, [foodList, searchQuery])

  const isVegType = (type?: string) =>
    type === "veg" || type === "vegan" || type === "jain"

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 p-4 md:p-8">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Food Menu</h1>
          <p className="text-muted-foreground text-sm">
            Manage your restaurant dishes, pricing, taste profiles, and photos.
          </p>
        </div>

        {/* Bulk Spreadsheet Import / Export Dialog */}
        <Dialog>
          <DialogTrigger asChild>
            <Button className="w-fit gap-2 bg-emerald-600 text-white hover:bg-emerald-700">
              <FileSpreadsheet className="h-4 w-4" />
              Import / Export Sheet
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader className="items-center text-center">
              <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <FileSpreadsheet className="h-6 w-6" />
              </div>
              <DialogTitle>Spreadsheet Menu Manager</DialogTitle>
              <DialogDescription>
                Download a template or upload a spreadsheet to bulk update your
                menu.
              </DialogDescription>
            </DialogHeader>

            <Tabs defaultValue="download" className="mt-2 w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="download" className="gap-2">
                  <Download className="h-4 w-4" />
                  Download
                </TabsTrigger>
                <TabsTrigger value="upload" className="gap-2">
                  <Upload className="h-4 w-4" />
                  Upload
                </TabsTrigger>
              </TabsList>

              <TabsContent value="download" className="mt-4">
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    variant="outline"
                    className="flex h-32 flex-col items-center justify-center gap-2 border-dashed p-4 text-center whitespace-normal"
                  >
                    <FileSpreadsheet className="text-muted-foreground h-6 w-6" />
                    <span className="font-semibold">Blank Template</span>
                    <span className="text-muted-foreground text-xs">
                      Empty headers for new items
                    </span>
                  </Button>

                  <Button
                    variant="outline"
                    className="flex h-32 flex-col items-center justify-center gap-2 border-emerald-200 bg-emerald-50/50 p-4 text-center whitespace-normal hover:bg-emerald-100/60"
                  >
                    <Download className="h-6 w-6 text-emerald-600" />
                    <span className="font-semibold text-emerald-950">
                      Filled Sheet
                    </span>
                    <span className="text-xs text-emerald-700">
                      Export current menu ({foodList?.length ?? 0} items)
                    </span>
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="upload" className="mt-4">
                <form
                  onSubmit={handleSubmit}
                  id="spreadsheetform"
                  className="space-y-4"
                >
                  <div className="bg-muted/30 flex flex-col items-center justify-center rounded-lg border border-dashed p-6 text-center">
                    <Upload className="text-muted-foreground mb-2 h-6 w-6" />
                    <p className="mb-3 text-sm font-medium">
                      Select an Excel or CSV file
                    </p>
                    <Input
                      type="file"
                      name="spreadsheet"
                      accept=".xlsx,.xls,.csv"
                      required
                      className="cursor-pointer bg-background"
                    />
                  </div>

                  <div className="flex justify-end">
                    <Loader show={submitting} displayText="Uploading sheet...">
                      <Button
                        form="spreadsheetform"
                        type="submit"
                        className="w-full gap-2 bg-emerald-600 hover:bg-emerald-700"
                      >
                        <Upload className="h-4 w-4" />
                        Upload Spreadsheet
                      </Button>
                    </Loader>
                  </div>
                </form>
              </TabsContent>
            </Tabs>
          </DialogContent>
        </Dialog>
      </div>

      {/* Main Card */}
      <Card className="shadow-sm">
        <CardHeader className="flex flex-col gap-4 border-b pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle className="text-lg">Catering & Menu Items</CardTitle>
            <CardDescription>
              Showing {filteredFood.length} of {foodList?.length ?? 0} dishes
            </CardDescription>
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-72">
            <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
            <Input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dish or meal type..."
              className="pr-8 pl-9"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="text-muted-foreground hover:text-foreground absolute top-1/2 right-2.5 -translate-y-1/2"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/40 hover:bg-muted/40">
                  <TableHead className="pl-6">Dish Name</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Prep Time</TableHead>
                  <TableHead className="hidden sm:table-cell">Food Type</TableHead>
                  <TableHead className="hidden md:table-cell">
                    Meal Type
                  </TableHead>
                  <TableHead className="hidden text-center sm:table-cell">
                    Tastes
                  </TableHead>
                  <TableHead className="hidden text-center sm:table-cell">
                    Photos
                  </TableHead>
                  <TableHead className="pr-6 text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell
                      colSpan={8}
                      className="text-muted-foreground h-36 text-center"
                    >
                      Loading menu items...
                    </TableCell>
                  </TableRow>
                ) : filteredFood.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="h-44 text-center">
                      <div className="flex flex-col items-center justify-center gap-2">
                        <UtensilsCrossed className="text-muted-foreground/60 h-8 w-8" />
                        <p className="font-medium">No dishes found</p>
                        <p className="text-muted-foreground text-sm">
                          {searchQuery
                            ? `No results matching "${searchQuery}".`
                            : "Upload a spreadsheet to populate your menu."}
                        </p>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredFood.map((value: Food, indexnum: number) => {
                    const veg = isVegType(value.food_type?.type)
                    const imageCount = value.images?.length ?? 0

                    return (
                      <TableRow
                        key={value.id ?? indexnum}
                        className="hover:bg-muted/30 transition-colors"
                      >
                        <TableCell className="pl-6 font-medium">
                          <div className="flex items-center gap-2.5">
                            <img
                              src={veg ? vegLogo : nonvegLogo}
                              alt={value.food_type?.type}
                              className="h-4 w-4 shrink-0 sm:hidden"
                            />
                            <span>{value.name}</span>
                          </div>
                        </TableCell>

                        <TableCell className="font-medium tabular-nums">
                          ₹{value.price}
                        </TableCell>

                        <TableCell className="text-muted-foreground whitespace-nowrap">
                          <span className="inline-flex items-center gap-1.5 text-sm">
                            <Clock className="h-3.5 w-3.5" />
                            {value.cooking_time}
                          </span>
                        </TableCell>

                        <TableCell className="hidden sm:table-cell">
                          <img
                            src={veg ? vegLogo : nonvegLogo}
                            alt={value.food_type?.type}
                            className="h-4 w-4"
                          />
                        </TableCell>

                        <TableCell className="hidden capitalize md:table-cell">
                          {value.meal_type?.type}
                        </TableCell>

                        {/* Tastes Popover */}
                        <TableCell className="hidden text-center sm:table-cell">
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-8 gap-1.5 px-2.5"
                              >
                                <Citrus className="h-4 w-4 text-amber-500" />
                                <span className="text-muted-foreground text-xs">
                                  {value.taste_categories?.length || 0}
                                </span>
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent align="center" className="w-60 p-3">
                              <PopoverHeader className="mb-2">
                                <PopoverTitle className="text-sm font-semibold">
                                  Taste Profile
                                </PopoverTitle>
                              </PopoverHeader>
                              {value.taste_categories?.length ? (
                                <Table>
                                  <TableHeader>
                                    <TableRow>
                                      <TableHead className="h-8 text-xs">
                                        Taste
                                      </TableHead>
                                      <TableHead className="h-8 text-right text-xs">
                                        Intensity
                                      </TableHead>
                                    </TableRow>
                                  </TableHeader>
                                  <TableBody>
                                    {value.taste_categories.map((t, idx) => (
                                      <TableRow key={idx}>
                                        <TableCell className="py-1.5 text-xs capitalize">
                                          {t.taste}
                                        </TableCell>
                                        <TableCell className="py-1.5 text-right text-xs font-medium tabular-nums">
                                          {t.value}
                                        </TableCell>
                                      </TableRow>
                                    ))}
                                  </TableBody>
                                </Table>
                              ) : (
                                <p className="text-muted-foreground py-2 text-center text-xs">
                                  No taste notes added.
                                </p>
                              )}
                            </PopoverContent>
                          </Popover>
                        </TableCell>

                        {/* Images Dialog */}
                        <TableCell className="hidden text-center sm:table-cell">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-8 gap-1.5 px-2.5"
                              >
                                <ImageIcon
                                  className={`h-4 w-4 ${
                                    imageCount > 0
                                      ? "text-blue-600"
                                      : "text-muted-foreground"
                                  }`}
                                />
                                <span className="text-muted-foreground text-xs tabular-nums">
                                  {imageCount}
                                </span>
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-lg">
                              <DialogHeader>
                                <DialogTitle>
                                  Photos — {value.name}
                                </DialogTitle>
                                <DialogDescription>
                                  Browse or upload photos for this dish.
                                </DialogDescription>
                              </DialogHeader>

                              <div className="my-4 flex w-full items-center justify-center">
                                {imageCount > 0 ? (
                                  <Carousel className="w-64 sm:w-80">
                                    <CarouselContent>
                                      {value.images?.map(
                                        (current: FoodImages) => (
                                          <CarouselItem key={current.id}>
                                            <div className="overflow-hidden rounded-lg border">
                                              <img
                                                src={current.url}
                                                alt={value.name}
                                                className="h-64 w-64 object-cover sm:h-80 sm:w-80"
                                              />
                                            </div>
                                          </CarouselItem>
                                        )
                                      )}
                                    </CarouselContent>
                                    <CarouselPrevious />
                                    <CarouselNext />
                                  </Carousel>
                                ) : (
                                  <div className="bg-muted/30 flex h-44 w-full flex-col items-center justify-center rounded-lg border border-dashed text-center">
                                    <ImageIcon className="text-muted-foreground/60 mb-1.5 h-8 w-8" />
                                    <p className="text-muted-foreground text-sm">
                                      No images uploaded yet
                                    </p>
                                  </div>
                                )}
                              </div>

                              <UploadFoodImages
                                food={value}
                                setFoodList={setFoodList}
                              />
                            </DialogContent>
                          </Dialog>
                        </TableCell>

                        {/* Row Actions */}
                        <TableCell className="pr-6 text-right">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            aria-label="More actions"
                          >
                            <EllipsisVertical className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    )
                  })
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
