import { useCallback } from "react";
import { CircleUserRound, ClipboardList, PieChart, Store } from "lucide-react";
import { useFranchiseStore } from "@/store/franchiseStore";
import { useBusinessStore } from "@/store/businessStore";
import type { Franchise } from "@/types/franchise";
import type { NavItemWithPermission } from "@/types/dashboard";
import fetchFranchise from "@/utils/fetchFrancise";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";

export default function FranchiseLayout() {
  const franchise = useFranchiseStore((state) => state.franchise);
  const defaultFranchiseId = useBusinessStore(
    (state) => state.business?.franchises?.[0]?.id
  );

  const buildNavData = useCallback(
    (fran: Franchise): NavItemWithPermission[] => [
      { label: "Dashboards", isSection: true },
      { title: "Analytics", icon: PieChart, href: "/" },
      { title: "CRM Dashboard", icon: ClipboardList, href: "#" },

      { label: "Admin", isSection: true },
      {
        title: "Staff",
        icon: CircleUserRound,
        href: `/dashboard/franchise/${fran.id}/users`,
        permissions: ["user.view"],
      },

      { label: "Franchise", isSection: true },
      {
        title: "Outlets",
        icon: Store,
        href: `/dashboard/franchise/${fran.id}/outlets`,
        permissions: ["franchise.view"],
      },
    ],
    []
  );

  return (
    <DashboardLayout <Franchise>
      entity={franchise}
      defaultEntityId={defaultFranchiseId}
      fetchEntity={fetchFranchise}
      basePath="/dashboard/franchise"
      buildNavData={buildNavData}
    />
  );
}
