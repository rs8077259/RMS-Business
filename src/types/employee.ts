export type Employee={
  id: string,
  name: string,
  email: string,
  avatar:string,
  phno: string,
  permissions: string[] | null
  roles:string[]|null
}
export type PendingEmployee = {
  id: string,
  email: string,
  permissions: string[] | null,
  expires:string|null
}
