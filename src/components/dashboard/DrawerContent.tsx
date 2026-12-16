import BusinessCard from "@/components/dashboard/BusinessCard";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import {
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { ItemGroup } from "@/components/ui/item";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useBusinessStore } from "@/store/businessStore";
import type { Franchise } from "@/types/franchise";
import type { RestaurantType } from "@/types/restaurant";
import { Building2, Utensils } from "lucide-react";
import { useState, type Dispatch, type SetStateAction } from "react";
import { useLocation, useParams } from "react-router";

type BusinessItem = RestaurantType | Franchise;

function BusinessListTab({
  items,
  selectedId,
  search,
  onSearchChange,
  setOpen,
  emptyLabel,
  basePath,
}: {
  items?: BusinessItem[];
  selectedId?: string;
  search: string;
  onSearchChange: (value: string) => void;
  setOpen: Dispatch<SetStateAction<boolean>>;
  emptyLabel: string;
  basePath: string;
}) {
  const filteredItems = items?.filter((item) => {
    if (!search.trim()) return true;
    return item.name?.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <Card className="flex h-full flex-col bg-transparent ring-0 dark:bg-transparent">
      <CardHeader>
        <Field orientation="horizontal">
          <Input
            type="search"
            placeholder="Search..."
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
          />
          <Button type="button">Search</Button>
        </Field>
      </CardHeader>

      <ItemGroup className="h-[59vh] overflow-y-auto p-1">
        {filteredItems && filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <BusinessCard
              key={item.id}
              id={item.id}
              href={`${basePath}/${item.id}`}
              isSelected={selectedId === item.id}
              name={
                item.name && item.name[0].toUpperCase() + item.name.slice(1)
              }
              address={
                item.address &&
                `${item.address.locality}, ${item.address.city}, ${item.address.district.district}, ${item.address.district.state}`
              }
              logosrc={item.trademark?.trademark ?? undefined}
              setOpen={setOpen}
            />
          ))
        ) : (
          <p className="py-8 text-center text-sm text-muted-foreground">
            {emptyLabel}
          </p>
        )}
      </ItemGroup>
    </Card>
  );
}

export default function BusinessDrawer({
  setOpen,
}: {
  setOpen: Dispatch<SetStateAction<boolean>>;
}) {
  const business = useBusinessStore((state) => state.business);
  const { id: activeId } = useParams();
  const { pathname } = useLocation();
  const [search, setSearch] = useState("");

  const isFranchiseRoute =
    pathname.includes("/dashboard/franchise") ||
    Boolean(activeId && business?.franchises?.some((f) => f.id === activeId));

  const defaultTab = isFranchiseRoute ? "franchise" : "restaurant";

  return (
    <DrawerContent className="black:bg-background">
      <DrawerHeader>
        <DrawerTitle className="text-xl font-bold">Select Business</DrawerTitle>
      </DrawerHeader>

      <div className="p-4">
        <Tabs defaultValue={defaultTab} onValueChange={() => setSearch("")}>
          <TabsList>
            <TabsTrigger value="restaurant">
              <Utensils />
              Restaurants
            </TabsTrigger>
            <TabsTrigger value="franchise">
              <Building2 />
              Franchise
            </TabsTrigger>
          </TabsList>

          <TabsContent value="restaurant">
            <BusinessListTab
              items={business?.restaurants}
              selectedId={activeId}
              search={search}
              onSearchChange={setSearch}
              setOpen={setOpen}
              emptyLabel="No restaurants found."
              basePath="/dashboard/restaurant"
            />
          </TabsContent>

          <TabsContent value="franchise">
            <BusinessListTab
              items={business?.franchises}
              selectedId={activeId}
              search={search}
              onSearchChange={setSearch}
              setOpen={setOpen}
              emptyLabel="No franchises found."
              basePath="/dashboard/franchise"
            />
          </TabsContent>
        </Tabs>
      </div>
    </DrawerContent>
  );
}
