import type { NavItem } from "@/components/shadcn-dashboard/blocks/sidebar/sidebar-06/nav-main";

export type Trademark = {
  trademark?: string | null; // Adjusted from `undefined` so avatar URLs type-check safely
};

export type DashboardEntity = {
  id: string;
  name?: string | null;
  trademark?: Trademark | null;
  permissions: string[];
};

export type NavItemWithPermission = NavItem & {
  permissions?: string[];
};

export type DashboardLayoutConfig<T extends DashboardEntity> = {
  /** Active entity from your Zustand store */
  entity: T | null | undefined;
  /** Fallback entity ID when `params.id` is absent (e.g. business?.restaurants?.[0]?.id) */
  defaultEntityId?: string | null;
  /** Function to load the entity by ID */
  fetchEntity: (id: string, force?: boolean) => void | Promise<unknown>;
  /** Base route path without trailing slash (e.g. "/dashboard/restaurant") */
  basePath: string;
  /** Redirect path when no entity ID can be resolved (defaults to "/onboard") */
  fallbackRoute?: string;
  /** Builds the raw navigation items for the resolved entity */
  buildNavData: (entity: T) => NavItemWithPermission[];
};
