import { SidebarMenu,SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar";
import {NavLink, useLocation, useParams} from "react-router";

function has_permission(permissionArray: string[], ...permissions: string[]) {

  let permission:string
  for ( permission of permissions) {
    if (!permissionArray.includes(permission))
      return false
  }
  return true
}

export default function Sidebarcontent({ permissions }: { permissions: string[] | undefined }) {
  const params = useParams()
  const location = useLocation()
  const sidebarLink = [
    {
      heading: 'admin',
      children: [
        {
          name: "Employee",
          link:`/dashboard/restaurant/${params.id}/users`,
          permission:['user.view']
        },
      ]
    },
    {
      heading: 'Restaurant Operation',
      children: [
        {
          name: 'Restaurant',
          link:'#',
          permission:['restaurant.view']
        },
        {
          name: 'Menu',
          link: `/dashboard/restaurant/${params.id}/menu`,
          permission:['menu.view']
        },
        {
          name: 'Orders',
          link: `/dashboard/restaurant/${params.id}/order`,
          permission:['order.process']
        }
      ]
    }
  ]

  if (!permissions)
    return (
      <SidebarContent>
        <b>you don't have permission</b>
      </SidebarContent>
    )
  return (

    <SidebarContent>
      {
        sidebarLink.map(group => {
          const link = group.children?.map(linkobj => {
            console.log(linkobj.permission)
            if (has_permission(permissions, ...linkobj.permission)) {
              console.log(linkobj.permission)
              return <SidebarMenuItem key={linkobj.name}><SidebarMenuButton asChild isActive={location.pathname===linkobj.link}><NavLink to={linkobj.link!} >{linkobj.name}</NavLink></SidebarMenuButton></SidebarMenuItem>
            }

            return
          })
          if (link) {
            return (
              <SidebarGroup key={group.heading}>
                <SidebarGroupLabel>{group.heading}</SidebarGroupLabel>
                <SidebarMenu className="ml-2 mr-1">
                  {link}
                </SidebarMenu>
              </SidebarGroup>
            )
          }
        })
      }
      <SidebarGroup>
        <SidebarGroupLabel>Admin</SidebarGroupLabel>
        <SidebarMenu className="ml-2 mr-1">
          {has_permission(permissions, 'user.view') && <SidebarMenuItem><SidebarMenuButton asChild><NavLink to={`/dashboard/restaurant/${params.id}/users`} className={({isActive})=>isActive?'bg-gray-300':''}>User</NavLink></SidebarMenuButton></SidebarMenuItem>}
          {has_permission(permissions, 'restaurant.view') && <SidebarMenuItem><SidebarMenuButton>Restaurant settings</SidebarMenuButton></SidebarMenuItem>}
        </SidebarMenu>
      </SidebarGroup>
      <SidebarGroup>
        <SidebarGroupLabel>Manage Restaurant</SidebarGroupLabel>

        <SidebarMenu className="ml-2">
          {has_permission(permissions, 'menu.view') && <SidebarMenuItem><SidebarMenuButton asChild isActive={location.pathname===`/dashboard/restaurant/${params.id}/menu`}><NavLink to={`/dashboard/restaurant/${params.id}/menu`} >Menu</NavLink></SidebarMenuButton></SidebarMenuItem>}
          {has_permission(permissions, 'order.process') && <SidebarMenuItem><SidebarMenuButton>Orders</SidebarMenuButton></SidebarMenuItem>}
        </SidebarMenu>
      </SidebarGroup>
    </SidebarContent>
  )
}
