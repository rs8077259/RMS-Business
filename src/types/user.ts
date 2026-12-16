export type subscription = {
  starts:string,
  ends: string,
  subscription: {
    subscription:string
  }
}
export type user = {
  id:string,
  name: string,
  email: string,
  phno: string,
  avatar:string,
  phno_verified_at: string | null,
  email_verified_at: string | null,
  two_factor_auth: number | boolean,
  employee_id: null | number,
  created_at: string,
  updated_at: string,
  roles: string[],
  permissions: string[]
  subscription:subscription

}
