import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router";
import type { AxiosError } from "axios";
import {
  EllipsisVertical,
  Mail,
  Pencil,
  Search,
  ShieldCheck,
  Trash2,
  UserCheck,
  Users,
} from "lucide-react";

import laravelAuthApi from "@/lib/authApi";
import type { Employee } from "@/types/employee";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { permissionsToGen } from "@/features/restaurant/utils/permissions";

export default function EmployeeTable() {
  const params = useParams<{ id: string }>();
  const [employees, setEmployees] = useState<Employee[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!params.id) return;
    setLoading(true);

    laravelAuthApi(`restaurant/${params.id}/employees`)
      .then((res) => {
        if (res.status === 200) {
          setEmployees(res.data);
        }
      })
      .catch((err: AxiosError) => {
        console.error("Failed to fetch employees:", err);
        setEmployees([]);
      })
      .finally(() => setLoading(false));
  }, [params.id]);

  const filteredEmployees = useMemo(() => {
    if (!employees) return [];
    const q = search.trim().toLowerCase();
    if (!q) return employees;
    return employees.filter(
      (emp) =>
        emp.name?.toLowerCase().includes(q) ||
        emp.email?.toLowerCase().includes(q) ||
        emp.roles?.some((r) => r.toLowerCase().includes(q))
    );
  }, [employees, search]);

  const getInitials = (name?: string) => {
    if (!name) return "?";
    return name
      .split(" ")
      .map((part) => part[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
  };

  return (
    <div className="rounded-xl border bg-card text-card-foreground shadow-sm">
      {/* Toolbar Header */}
      <div className="flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Users className="h-4 w-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-semibold leading-none">
                Team Members
              </h2>
              {!loading && employees && (
                <Badge variant="secondary" className="rounded-full px-2 py-0.5 text-xs">
                  {employees.length}
                </Badge>
              )}
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Manage staff roles, access permissions, and account details.
            </p>
          </div>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email, or role..."
            className="h-9 pl-8 text-sm"
          />
        </div>
      </div>

      {/* Table */}
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/40 hover:bg-muted/40">
            <TableHead className="w-[32%]">Employee</TableHead>
            <TableHead className="hidden md:table-cell">Email</TableHead>
            <TableHead className="hidden sm:table-cell">Roles</TableHead>
            <TableHead className="hidden sm:table-cell">Permissions</TableHead>
            <TableHead className="w-16 text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {loading ? (
            Array.from({ length: 4 }).map((_, idx) => (
              <TableRow key={idx}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 animate-pulse rounded-full bg-muted" />
                    <div className="space-y-1.5">
                      <div className="h-3.5 w-28 animate-pulse rounded bg-muted" />
                      <div className="h-3 w-36 animate-pulse rounded bg-muted md:hidden" />
                    </div>
                  </div>
                </TableCell>
                <TableCell className="hidden md:table-cell">
                  <div className="h-3.5 w-40 animate-pulse rounded bg-muted" />
                </TableCell>
                <TableCell className="hidden sm:table-cell">
                  <div className="h-6 w-20 animate-pulse rounded-full bg-muted" />
                </TableCell>
                <TableCell className="hidden sm:table-cell">
                  <div className="h-6 w-24 animate-pulse rounded-full bg-muted" />
                </TableCell>
                <TableCell className="text-right">
                  <div className="ml-auto h-8 w-8 animate-pulse rounded-md bg-muted" />
                </TableCell>
              </TableRow>
            ))
          ) : filteredEmployees.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} className="h-36 text-center">
                <p className="text-sm font-medium text-foreground">
                  No employees found
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {search
                    ? "Try adjusting your search query."
                    : "No team members have been added to this restaurant yet."}
                </p>
              </TableCell>
            </TableRow>
          ) : (
            filteredEmployees.map((employee, idx) => {
              const roleCount = employee.roles?.length ?? 0;
              const permCount = employee.permissions?.length ?? 0;

              return (
                <TableRow
                  key={employee.id ?? employee.email ?? idx}
                  className="group transition-colors"
                >
                  {/* Name + Mobile Email */}
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9 border">
                        <AvatarImage src={employee.avatar} alt={employee.name} />
                        <AvatarFallback className="bg-primary/10 text-xs font-semibold text-primary">
                          {getInitials(employee.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <p className="truncate font-medium text-foreground">
                          {employee.name}
                        </p>
                        <a
                          href={`mailto:${employee.email}`}
                          className="block truncate text-xs text-muted-foreground hover:text-primary md:hidden"
                        >
                          {employee.email}
                        </a>
                      </div>
                    </div>
                  </TableCell>

                  {/* Desktop Email */}
                  <TableCell className="hidden md:table-cell">
                    <a
                      href={`mailto:${employee.email}`}
                      className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <Mail className="h-3.5 w-3.5 shrink-0 opacity-70" />
                      <span className="truncate">{employee.email}</span>
                    </a>
                  </TableCell>

                  {/* Roles Popover */}
                  <TableCell className="hidden sm:table-cell">
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-7 gap-1.5 rounded-full px-2.5 text-xs font-medium"
                        >
                          <UserCheck className="h-3.5 w-3.5 text-primary" />
                          {roleCount === 0
                            ? "No roles"
                            : roleCount === 1
                              ? employee.roles![0]
                              : `${employee.roles![0]} +${roleCount - 1}`}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent align="start" className="w-60 p-3">
                        <p className="mb-2 text-xs font-semibold text-foreground">
                          {employee.name}&apos;s Roles ({roleCount})
                        </p>
                        {roleCount > 0 ? (
                          <div className="flex flex-wrap gap-1.5">
                            {employee.roles!.map((role, i) => (
                              <Badge
                                key={i}
                                variant="secondary"
                                className="font-normal capitalize"
                              >
                                {role}
                              </Badge>
                            ))}
                          </div>
                        ) : (
                          <p className="text-xs text-muted-foreground">
                            No roles assigned.
                          </p>
                        )}
                      </PopoverContent>
                    </Popover>
                  </TableCell>

                  {/* Permissions Popover */}
                  <TableCell className="hidden sm:table-cell">
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 gap-1.5 rounded-full px-2.5 text-xs font-medium text-muted-foreground hover:text-foreground"
                        >
                          <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                          <span>
                            {permCount}{" "}
                            {permCount === 1 ? "permission" : "permissions"}
                          </span>
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent
                        align="start"
                        className="w-72 p-3"
                      >
                        <p className="mb-2 text-xs font-semibold text-foreground">
                          {employee.name}&apos;s Permissions ({permCount})
                        </p>
                        {permCount > 0 ? (
                          <ul className="max-h-60 space-y-1 overflow-y-auto pr-1">
                            {employee.permissions!.map((perm, i) => (
                              <li
                                key={i}
                                className="flex items-center gap-2 rounded-md bg-muted/50 px-2 py-1 text-xs text-foreground"
                              >
                                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                                <span>
                                  {permissionsToGen[
                                    perm as keyof typeof permissionsToGen
                                  ] || perm}
                                </span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-xs text-muted-foreground">
                            No explicit permissions granted.
                          </p>
                        )}
                      </PopoverContent>
                    </Popover>
                  </TableCell>

                  {/* Actions Popover */}
                  <TableCell className="text-right">
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-foreground"
                          aria-label={`Actions for ${employee.name}`}
                        >
                          <EllipsisVertical className="h-4 w-4" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent align="end" className="w-44 p-1">
                        <button
                          type="button"
                          className="flex w-full items-center gap-2 rounded-sm px-2.5 py-1.5 text-left text-xs font-medium transition-colors hover:bg-muted"
                        >
                          <Pencil className="h-3.5 w-3.5 text-muted-foreground" />
                          Edit Roles
                        </button>
                        <button
                          type="button"
                          className="flex w-full items-center gap-2 rounded-sm px-2.5 py-1.5 text-left text-xs font-medium transition-colors hover:bg-muted"
                        >
                          <ShieldCheck className="h-3.5 w-3.5 text-muted-foreground" />
                          Manage Permissions
                        </button>
                        <div className="my-1 border-t" />
                        <button
                          type="button"
                          className="flex w-full items-center gap-2 rounded-sm px-2.5 py-1.5 text-left text-xs font-medium text-destructive transition-colors hover:bg-destructive/10"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Remove Staff
                        </button>
                      </PopoverContent>
                    </Popover>
                  </TableCell>
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>
    </div>
  );
}
