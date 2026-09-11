import { Bell, Sun } from "lucide-react"
import { Button } from "../../../../components/ui/button"
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarImage,
} from "../../../../components/ui/avatar"
import { useEffect, useState } from "react"
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "../../../../components/ui/drawer"
import BusinessCard from "@/components/dashboard/BusinessCard"
import { useBusinessStore } from "@/store/businessStore"
import { useUserStore } from "@/store/userStore"
import { ItemGroup } from "@/components/ui/item"
import { Popover, PopoverContent, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"

export function NavBar({
  children,
  restaurantName,
  restaurantAvtar,
}: {
  children: React.ReactNode
  restaurantName?: string | null
  restaurantAvtar?: string
  }) {
  const user = useUserStore((state)=>state.user)
  const business = useBusinessStore((state) => state.business)
  const [open, setOpen] = useState(false)
  useEffect(function () {}, [])
  return (
    <nav className="flex min-h-[7ch] justify-between px-3 py-3 align-middle">
      <ul className="flex flex-row items-center justify-around">
        <li className="lg:hidden">{children}</li>
        <li className="ml-2 text-[17px] font-semibold">
          {restaurantName
            ? restaurantName.charAt(0).toUpperCase() + restaurantName.slice(1)
            : "You don't have restaurant to show"}
        </li>
      </ul>
      <ul className="flex flex-row items-center justify-around gap-0.5">
        <li>
          <Button variant="ghost" className="h-10 w-10 rounded-xl">
            <Bell />
          </Button>{" "}
        </li>
        <li>
          <Button variant="ghost" className="h-10 w-10 rounded-xl">
            <Sun />
          </Button>{" "}
        </li>
        <li className="mx-2">|</li>
        <li className="mr-2">
          <AvatarGroup>
            <Popover >
              <PopoverTrigger>
                <Button variant="ghost" className="h-10 w-10 rounded-xl">
                  <Avatar>
                    <AvatarImage />
                    <AvatarFallback>
                      {useUserStore.getState().user?.name?.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </PopoverTrigger>
              <PopoverContent side="bottom" align="start">
                <PopoverHeader>
                  <PopoverTitle>{user?.name}|{user?.subscription.subscription.subscription}</PopoverTitle>
                </PopoverHeader>
              </PopoverContent>
            </Popover>
            <Drawer direction="right" open={open} onOpenChange={setOpen}>
              <DrawerTrigger asChild>
                <Button variant="ghost" className="h-10 w-10 rounded-xl">
                  <Avatar>
                    <AvatarImage src={restaurantAvtar} />
                    <AvatarFallback>{restaurantName?.charAt(0)}</AvatarFallback>
                  </Avatar>
                </Button>
              </DrawerTrigger>
              <DrawerContent className="black:bg-background">

                  <DrawerHeader>
                    <DrawerTitle>Businesses</DrawerTitle>
                </DrawerHeader>
                <ItemGroup className="p-2">
                  {business?.restaurants?.map((restaurant, key) => (
                    <BusinessCard
                      name={restaurant.name}
                      address={
                        restaurant.address &&
                        `${restaurant.address.locality}, ${restaurant.address.city}, ${restaurant.address.district.district}, ${restaurant.address.district.state}`
                      }
                      logosrc={restaurant?.trademark?.trademark}
                      id={restaurant.id}
                      setOpen={setOpen}
                      key={key}
                    />
                  ))}
                </ItemGroup>
              </DrawerContent>
            </Drawer>
          </AvatarGroup>
        </li>
      </ul>
    </nav>
  )
}
