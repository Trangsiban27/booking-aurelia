import Link from "next/link";
import { cn } from "@/lib/utils";

interface AuthTabsProps {
  mode: "login" | "register";
}

/**
 * Segmented pill switcher linking between Login and Register routes.
 */
export function AuthTabs({ mode }: AuthTabsProps) {
  const isLogin = mode === "login";

  return (
    <nav
      aria-label="Authentication mode"
      className="grid grid-cols-2 rounded-full border border-[#E5DDD2]/70 bg-[#F1EAE0] p-1"
    >
      <Link
        href="/login"
        aria-current={isLogin ? "page" : undefined}
        className={cn(
          "flex min-h-10 items-center justify-center rounded-full px-4 text-sm transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E784F]",
          isLogin
            ? "bg-white font-semibold text-[#1E1A17] shadow-[0_2px_10px_rgba(30,26,23,0.06)]"
            : "font-medium text-[#6B625B] hover:text-[#1E1A17]"
        )}
      >
        Sign In
      </Link>
      <Link
        href="/register"
        aria-current={!isLogin ? "page" : undefined}
        className={cn(
          "flex min-h-10 items-center justify-center rounded-full px-4 text-sm transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E784F]",
          !isLogin
            ? "bg-white font-semibold text-[#1E1A17] shadow-[0_2px_10px_rgba(30,26,23,0.06)]"
            : "font-medium text-[#6B625B] hover:text-[#1E1A17]"
        )}
      >
        Create Account
      </Link>
    </nav>
  );
}
