import { create } from "zustand";

export type AuthUser = {
  id?: string | number;
  fullName?: string;
  email?: string;
  phone?: string;
  role?: string;
};

export type AuthState = {
  user: AuthUser | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
};

type AuthStore = AuthState & {
  setAuth: (user: AuthUser, accessToken: string) => void;
  setAccessToken: (accessToken: string | null) => void;
  setIsLoading: (isLoading: boolean) => void;
  clearAuth: () => void;
};

/** Global auth state. Keep passwords out of this store. */
export const useAuthStore = create<AuthStore>()((set) => ({
  user: null,
  accessToken: null,
  isAuthenticated: false,
  isLoading: false,
  setAuth: (user, accessToken) =>
    set({ user, accessToken, isAuthenticated: true }),
  setAccessToken: (accessToken) =>
    set({ accessToken, isAuthenticated: Boolean(accessToken) }),
  setIsLoading: (isLoading) => set({ isLoading }),
  clearAuth: () => {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem("accessToken");
    }

    set({
      user: null,
      accessToken: null,
      isAuthenticated: false,
      isLoading: false,
    });
  },
}));
