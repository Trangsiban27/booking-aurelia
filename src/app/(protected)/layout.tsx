"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { authService } from "@/services/auth-service";
import { useAuthStore } from "@/stores/auth-store";

export default function ProtectedLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const accessToken = useAuthStore((state) => state.accessToken);
  const setAccessToken = useAuthStore((state) => state.setAccessToken);
  const setIsLoading = useAuthStore((state) => state.setIsLoading);
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const [isAuthResolved, setIsAuthResolved] = useState(false);

  useEffect(() => {
    let isCurrent = true;
    const storedAccessToken = window.localStorage.getItem("accessToken");

    if (!storedAccessToken) {
      clearAuth();
      router.replace("/login");
      setIsAuthResolved(true);
      return;
    }

    if (isAuthenticated && accessToken === storedAccessToken) {
      setIsAuthResolved(true);
      return;
    }

    const refreshAccessToken = async () => {
      setIsLoading(true);

      try {
        const response = await authService.refreshToken();
        const newAccessToken = response.data.accessToken;

        if (!newAccessToken) {
          throw new Error("Refresh response did not include an access token.");
        }

        if (!isCurrent) return;

        window.localStorage.setItem("accessToken", newAccessToken);
        setAccessToken(newAccessToken);
      } catch {
        if (!isCurrent) return;

        clearAuth();
        router.replace("/login");
      } finally {
        if (isCurrent) {
          setIsLoading(false);
          setIsAuthResolved(true);
        }
      }
    };

    void refreshAccessToken();

    return () => {
      isCurrent = false;
    };
  }, [
    accessToken,
    clearAuth,
    isAuthenticated,
    router,
    setAccessToken,
    setIsLoading,
  ]);

  if (!isAuthResolved || !isAuthenticated) return null;

  return children;
}
