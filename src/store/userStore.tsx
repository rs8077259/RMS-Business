import { create } from "zustand";


export type BusinessType = {
  id: string,
  name?: string | null,
  trademark?: {trademark:string|null}|null,
}

interface User {
  id: string;
  name: string;
  email: string;
  phno: string;
  phno_verified_at: null | string,
  email_verified_at: null | string,
  employee_id: null | number,
  created_at: string,
  updated_at: string,
  roles: string[],
  permissions: string[],
  restaurants: BusinessType[] | null,
  trademarks:BusinessType[]|null

}

interface UserStore {
  user: User | null;
  setUser: (newUser: User | null) => void;
}

export const useUserStore = create<UserStore>((set) => ({
  user: null,
  setUser: (newUser) => set({ user: newUser }),
}));
