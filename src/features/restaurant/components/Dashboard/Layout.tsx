  import { SidebarProvider } from "@/components/ui/sidebar";
  import { NavBar } from "@/components/dashboard/NavBar";
  import { Outlet, useNavigate, useParams } from "react-router";
  import fetchRestaurant from "@/utils/fetchrestaurant";
  import { useEffect, useMemo } from "react";
  import { useRestaurantStore } from "@/store/restaurantStore";
  import { useUserStore } from "@/store/userStore";
  import { useBusinessStore } from "@/store/businessStore";
  import { AppSidebar } from "@/components/shadcn-dashboard/blocks/sidebar/sidebar-06/app-sidebar";
  import type { NavItem } from "@/components/shadcn-dashboard/blocks/sidebar/sidebar-06/nav-main";
  import { CircleUserRound, ClipboardList, PieChart, Pizza, ShoppingCart } from "lucide-react";
  import { MoneyWavyIcon } from "@phosphor-icons/react/dist/ssr";

  type NavItemWithPermission = NavItem & {
    permissions?: string[];
  };

  function hasPermission(
    userPermissions: string[] | undefined,
    requiredPermissions?: string[]
  ): boolean {
    if (!requiredPermissions || requiredPermissions.length === 0) return true;
    if (!userPermissions) return false;

    return requiredPermissions.every((permission) =>
      userPermissions.includes(permission)
    );
  }

  function filterNavData(
    items: NavItemWithPermission[],
    userPermissions: string[] | undefined
  ): NavItem[] {
    if (!userPermissions) return [];

    const filtered: NavItem[] = [];
    let pendingSection: NavItem | null = null;

    for (const item of items) {
      if ("isSection" in item && item.isSection) {
        pendingSection = item;
        continue;
      }

      if (hasPermission(userPermissions, item.permissions)) {
        if (pendingSection) {
          filtered.push(pendingSection);
          pendingSection = null;
        }
        filtered.push(item);
      }
    }

    return filtered;
  }

  export default function Layout() {
    const restaurant = useRestaurantStore((state) => state.restaurant);
    const business = useBusinessStore((state) => state.business);
    const user = useUserStore((state) => state.user);
    const params = useParams();
    const navigate = useNavigate();

    // Adjust if your permissions live elsewhere on restaurant or user
    const permissions: string[] | undefined = restaurant?.permissions ?? user?.permissions;

    useEffect(() => {
      let res_id: string | null | undefined;

      if (params.id) {
        res_id = params.id;
      } else {
        const rest = business?.restaurants?.[0];
        res_id = rest?.id;
        if (res_id) {
          navigate(`/dashboard/restaurant/${res_id}`);
          return;
        }
      }

      if (res_id) {
        fetchRestaurant(res_id, false);
      } else {
        navigate("/onboard");
      }
    }, [user, navigate, params.id, business?.restaurants]);

    const navData: NavItem[] | undefined = useMemo(() => {
      if (!restaurant) return undefined;

      const rawNavData: NavItemWithPermission[] = [
        // Dashboards Section
        { label: "Dashboards", isSection: true },
        { title: "Analytics", icon: PieChart, href: "/" },
        { title: "CRM Dashboard", icon: ClipboardList, href: "#" },

        // Pages Section
        { label: "Admin", isSection: true },
        {
          title: "Staff",
          icon: CircleUserRound,
          href: `/dashboard/restaurant/${restaurant.id}/users`,
          permissions: ["user.view"],
        },

        // Apps Section
        { label: "Restaurant", isSection: true },
        {
          title: "Menu",
          icon: Pizza,
          href: `/dashboard/restaurant/${restaurant.id}/menu`,
          permissions: ["menu.view"],
        },
        {
          title: "Orders",
          icon: ShoppingCart,
          href: `/dashboard/restaurant/${restaurant.id}/orders`,
          permissions: ["order.process"],
        },
        {
          title: "Refunds",
          icon: MoneyWavyIcon,
          href: "#",
          permissions: ["order.refund"],
        },
      ];

      return filterNavData(rawNavData, permissions);
    }, [restaurant, permissions]);

    return (
      <SidebarProvider className="p-4 bg-muted" style={{ "--sidebar-width": "275px" } as React.CSSProperties}>
        <AppSidebar navData={navData} />
        <div className="flex flex-1 flex-col gap-4">
          <header className="flex h-14 shrink-0 items-center gap-2 bg-background px-4">
            <NavBar restaurantName={restaurant?.name} restaurantAvtar={restaurant?.trademark?.trademark} />
          </header>
          <main className="flex-1 bg-background">
            <Outlet />
          </main>
        </div>
      </SidebarProvider>
    );
  }
