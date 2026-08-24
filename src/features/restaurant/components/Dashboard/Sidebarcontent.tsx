import { SidebarMenu,SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar";
import {NavLink} from "react-router";

function has_permission(permissionArray: string[], ...permissions: string[]) {
  let permission:string
  for ( permission of permissions) {
    if (!permissionArray.includes(permission))
      return false
  }
  return true
}

export default function Sidebarcontent({ permissions }: { permissions: string[] | undefined }) {
  if (!permissions)
    return (
      <SidebarContent>
        <b>you don't have permission</b>
      </SidebarContent>
    )
  return (
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel>Admin</SidebarGroupLabel>
        <SidebarMenu>
          {has_permission(permissions, 'user.view') && <SidebarMenuItem><SidebarMenuButton asChild><NavLink to={'users'}>User</NavLink></SidebarMenuButton></SidebarMenuItem>}
          {has_permission(permissions, 'restaurant.view') && <SidebarMenuItem><SidebarMenuButton>Restaurant settings</SidebarMenuButton></SidebarMenuItem>}
        </SidebarMenu>
      </SidebarGroup>
      <SidebarGroup>
        <SidebarGroupLabel>Manage Restaurant</SidebarGroupLabel>

        <SidebarMenu>
          {has_permission(permissions, 'menu.view') && <SidebarMenuItem><SidebarMenuButton asChild><NavLink to={'/restaurant/dashboard/menu'}>Menu</NavLink></SidebarMenuButton></SidebarMenuItem>}
          {has_permission(permissions, 'order.process') && <SidebarMenuItem><SidebarMenuButton>Orders</SidebarMenuButton></SidebarMenuItem>}
        </SidebarMenu>
      </SidebarGroup>
    </SidebarContent>
  )
}
