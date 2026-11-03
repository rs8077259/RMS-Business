import { SidebarProvider } from "@/components/ui/sidebar"
import { NavBar } from "@/features/restaurant/components/Dashboard/NavBar"
import { Outlet, useNavigate, useParams } from "react-router"
import fetchRestaurant from "@/utils/fetchrestaurant"
import { useEffect } from "react"
import { useRestaurantStore } from "@/store/restaurantStore"
import { useUserStore } from "@/store/userStore"
import { useBusinessStore } from "@/store/businessStore"
import { AppSidebar } from "@/components/shadcn-dashboard/blocks/sidebar/sidebar-06/app-sidebar"
import type { NavItem } from "@/components/shadcn-dashboard/blocks/sidebar/sidebar-06/nav-main"
import { CircleUserRound, ClipboardList, PieChart, Pizza, ShoppingCart } from "lucide-react"
import { MoneyWavyIcon } from "@phosphor-icons/react/dist/ssr"

export default function Layout() {
  const restaurant = useRestaurantStore(state => state.restaurant)
  const business = useBusinessStore(state=>state.business)
  const params = useParams()
  const navigate = useNavigate()
  const { user } = useUserStore.getState()

  useEffect(function () {
    let res_id: string | null | undefined

    if (params.id) {
      res_id = params.id
    }
    else {
      const rest = (business?.restaurants?.[0])
      res_id = rest?.id
      throw navigate(`/dashboard/restaurant/${res_id}`)
    }
    if (res_id){
      fetchRestaurant(res_id, false);
    }
    else
      throw navigate('/onboard');
  }, [user, navigate, params,business?.restaurants])
  const navData: NavItem[]|null = restaurant&&[
    // Dashboards Section
    { label: "Dashboards", isSection: true },
    { title: "Analytics", icon: PieChart, href: "/" },
    { title: "CRM Dashboard", icon: ClipboardList, href: "#" },

    // Pages Section
    { label: "Admin", isSection: true },
    { title: "Staff", icon: CircleUserRound, href:`/dashboard/restaurant/${restaurant?.id}/users`},

    // Apps Section
    { label: "Restaurant", isSection: true },
    { title: "Menu", icon: Pizza, href: `/dashboard/restaurant/${restaurant?.id}/menu` },
    {title:"orders",icon:ShoppingCart,href:"#"},
    { title: "Refunds", icon: MoneyWavyIcon, href: "#" },

  ];



  return (
    <SidebarProvider className="p-4 bg-muted" style={{ "--sidebar-width": "275px" } as React.CSSProperties}>
      <AppSidebar navData={navData||undefined} />
      {/* ---------------- Main ---------------- */}
      <div className="flex flex-1 flex-col gap-4">
        <header className="flex h-14 shrink-0 items-center gap-2 bg-background px-4">
          <NavBar restaurantName={restaurant?.name} restaurantAvtar={restaurant?.trademark?.trademark}/>
        </header>
        <main className="flex-1 bg-background" >
          <Outlet/>
        </main>
      </div>
    </SidebarProvider>
  );
}
