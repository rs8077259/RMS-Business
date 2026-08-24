import { Bell, Building2, Sun, User } from "lucide-react";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "./ui/avatar";
import { useEffect } from "react";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "./ui/hover-card";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger } from "./ui/drawer";

export function NavBar({ children,restaurantName}: { children: React.ReactNode,restaurantName?:string|null }) {
  useEffect(function () {

  },[])
  return (
    <nav className="flex justify-between align-middle p-1 min-h-[5ch]">
      <ul className="flex flex-row justify-around items-center">
        <li>
          {children}
        </li>
        <li><b>{restaurantName?restaurantName:"You don't have restaurant to show"}</b></li>
      </ul>
      <ul className="flex flex-row justify-around items-center gap-0.5">
        <li><Button variant="ghost" className="rounded-xl w-10 h-10" ><Bell /></Button> </li>
        <li><Button variant="ghost" className="rounded-xl w-10 h-10" ><Sun /></Button> </li>
        <li className="mx-2">|</li>
        <li className="mr-2">
          <AvatarGroup>
            <HoverCard openDelay={100} closeDelay={500} >
              <HoverCardTrigger >
                <Button variant="ghost" className="h-10 w-10 rounded-xl">
                  <Avatar>
                    <AvatarImage />
                    <AvatarFallback>
                      <User />
                    </AvatarFallback>
                  </Avatar>
                </Button>
            </HoverCardTrigger>
              <HoverCardContent side="bottom" align="start">
                  The React Framework – created and maintained by @vercel.
                </HoverCardContent>
            </HoverCard>
            <Drawer direction="right">
              <DrawerTrigger asChild>
                <Button variant="ghost" className="h-10 w-10 rounded-xl">
                  <Avatar>
                    <AvatarImage />
                    <AvatarFallback>
                      <Building2 />
                    </AvatarFallback>
                  </Avatar>
                  </Button>
              </DrawerTrigger>
              <DrawerContent>
                <DrawerHeader><DrawerTitle>Businesses</DrawerTitle></DrawerHeader>
              </DrawerContent>
            </Drawer>
          </AvatarGroup>
        </li>
      </ul>
    </nav>
  )
}
