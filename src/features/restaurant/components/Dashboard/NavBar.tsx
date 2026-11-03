import { Bell} from "lucide-react"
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
  DrawerTrigger,
} from "../../../../components/ui/drawer"
import { useUserStore } from "@/store/userStore"
import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { cn } from "cn"
import { useIsMobile } from "@/hooks/use-mobile"
import laravelAuthApi from "@/lib/authApi"
import { useNavigate } from "react-router"
import BusinessDrawer from "./DrawerContent"

export function NavBar({
  restaurantName,
  restaurantAvtar,
}: {
  restaurantName?: string | null
  restaurantAvtar?: string
}) {
  const user = useUserStore((state) => state.user)
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const isMobile = useIsMobile()
  const [hoverText,setHoverText] = useState("Businesses")
  useEffect(function () {}, [])
  return (
    <nav className="flex h-full w-full justify-between align-middle">
      <ul className="flex flex-row items-center justify-around">
        <SidebarTrigger className="cursor-pointer text-foreground" />
        <li className="ml-2 text-[17px] font-semibold">
          {restaurantName
            ? restaurantName.charAt(0).toUpperCase() + restaurantName.slice(1)
            : ""}
        </li>
      </ul>
      <ul className="flex flex-row items-center">
        <li>
          <Button variant="ghost" className="h-10 w-10 rounded-xl">
            <Bell />
          </Button>{" "}
        </li>
        <li className="mx-2">|</li>
        <li className="mr-2">
          <AvatarGroup className="gap-[9px]">
            <Popover>
              <PopoverTrigger>
                  <Avatar>
                    <AvatarImage />
                    <AvatarFallback>
                      {useUserStore.getState().user?.name?.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
              </PopoverTrigger>
              <PopoverContent side="bottom" align="start">
                <PopoverHeader>
                  <PopoverTitle>
                    {user?.name}|{user?.subscription.subscription.subscription}
                  </PopoverTitle>
                  <Button variant={'destructive'} onClick={() => { laravelAuthApi.post('/logout').then(res => { if(res.data.success)navigate('/login')}).catch()}}>Logout</Button>
                </PopoverHeader>
              </PopoverContent>
            </Popover>
            <Drawer direction="right" open={open} onOpenChange={setOpen}>
              <DrawerTrigger asChild>
                {!isMobile ? (
                  <Button
                    onMouseOver={()=>setHoverText('click to view')} onMouseOut={()=>setHoverText('Businesses')}
                    className={cn(
                      "group relative h-10 w-fit cursor-pointer overflow-hidden rounded-full bg-muted p-1 ps-4 pe-12 text-sm font-medium transition-all duration-500 hover:bg-primary/80 hover:ps-12 hover:pe-4"
                    )}
                  >
                    <span className="relative z-10 transition-all duration-600 text-foreground" >
                      {hoverText}
                    </span>
                    <span className="absolute right-1 flex h-8 w-8 items-center justify-center rounded-full text-foreground transition-all duration-500 group-hover:right-[calc(100%-36px)] group-hover:rotate-45">
                      <Avatar>
                        <AvatarImage src={restaurantAvtar} />
                        <AvatarFallback>
                          {restaurantName?.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                    </span>
                  </Button>
                ) : (
                  <Button className="h-10 w-9 rounded-xl" variant={'ghost'}>
                    <Avatar>
                      <AvatarImage src={restaurantAvtar} />
                      <AvatarFallback>
                        {restaurantName?.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                )}
              </DrawerTrigger>
              <BusinessDrawer setOpen={setOpen}/>

            </Drawer>
          </AvatarGroup>
        </li>
      </ul>
    </nav>
  )
}
