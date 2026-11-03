"use client";

import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuItem } from "@/components/ui/sidebar";
import { ScrollArea } from "@/components/ui/scroll-area";
import type{ NavItem } from "@/components/shadcn-dashboard/blocks/sidebar/sidebar-06/nav-main";
import { NavMain } from "@/components/shadcn-dashboard/blocks/sidebar/sidebar-06/nav-main";
//import { PieChart, CircleUserRound, ClipboardList, Notebook, Table, Ticket } from "lucide-react";
import type { ReactNode } from "react";
import logo from "@/assets/logo.png"
import { Field, FieldDescription } from "@/components/ui/field";

/*
const navDat: NavItem[] = [
  // Dashboards Section
  { label: "Dashboards", isSection: true },
  { title: "Analytics", icon: PieChart, href: "/" },
  { title: "CRM Dashboard", icon: ClipboardList, href: "#" },

  // Pages Section
  { label: "Pages", isSection: true },
  { title: "Tables", icon: Table, href: "#" },
  { title: "Forms", icon: ClipboardList, href: "#" },
  { title: "User Profile", icon: CircleUserRound, href: "#" },

  // Apps Section
  { label: "Apps", isSection: true },
  { title: "Notes", icon: Notebook, href: "#" },
  { title: "Tickets", icon: Ticket, href: "#" },

];
*/
export function AppSidebar({ navData, footer }: { navData?: NavItem[], footer?: ReactNode }) {

  return (
    <Sidebar variant="floating" className="p-4 pr-0 h-full **:data-[slot=sidebar-inner]:shadow-none **:data-[slot=sidebar-inner]:border-none **:data-[slot=sidebar-inner]:h-full **:data-[slot=sidebar-inner]:bg-background">
      <div className="flex flex-col gap-4 h-full overflow-hidden">
        {/* ---------------- Header ---------------- */}
        <SidebarHeader className="p-4 pb-0">
          <SidebarMenu>
            <SidebarMenuItem>
              <a href="#" className="w-full h-full flex flex-row justify-around items-center gap-4">

                <img src={logo} alt="rms logo" className="w-9 h-9 rounded-sm"/><Field className="gap-0"><span className="font-bold text-[16px]">RMS Business</span> <FieldDescription className="m-0 p-0 text-[12px]">you're online busiess partner</FieldDescription></Field>

              </a>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>

        {/* ---------------- Content ---------------- */}
        <SidebarContent className="overflow-hidden flex-1">
          <ScrollArea className="h-full">
            <div className="px-4">
              {navData&&<NavMain items={navData} />}
            </div>
          </ScrollArea>
        </SidebarContent>

        {/* ---------------- Footer ---------------- */}
        <SidebarFooter className="px-0">
          {footer}

        </SidebarFooter>
      </div>
    </Sidebar>
  );
}
