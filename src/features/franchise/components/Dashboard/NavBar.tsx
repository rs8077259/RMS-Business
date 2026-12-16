import { useState } from "react"
import { useNavigate } from "react-router"
import { ArrowUpRight, Bell, Crown, LogOut } from "lucide-react"
import { cn } from "cn"
import { useIsMobile } from "@/hooks/use-mobile"
import laravelAuthApi from "@/lib/authApi"
import { useUserStore } from "@/store/userStore"
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarImage,
} from "../../../../components/ui/avatar"
import { Button } from "../../../../components/ui/button"
import { Drawer, DrawerTrigger } from "../../../../components/ui/drawer"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"
import BusinessDrawer from "./DrawerContent"

function UserMenu() {
  const navigate = useNavigate()
  const user = useUserStore((state) => state.user)
  const [menuOpen, setMenuOpen] = useState(false)
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const planName =
    user?.subscription?.subscription?.subscription ?? "Free Plan"
  const initials = user?.name?.trim()?.charAt(0)?.toUpperCase() || "U"

  const handleSubscriptionClick = () => {
    setMenuOpen(false)
    navigate("/pricing")
  }

  const handleLogout = async () => {
    if (isLoggingOut) return
    setIsLoggingOut(true)
    try {
      const res = await laravelAuthApi.post("/logout")
      if (res.data?.success) {
        useUserStore.setState({ user: null })
        setMenuOpen(false)
        navigate("/login")
      }
    } catch (error) {
      console.error("Logout failed:", error)
    } finally {
      setIsLoggingOut(false)
    }
  }

  return (
    <Popover open={menuOpen} onOpenChange={setMenuOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label="Open user menu"
          className="cursor-pointer rounded-full outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <Avatar className="h-9 w-9 border border-border">
            <AvatarImage src={user?.avatar} alt={user?.name || "User"} />
            <AvatarFallback className="text-xs font-medium">
              {initials}
            </AvatarFallback>
          </Avatar>
        </button>
      </PopoverTrigger>

      <PopoverContent side="bottom" align="end" className="w-60 p-3">
        <div className="flex flex-col gap-2.5">
          {/* User Identity */}
          <div className="flex flex-col space-y-0.5 px-1">
            <p className="truncate text-sm font-medium leading-none text-foreground">
              {user?.name || "Guest User"}
            </p>
            {user?.email && (
              <p className="truncate text-xs text-muted-foreground">
                {user.email}
              </p>
            )}
          </div>

          {/* Subscription Button -> /pricing */}
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={handleSubscriptionClick}
            className="w-full cursor-pointer justify-between text-xs font-medium capitalize"
          >
            <span className="flex items-center gap-1.5 truncate">
              <Crown className="h-3.5 w-3.5 shrink-0 text-amber-500" />
              <span className="truncate">{planName}</span>
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
          </Button>

          <Separator />

          {/* Logout Action */}
          <Button
            type="button"
            variant="destructive"
            size="sm"
            disabled={isLoggingOut}
            onClick={handleLogout}
            className="w-full cursor-pointer justify-start gap-2 text-xs"
          >
            <LogOut className="h-3.5 w-3.5" />
            {isLoggingOut ? "Logging out..." : "Logout"}
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}

export function NavBar({
  restaurantName,
  restaurantAvtar,
}: {
  restaurantName?: string | null
  restaurantAvtar?: string
}) {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const isMobile = useIsMobile()
  const [hoverText, setHoverText] = useState("Businesses")

  return (
    <nav className="flex h-full w-full items-center justify-between">
      <ul className="flex flex-row items-center">
        <li>
          <SidebarTrigger className="cursor-pointer text-foreground" />
        </li>
        <li className="ml-2 text-[17px] font-semibold">
          {restaurantName
            ? restaurantName.charAt(0).toUpperCase() + restaurantName.slice(1)
            : ""}
        </li>
      </ul>

      <ul className="flex flex-row items-center">
        <li>
          <Button
            type="button"
            variant="ghost"
            aria-label="Notifications"
            className="h-10 w-10 cursor-pointer rounded-xl"
          >
            <Bell />
          </Button>
        </li>
        <li className="mx-2 text-border">|</li>
        <li className="mr-2">
          <AvatarGroup className="items-center gap-[9px]">
            <UserMenu />

            <Drawer
              direction="right"
              open={drawerOpen}
              onOpenChange={setDrawerOpen}
            >
              <DrawerTrigger asChild>
                {!isMobile ? (
                  <Button
                    type="button"
                    onMouseEnter={() => setHoverText("click to view")}
                    onMouseLeave={() => setHoverText("Businesses")}
                    className={cn(
                      "group relative h-10 w-fit cursor-pointer overflow-hidden rounded-full bg-muted p-1 ps-4 pe-12 text-sm font-medium transition-all duration-500 hover:bg-primary/80 hover:ps-12 hover:pe-4"
                    )}
                  >
                    <span className="relative z-10 text-foreground transition-all duration-500">
                      {hoverText}
                    </span>
                    <span className="absolute right-1 flex h-8 w-8 items-center justify-center rounded-full text-foreground transition-all duration-500 group-hover:right-[calc(100%-36px)] group-hover:rotate-45">
                      <Avatar className="h-8 w-8">
                        <AvatarImage
                          src={restaurantAvtar}
                          alt={restaurantName || "Business"}
                        />
                        <AvatarFallback>
                          {restaurantName?.charAt(0).toUpperCase() || "B"}
                        </AvatarFallback>
                      </Avatar>
                    </span>
                  </Button>
                ) : (
                  <Button
                    type="button"
                    className="h-10 w-10 cursor-pointer rounded-xl"
                    variant="ghost"
                  >
                    <Avatar className="h-8 w-8">
                      <AvatarImage
                        src={restaurantAvtar}
                        alt={restaurantName || "Business"}
                      />
                      <AvatarFallback>
                        {restaurantName?.charAt(0).toUpperCase() || "B"}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                )}
              </DrawerTrigger>
              <BusinessDrawer setOpen={setDrawerOpen} />
            </Drawer>
          </AvatarGroup>
        </li>
      </ul>
    </nav>
  )
}
