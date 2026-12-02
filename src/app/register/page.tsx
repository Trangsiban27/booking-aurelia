import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/auth-shell";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = {
  title: "Create Account — AURELIA",
  description:
    "Create your private AURELIA profile for effortless appointment booking and tailored preferences.",
};

const REGISTER_HIGHLIGHTS = [
  "Priority Time Slots",
  "SMS & Calendar Reminders",
  "Tailored Pre-Arrival Notes",
] as const;

export default function RegisterPage() {
  return (
    <AuthShell
      mode="register"
      title="Begin Your Ritual"
      subtitle="Create a private profile for effortless booking and tailored sanctuary preferences."
      quote="Begin your journey of calm & care."
      highlights={REGISTER_HIGHLIGHTS}
    >
      <RegisterForm />
    </AuthShell>
  );
}
