import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import laravelAuthApi from "@/lib/authApi";
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import type { Employee } from "@/types/employee";
import type { AxiosError } from "axios";
import { Popover, PopoverContent, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover";
import { EllipsisVertical, ShieldCheck, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { permissionsToGen } from "../utils/permissions";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function EmployeeTable() {
  const params = useParams<{ id: string }>()
  const [employees,setEmployees] = useState<Employee[]|null>(null)
  useEffect(function () {
    laravelAuthApi(`restaurant/${params.id}/employees`).then(
      function (res) {
        if (res.status === 200) {
          console.log(res.data)
          setEmployees(res.data)
        }
     }
    ).catch(
      function (err:AxiosError) {
        console.log('error',err)
     }
   )
  }, [])

  return (
    <Table>
      <TableHeader>
        <TableRow>
        <TableHead>
          Name
          </TableHead>
          <TableHead>
            Email
          </TableHead>
          <TableHead className="hidden sm:table-cell">
            Roles
          </TableHead>
        <TableHead className="hidden sm:table-cell">
          Permissions
        </TableHead>
        <TableHead>
          Actions
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {employees && employees.map(
          (employee) => {
            return (<TableRow>
              <TableCell className="flex items-center gap-5">
                <span>
                <Avatar className="w-10 h-10">
                  <AvatarImage />
                  <AvatarFallback className="bg-blue-200 text-blue-700 font-bold">
                    {employee.name?.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar></span>
                <span>{employee.name}</span>
              </TableCell>
              <TableCell>
                <a  href={`mailto:${employee.email}`} className="font-bold underline">{employee.email}</a>
              </TableCell>
              <TableCell className="hidden sm:table-cell">
                  <Popover>
                    <PopoverTrigger asChild >
                      <Button variant={"ghost"}>
                       <User/>
                      </Button>
                    </PopoverTrigger>
                  <PopoverContent>
                    <PopoverHeader>
                      <PopoverTitle>{`${employee.name}'s roles`}</PopoverTitle>
                    </PopoverHeader>
                    <Table>
                      <TableBody >
                        {employee.roles?.map((value, index) => (
                          <TableRow key={index}>
                            <TableCell>{ value}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                    </PopoverContent>

                </Popover>
              </TableCell>
              <TableCell className="hidden sm:table-cell">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="ghost">
                      <ShieldCheck />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent align="start" className="max-h-80 overflow-y-scroll">
                    <PopoverHeader>
                      <PopoverTitle>{`${employee.name}'s permissions`}</PopoverTitle>
                    </PopoverHeader>
                    <Table>
                      <TableBody >
                        {employee.permissions?.map((value, index) => (
                          <TableRow key={index}>
                            <TableCell>{permissionsToGen[value as keyof typeof permissionsToGen] || value}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </PopoverContent>
                </Popover>
              </TableCell>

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
            </TableRow>)
          }
        )}
      </TableBody>
    </Table>

  )
}
