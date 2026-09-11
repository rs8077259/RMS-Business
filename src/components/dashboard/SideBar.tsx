import {
  Sidebar,
  SidebarFooter,
  SidebarHeader,
} from "@/components/ui/sidebar"
import { Field, FieldDescription } from "../ui/field"
import { Avatar, AvatarImage } from "../ui/avatar"
import logo from "@/assets/logo.png"

export function AppSidebar({ children }: { children: React.ReactNode|null }) {
  return (
    <Sidebar className="dark:bg-background">
      <SidebarHeader className="flex flex-row justify-around items-center gap-4 p-2">
        <Avatar ><AvatarImage className="rounded-sm" src={logo} /></Avatar><Field className="gap-0"><span className="font-bold">RMS Business</span> <FieldDescription className="m-0 p-0">you're online busiess partner</FieldDescription></Field>
      </SidebarHeader>
      {children}
      <SidebarFooter />
    </Sidebar>
  )
}
