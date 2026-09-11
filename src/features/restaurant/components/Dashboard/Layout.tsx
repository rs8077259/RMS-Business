import {SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/dashboard/SideBar"
import { NavBar } from "@/features/restaurant/components/Dashboard/NavBar"
import { Outlet, useNavigate, useParams } from "react-router"
import fetchRestaurant from "@/utils/fetchrestaurant"
import { useEffect } from "react"
import { useRestaurantStore } from "@/store/restaurantStore"
import { useUserStore } from "@/store/userStore"
import Sidebarcontent from "./Sidebarcontent"
import { useBusinessStore } from "@/store/businessStore"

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
      fetchRestaurant(res_id, true);
    }
    else
      throw navigate('/onboard');
  },[user,navigate,fetchRestaurant,params])

  return (
    <SidebarProvider>
      <AppSidebar>
        <Sidebarcontent permissions={restaurant?.permissions} />
      </AppSidebar>
      <SidebarInset className="h-10 w-10">
        <NavBar restaurantName={`${restaurant?.name}`} restaurantAvtar={(restaurant?.trademark?.trademark)}>
          <SidebarTrigger className="p-0"/>
        </NavBar>
        <div className="min-h-[calc(100vh-7ch)] w-full m-0 overflow-scroll">
         <Outlet/>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
