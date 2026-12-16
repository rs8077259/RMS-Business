import { NavLink } from "react-router";
import { useEffect, useRef, type Dispatch, type SetStateAction } from "react";
import { Check, ChevronRight, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "../ui/item";

type BusinessCardProps = {
  id: string;
  href?: string;
  isSelected?: boolean;
  name?: string | null;
  address?: string | null;
  logosrc?: string;
  setOpen?: Dispatch<SetStateAction<boolean>>;
};

export default function BusinessCard({
  name,
  address,
  logosrc,
  id,
  href,
  isSelected = false,
  setOpen,
}: BusinessCardProps) {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const destination = href ?? `/dashboard/restaurant/${id}`;
  const displayName = name || "Unnamed Business";
  const fallbackAvatar = `https://avatar.vercel.sh/${encodeURIComponent(
    displayName
  )}`;

  useEffect(() => {
    if (!isSelected) return;

    // Delay briefly so Vaul/Radix Drawer finishes its initial focus trap
    const timer = window.setTimeout(() => {
      const el = linkRef.current;
      if (!el) return;
      el.scrollIntoView({ block: "nearest", behavior: "smooth" });
      el.focus({ preventScroll: true });
    }, 60);

    return () => window.clearTimeout(timer);
  }, [isSelected]);

  return (
    <Item variant="outline" asChild role="listitem">
      <NavLink
        ref={linkRef}
        to={destination}
        onClick={() => setOpen?.(false)}
        className={({ isActive }) => {
          const selected = isSelected || isActive;
          return cn(
            "group flex items-center gap-3 rounded-xl p-3 outline-none transition-all duration-200",
            "focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
            selected
              ? "border-primary bg-primary/8 shadow-xs"
              : "border-border/60 hover:border-primary/30 hover:bg-muted/60"
          );
        }}
      >
        {({ isActive }) => {
          const selected = isSelected || isActive;
          return (
            <>
              <ItemMedia
                variant="image"
                className="size-10 shrink-0 overflow-hidden rounded-lg border border-border/60 bg-muted"
              >
                <img
                  loading="lazy"
                  src={logosrc || fallbackAvatar}
                  alt={`${displayName} logo`}
                  width={40}
                  height={40}
                  className={cn(
                    "h-full w-full object-cover transition-transform duration-200 group-hover:scale-105",
                    !logosrc && "grayscale"
                  )}
                />
              </ItemMedia>

              <ItemContent className="min-w-0 flex-1 gap-0.5">
                <ItemTitle className="line-clamp-1 font-serif text-[15px] font-semibold text-foreground">
                  {displayName}
                </ItemTitle>

                {address && (
                  <ItemDescription className="flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3 shrink-0 opacity-70" />
                    <span className="line-clamp-1">{address}</span>
                  </ItemDescription>
                )}
              </ItemContent>

              <div className="shrink-0">
                {selected ? (
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                ) : (
                  <ChevronRight className="h-4 w-4 text-muted-foreground/50 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-foreground" />
                )}
              </div>
            </>
          );
        }}
      </NavLink>
    </Item>
  );
}
