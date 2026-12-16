import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { permissionsToGen } from "@/features/restaurant/utils/permissions";
import laravelAuthApi from "@/lib/authApi";
import type { PendingEmployee } from "@/types/employee";
import { EllipsisVertical, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { useParams } from "react-router";
function datecount(d: string): number {
  const date = new Date(d);
  const now = new Date();

  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(
    diffMs / (1000 * 60 * 60 * 24)
  );

  return diffDays;
}
export default function PendingEmployeeTable() {
  const [pendingEmp, setPendingEmp] = useState<PendingEmployee[] | null>(null)
  const params = useParams<{ id: string }>()

  useEffect(function () {
    laravelAuthApi.get(`restaurant/${params.id}/employees/pending`)
      .then(res => {
        if (res.status === 200) {
          setPendingEmp(res.data)
        }
      })
      .catch()
      .finally()
  }, [])
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>
            Email
          </TableHead>
        <TableHead className="hidden sm:table-cell">
          Permissions
          </TableHead>
          <TableHead>
            Expires in
            </TableHead>
        <TableHead>
          Actions
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {
          pendingEmp?.map(
            function (value) {
              return (
                <TableRow>
                  <TableCell><a  href={`mailto:${value.email}`} className="font-bold underline">{value.email}</a></TableCell>
                  <TableCell>{
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="ghost">
                          <ShieldCheck />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent align="start" className="max-h-80 overflow-y-scroll">
                        <PopoverHeader>
                          <PopoverTitle>{`${value.email} permissions`}</PopoverTitle>
                        </PopoverHeader>
                        <Table>
                          <TableBody >
                            {value.permissions?.map((value, index) => (
                              <TableRow key={index}>
                                <TableCell>{permissionsToGen[value as keyof typeof permissionsToGen] || value}</TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </PopoverContent>
                    </Popover>
                    }</TableCell>
                  <TableCell>{datecount(value.expires!) < 0 ? `expires in ${datecount(value.expires!)} ${datecount(value.expires!) < 2 ? 'day' : 'days'} ` : `expired ${datecount(value.expires!)} ${datecount(value.expires!) < 2 ? 'day' : 'days'} ago`}</TableCell>
                  <TableCell>
                    <Popover>
                      <PopoverTrigger asChild >
                        <Button variant={"ghost"}>
                          <EllipsisVertical />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent>

                      </PopoverContent>

                    </Popover>
                  </TableCell>
                </TableRow>
              )
            }
          )}
      </TableBody>
    </Table>
  )
}
