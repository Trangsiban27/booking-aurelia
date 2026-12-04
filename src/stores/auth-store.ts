import { create } from "zustand";

export type AuthUser = {
  id?: string;
  fullName?: string;
  email?: string;
  phone?: string;
};

type AuthStore = {
  user: AuthUser | null;
  setUser: (user: AuthUser) => void;
  clearUser: () => void;
};

/** In-memory auth state. Keep passwords and access tokens out of this store. */
export const useAuthStore = create<AuthStore>()((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  clearUser: () => set({ user: null }),
}));
