import { SidebarProvider } from "@/components/ui/sidebar";
import { NavBar } from "@/components/dashboard/NavBar";
import { Outlet, useNavigate, useParams } from "react-router";
import { useEffect, useMemo } from "react";
import { useUserStore } from "@/store/userStore";
import { AppSidebar } from "@/components/shadcn-dashboard/blocks/sidebar/sidebar-06/app-sidebar";
import type { NavItem } from "@/components/shadcn-dashboard/blocks/sidebar/sidebar-06/nav-main";
import type {
  DashboardEntity,
  DashboardLayoutConfig,
  NavItemWithPermission,
} from "@/types/dashboard";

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

export function DashboardLayout<T extends DashboardEntity>({
  entity,
  defaultEntityId,
  fetchEntity,
  basePath,
  fallbackRoute = "/onboard",
  buildNavData,
}: DashboardLayoutConfig<T>) {
  const user = useUserStore((state) => state.user);
  const params = useParams();
  const navigate = useNavigate();

  const permissions: string[] | undefined =
    entity?.permissions ?? user?.permissions;

  useEffect(() => {
    const resolvedId = params.id ?? defaultEntityId;

    if (!params.id && resolvedId) {
      navigate(`${basePath}/${resolvedId}`);
      return;
    }

    if (resolvedId) {
      fetchEntity(resolvedId, false);
    } else {
      navigate(fallbackRoute);
    }
  }, [
    user,
    navigate,
    params.id,
    defaultEntityId,
    basePath,
    fallbackRoute,
    fetchEntity,
  ]);

  const navData: NavItem[] | undefined = useMemo(() => {
    if (!entity) return undefined;
    return filterNavData(buildNavData(entity), permissions);
  }, [entity, permissions, buildNavData]);

  return (
    <SidebarProvider
      className="p-4 bg-muted"
      style={{ "--sidebar-width": "275px" } as React.CSSProperties}
    >
      <AppSidebar navData={navData} />
      <div className="flex flex-1 flex-col gap-4">
        <header className="flex h-14 shrink-0 items-center gap-2 bg-background px-4">
          <NavBar
            restaurantName={entity?.name}
            restaurantAvtar={entity?.trademark?.trademark ?? undefined}
          />
        </header>
        <main className="flex-1 bg-background">
          <Outlet />
        </main>
      </div>
    </SidebarProvider>
  );
}
