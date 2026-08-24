import {
  Sidebar,
  SidebarFooter,
  SidebarHeader,
} from "@/components/ui/sidebar"
import { Field, FieldDescription } from "./ui/field"
import { Avatar, AvatarImage } from "./ui/avatar"
import logo from "@/assets/logo.png"

export function AppSidebar({ children }: { children: React.ReactNode|null }) {
  return (
    <Sidebar>
      <SidebarHeader className="flex flex-row justify-around items-center gap-4">
        <Avatar ><AvatarImage className="rounded-lg" src={logo} /></Avatar><Field className="gap-0">RMS Business <FieldDescription className="m-0 p-0">you're online busiess partner</FieldDescription></Field>
      </SidebarHeader>
      {children}
      <SidebarFooter />
    </Sidebar>
  )
}
