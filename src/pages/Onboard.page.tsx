import { NavLink } from "react-router";
import {
  ArrowUpRight,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Crown,
  Lock,
  Mail,
  Phone,
  ShieldAlert,
  Store,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useUserStore } from "@/store/userStore";

export type Subscription = {
  starts: string;
  ends: string;
  subscription: {
    subscription: string;
  };
};

export type User = {
  id: string;
  name: string;
  email: string;
  phno: string;
  phno_verified_at: string | null;
  email_verified_at: string | null;
  two_factor_auth: number | boolean;
  employee_id: null | number;
  created_at: string;
  updated_at: string;
  roles: string[];
  permissions: string[];
  subscription: Subscription;
};

function formatDate(dateString?: string) {
  if (!dateString) return "N/A";
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function OnBoard() {
  const user = useUserStore((state) => state.user as User | null);

  const planName = user?.subscription?.subscription?.subscription ?? "No Active Plan";
  const planExpiry = formatDate(user?.subscription?.ends);

  return (
    <div className="min-h-screen w-full bg-background text-foreground flex items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-4xl space-y-6">
        {/* Account & Subscription Strip */}
        <section className="rounded-lg border border-border/70 bg-card/60 backdrop-blur-md p-5 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-4">
            <div className="flex items-center gap-3.5">
              <div className="h-10 w-10 rounded-md border border-border bg-muted/60 flex items-center justify-center font-semibold text-sm uppercase tracking-wider">
                {user?.name?.slice(0, 2) || "US"}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-semibold leading-none">
                    {user?.name || "Account Holder"}
                  </h2>
                  {user?.roles?.[0] && (
                    <Badge variant="outline" className="text-[11px] capitalize rounded-md">
                      {user.roles[0]}
                    </Badge>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Account ID: <span className="font-mono">{user?.id || "—"}</span>
                </p>
              </div>
            </div>

            {/* Subscription Info */}
            <div className="flex items-center gap-3 rounded-md border border-border/60 bg-background/60 px-3.5 py-2">
              <Crown className="h-4 w-4 text-primary shrink-0" />
              <div className="text-xs">
                <p className="font-medium capitalize">{planName}</p>
                <p className="text-muted-foreground flex items-center gap-1 mt-0.5">
                  <Calendar className="h-3 w-3" />
                  Valid till {planExpiry}
                </p>
              </div>
            </div>
          </div>

          {/* Contact & Verification Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 text-xs">
            <div className="flex items-center justify-between rounded-md border border-border/50 bg-background/40 px-3 py-2">
              <div className="flex items-center gap-2 text-muted-foreground truncate">
                <Mail className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate text-foreground">{user?.email || "No email"}</span>
              </div>
              {user?.email_verified_at ? (
                <span className="inline-flex items-center gap-1 text-emerald-500 font-medium shrink-0 ml-2">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Verified
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-amber-500 font-medium shrink-0 ml-2">
                  <ShieldAlert className="h-3.5 w-3.5" />
                  Unverified
                </span>
              )}
            </div>

            <div className="flex items-center justify-between rounded-md border border-border/50 bg-background/40 px-3 py-2">
              <div className="flex items-center gap-2 text-muted-foreground truncate">
                <Phone className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate text-foreground">{user?.phno || "No phone"}</span>
              </div>
              {user?.phno_verified_at ? (
                <span className="inline-flex items-center gap-1 text-emerald-500 font-medium shrink-0 ml-2">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Verified
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-amber-500 font-medium shrink-0 ml-2">
                  <ShieldAlert className="h-3.5 w-3.5" />
                  Unverified
                </span>
              )}
            </div>
          </div>
        </section>

        {/* Workspace / Business Type Selector */}
        <section className="space-y-3">
          <div>
            <h1 className="text-lg font-semibold tracking-tight">
              Set up your workspace
            </h1>
            <p className="text-xs text-muted-foreground">
              Choose the business structure you want to register under your account.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Active: Restaurant */}
            <NavLink
              to="/restaurant/register"
              className="group relative flex flex-col justify-between rounded-lg border border-border bg-card/70 backdrop-blur-md p-5 transition-all hover:border-primary/70 hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="h-9 w-9 rounded-md border border-primary/30 bg-primary/10 text-primary flex items-center justify-center">
                    <Store className="h-4 w-4" />
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-primary">
                    Register
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-sm font-semibold">Single Restaurant</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Register an independent restaurant outlet, configure your menu, and start managing orders.
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-border/50 flex items-center justify-between text-[11px] text-muted-foreground">
                <span>Instant setup</span>
                <span className="text-foreground font-medium">Available now</span>
              </div>
            </NavLink>

            {/* Disabled: Franchise */}
            <div
              aria-disabled="true"
              className="relative flex flex-col justify-between rounded-lg border border-dashed border-border/70 bg-muted/20 p-5 opacity-60 cursor-not-allowed select-none"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="h-9 w-9 rounded-md border border-border bg-muted/50 text-muted-foreground flex items-center justify-center">
                    <Building2 className="h-4 w-4" />
                  </div>
                  <Badge variant="secondary" className="rounded-md text-[11px] font-normal gap-1">
                    <Clock className="h-3 w-3" />
                    Coming Soon
                  </Badge>
                </div>

                <div className="space-y-1">
                  <h3 className="text-sm font-semibold">Franchise Network</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Centralized multi-branch management for franchise owners operating across multiple locations.
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-border/50 flex items-center justify-between text-[11px] text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  <Lock className="h-3 w-3" />
                  Module in development
                </span>
                <span>Disabled</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
