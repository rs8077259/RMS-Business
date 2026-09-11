import { create } from "zustand";


export type BusinessType = {
  id: string,
  name?: string | null,
  trademark?: {trademark:string|null}|null,
}
import type { user } from "@/types/user";
interface UserStore {
  user: user | null;
  setUser: (newUser: user | null) => void;
}

export const useUserStore = create<UserStore>((set) => ({
  user: null,
  setUser: (newUser) => set({ user: newUser }),
}));
