"use client";

import { CheckCircle2, Sparkles } from "lucide-react";
import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { useAuthStore } from "@/stores/auth-store";
import { AuthField } from "./auth-field";
import { AuthSocialButtons } from "./auth-social-buttons";
import { useAccessibleFormValidation } from "./use-form-accessibility";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+\d][\d\s().-]{7,17}$/;

function isValidIdentifier(value: string): boolean {
  const trimmed = value.trim();
  return EMAIL_PATTERN.test(trimmed) || PHONE_PATTERN.test(trimmed);
}

/**
 * Client-side Login UI form matching the AURELIA Warm Quiet Luxury design system.
 */
export function LoginForm() {
  const setUser = useAuthStore((state) => state.setUser);
  const formRef = useRef<HTMLFormElement>(null);
  const { announcerRef } = useAccessibleFormValidation(formRef);

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [statusNote, setStatusNote] = useState<string | null>(null);
  const [recoveryOpen, setRecoveryOpen] = useState(false);

  const handleIdentifierChange = (value: string, input: HTMLInputElement) => {
    setIdentifier(value);
    setStatusNote(null);
    if (!value.trim()) {
      input.setCustomValidity("");
    } else if (!isValidIdentifier(value)) {
      input.setCustomValidity(
        "Enter a valid email address or phone number (e.g. guest@aurelia.com)."
      );
    } else {
      input.setCustomValidity("");
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;

    const idInput = form.elements.namedItem("identifier");
    if (idInput instanceof HTMLInputElement && !isValidIdentifier(identifier)) {
      idInput.setCustomValidity(
        "Enter a valid email address or phone number (e.g. guest@aurelia.com)."
      );
    }

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(":invalid");
      firstInvalid?.focus();
      form.reportValidity();
      return;
    }

    const normalizedIdentifier = identifier.trim();
    setUser(
      EMAIL_PATTERN.test(normalizedIdentifier)
        ? { email: normalizedIdentifier }
        : { phone: normalizedIdentifier }
    );
    setStatusNote(
      `Signed in (UI Preview) as ${normalizedIdentifier}${rememberMe ? " • Session remembered for 30 days" : ""}`
    );
  };

  return (
    <div className="space-y-5">
      <div
        ref={announcerRef}
        aria-live="polite"
        className="visually-hidden"
      />

      {statusNote ? (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border border-[#4E6655]/30 bg-[#4E6655]/10 px-4 py-3 text-xs leading-relaxed text-[#2F4235]"
        >
          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#4E6655]" aria-hidden="true" />
          <span>{statusNote}</span>
        </div>
      ) : null}

      {recoveryOpen ? (
        <div
          role="status"
          className="flex items-start justify-between gap-3 rounded-xl border border-[#E5DDD2] bg-[#F1EAE0]/80 px-4 py-3 text-xs leading-relaxed text-[#3E3833]"
        >
          <div className="flex items-start gap-2">
            <Sparkles className="mt-0.5 size-4 shrink-0 text-[#9E784F]" aria-hidden="true" />
            <span>
              Concierge password reset link preview: enter your email or phone below to receive a one-time reset code.
            </span>
          </div>
          <button
            type="button"
            onClick={() => setRecoveryOpen(false)}
            className="shrink-0 font-medium text-[#9E784F] underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E784F]"
          >
            Dismiss
          </button>
        </div>
      ) : null}

      <form
        ref={formRef}
        method="post"
        noValidate
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        <AuthField
          id="login-identifier"
          name="identifier"
          label="Email or Phone"
          type="text"
          inputMode="email"
          autoComplete="username"
          spellCheck={false}
          autoCorrect="off"
          autoCapitalize="none"
          enterKeyHint="next"
          placeholder="guest@aurelia.com"
          required
          value={identifier}
          onChange={(e) => handleIdentifierChange(e.target.value, e.currentTarget)}
          errorMessage="Enter an email address or phone number in a valid format."
        />

        <AuthField
          id="login-password"
          name="password"
          label="Password"
          type="password"
          autoComplete="current-password"
          enterKeyHint="done"
          placeholder="••••••••••••"
          required
          minLength={6}
          allowPasswordToggle
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setStatusNote(null);
          }}
          errorMessage="Please enter your password (at least 6 characters)."
          labelAction={
            <button
              type="button"
              onClick={() => setRecoveryOpen((prev) => !prev)}
              className="py-1 -my-1 text-xs font-medium text-[#9E784F] underline-offset-4 transition-colors hover:text-[#84613D] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E784F]"
            >
              Forgot password?
            </button>
          }
        />

        <div className="flex items-center gap-2.5 pt-0.5">
          <input
            id="login-remember"
            name="remember"
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            className="size-4 rounded border-[#E5DDD2] accent-[#9E784F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E784F]"
          />
          <label
            htmlFor="login-remember"
            className="cursor-pointer py-1 -my-1 text-xs font-medium text-[#3E3833] select-none"
          >
            Keep me signed in for 30 days
          </label>
        </div>

        <button
          type="submit"
          className="mt-1 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#1E1A17] px-6 text-sm font-semibold text-[#FAF7F2] transition-all hover:bg-[#332C27] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E784F] active:translate-y-px"
        >
          Sign In
        </button>
      </form>

      <AuthSocialButtons
        dividerLabel="or continue with"
        onSelectProvider={(provider) =>
          setStatusNote(`${provider} sign-in trigger (UI Preview) — ready to connect OAuth.`)
        }
      />

      <div className="space-y-2 pt-1 text-center text-xs text-[#6B625B]">
        <p>
          New to Aurelia?{" "}
          <Link
            href="/register"
            className="font-semibold text-[#9E784F] underline-offset-4 transition-colors hover:text-[#84613D] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E784F]"
          >
            Create an account
          </Link>
        </p>
        <p>
          <button
            type="button"
            onClick={() =>
              setStatusNote(
                "Partner Venue Portal UI trigger — redirects spa & clinic owners to partner sign-in."
              )
            }
            className="inline-flex items-center gap-1 py-1 font-medium text-[#9E784F] underline-offset-4 transition-colors hover:text-[#84613D] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E784F]"
          >
            <span>Partner Venue Portal</span>
            <span aria-hidden="true">&rarr;</span>
          </button>
        </p>
      </div>
    </div>
  );
}
