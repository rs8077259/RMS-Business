import BusinessCard from "@/components/dashboard/BusinessCard";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { DrawerContent, DrawerHeader, DrawerTitle } from "@/components/ui/drawer";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { ItemGroup } from "@/components/ui/item";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useBusinessStore } from "@/store/businessStore";
import { Building2, Utensils } from "lucide-react";
import { useState, type Dispatch, type SetStateAction } from "react";
export default function BusinessDrawer({ setOpen }: { setOpen: Dispatch<SetStateAction<boolean>> }) {
  const business = useBusinessStore((state) => state.business)
  const [search, setSearch] = useState("");

  return(
  <DrawerContent className="black:bg-background">
    <DrawerHeader>
      <DrawerTitle className="font-bold text-xl">Select Business</DrawerTitle>
      </DrawerHeader>
      <div className="p-4">
        <Tabs defaultValue="restaurant">
          <TabsList>
            <TabsTrigger value="restaurant">
              <Utensils/>
              Restaurants
            </TabsTrigger>
            <TabsTrigger value="franchise">
              <Building2 />
              Francise
            </TabsTrigger>
          </TabsList>
          <TabsContent value="restaurant">
            <Card className="ring-0 bg-transparent dark:bg-transparent h-full flex flex-col">
              <CardHeader>
                <Field orientation="horizontal">
                  <Input type="search" placeholder="Search..." value={search} onChange={(event) => {
                    setSearch(event.target.value)
                      }} />
                      <Button>Search</Button>
                    </Field>
              </CardHeader>

              <ItemGroup className="h-[59vh] overflow-y-auto">
                {business?.restaurants?.map((restaurant, key) => {
                  if (search) {
                    if (restaurant.name?.toLocaleLowerCase().includes(search.toLowerCase()))
                      return <BusinessCard
                        name={
                          restaurant.name &&
                          restaurant.name[0].toUpperCase() +
                          restaurant.name.slice(1)
                        }
                        address={
                          restaurant.address &&
                          `${restaurant.address.locality}, ${restaurant.address.city}, ${restaurant.address.district.district}, ${restaurant.address.district.state}`
                        }
                        logosrc={restaurant?.trademark?.trademark}
                        id={restaurant.id}
                        setOpen={setOpen}
                        key={key}
                      />
                  }
                  else
                    return <BusinessCard
                      name={
                        restaurant.name &&
                        restaurant.name[0].toUpperCase() +
                        restaurant.name.slice(1)
                      }
                      address={
                        restaurant.address &&
                        `${restaurant.address.locality}, ${restaurant.address.city}, ${restaurant.address.district.district}, ${restaurant.address.district.state}`
                      }
                      logosrc={restaurant?.trademark?.trademark}
                      id={restaurant.id}
                      setOpen={setOpen}
                      key={key}
                    />
                  })}
              </ItemGroup>

            </Card>
          </TabsContent>

          <TabsContent value="franchise">

          </TabsContent>
      </Tabs>

      </div>

  </DrawerContent>)
}
