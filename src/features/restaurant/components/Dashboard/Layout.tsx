import {SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/SideBar"
import { NavBar } from "@/components/NavBar"
import { Outlet, useNavigate } from "react-router"
import fetchRestaurant from "@/middleware/fetchrestaurant"
import { useEffect } from "react"
import { useRestaurantStore } from "@/store/restaurantStore"
import { useUserStore } from "@/store/userStore"
import Sidebarcontent from "./Sidebarcontent"

export default function Layout() {
  const restaurant  = useRestaurantStore(state=>state.restaurant)
  const navigate = useNavigate()
  const {user}=useUserStore.getState()
  useEffect(function () {
    let res_id:string|null|undefined
    if (localStorage.getItem('contex_id')) {
      res_id = localStorage.getItem('contex_id')
    }
    else {
      res_id=user?.restaurants ? user.restaurants[0].id : null
    }

    if (res_id)
      fetchRestaurant(res_id);
    else
      navigate('/onboard');
  },[user,navigate,fetchRestaurant])
  console.log(restaurant?.permissions)

  return (
    <SidebarProvider>
      <AppSidebar>
        <Sidebarcontent permissions={restaurant?.permissions} />
      </AppSidebar>
      <SidebarInset className="h-10 w-10">
        <NavBar restaurantName={restaurant?.name}>
          <SidebarTrigger />
        </NavBar>
        <div className="min-h-[calc(100vh-5ch)] w-full m-0 overflow-scroll">
         <Outlet/>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
