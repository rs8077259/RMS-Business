import { useCallback } from "react";
import {
  CircleUserRound,
  ClipboardList,
  PieChart,
  Pizza,
  ShoppingCart,
} from "lucide-react";
import { MoneyWavyIcon } from "@phosphor-icons/react/dist/ssr";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { useRestaurantStore } from "@/store/restaurantStore";
import { useBusinessStore } from "@/store/businessStore";
import fetchRestaurant from "@/utils/fetchrestaurant";
import type { RestaurantType } from "@/types/restaurant";
import type { NavItemWithPermission } from "@/types/dashboard";

export default function RestaurantLayout() {
  const restaurant = useRestaurantStore((state) => state.restaurant);
  const defaultRestaurantId = useBusinessStore(
    (state) => state.business?.restaurants?.[0]?.id
  );

  const buildNavData = useCallback(
    (res: RestaurantType): NavItemWithPermission[] => [
      { label: "Dashboards", isSection: true },
      { title: "Analytics", icon: PieChart, href: "#" },
      { title: "CRM Dashboard", icon: ClipboardList, href: "#" },

      { label: "Admin", isSection: true },
      {
        title: "Staff",
        icon: CircleUserRound,
        href: `/dashboard/restaurant/${res.id}/users`,
        permissions: ["user.view"],
      },

      { label: "Restaurant", isSection: true },
      {
        title: "Menu",
        icon: Pizza,
        href: `/dashboard/restaurant/${res.id}/menu`,
        permissions: ["menu.view"],
      },
      {
        title: "Orders",
        icon: ShoppingCart,
        href: `/dashboard/restaurant/${res.id}/orders`,
        permissions: ["order.process"],
      },
      {
        title: "Refunds",
        icon: MoneyWavyIcon,
        href: "#",
        permissions: ["order.refund"],
      },
    ],
    []
  );

  return (
    <DashboardLayout<RestaurantType>
      entity={restaurant}
      defaultEntityId={defaultRestaurantId}
      fetchEntity={fetchRestaurant}
      basePath="/dashboard/restaurant"
      buildNavData={buildNavData}
    />
  );
}
