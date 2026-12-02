import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/auth-shell";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Sign In — AURELIA",
  description:
    "Sign in to manage your upcoming spa rituals, private appointments, and saved sanctuaries.",
};

const LOGIN_HIGHLIGHTS = [
  "Instant Slot Confirmation",
  "Curated Master Specialists",
  "Personal Ritual History",
] as const;

export default function LoginPage() {
  return (
    <AuthShell
      mode="login"
      title="Welcome Back"
      subtitle="Sign in to manage your upcoming appointments and saved sanctuaries."
      quote="Your private sanctuary, effortlessly reserved."
      highlights={LOGIN_HIGHLIGHTS}
    >
      <LoginForm />
    </AuthShell>
  );
}
