"use client";

import { AlertCircle, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { cn } from "@/lib/utils";
import { AuthField } from "./auth-field";
import { AuthSocialButtons } from "./auth-social-buttons";
import { useAccessibleFormValidation } from "./use-form-accessibility";

function computePasswordStrength(password: string): {
  score: 0 | 1 | 2 | 3;
  label: string;
} {
  if (!password) {
    return { score: 0, label: "Use 8+ characters with a mix of letters & numbers" };
  }
  let checks = 0;
  if (password.length >= 8) checks += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) checks += 1;
  if (/\d/.test(password) || /[^A-Za-z0-9]/.test(password)) checks += 1;

  if (checks <= 1) return { score: 1, label: "Weak • Add numbers or uppercase letters" };
  if (checks === 2) return { score: 2, label: "Moderate • Almost there" };
  return { score: 3, label: "Strong password • 8+ characters" };
}

/**
 * Client-side Register UI form matching the AURELIA Warm Quiet Luxury design system.
 */
export function RegisterForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const { announcerRef } = useAccessibleFormValidation(formRef);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [agreedTerms, setAgreedTerms] = useState(true);
  const [statusNote, setStatusNote] = useState<string | null>(null);

  const strength = computePasswordStrength(password);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(":invalid");
      firstInvalid?.focus();
      form.reportValidity();
      return;
    }

    setStatusNote(
      `Account created (UI Preview) for ${fullName.trim()} • SMS reminders ready at ${phone.trim()}`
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

      <form
        ref={formRef}
        method="post"
        noValidate
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        <AuthField
          id="register-name"
          name="fullName"
          label="Full Name"
          type="text"
          autoComplete="name"
          enterKeyHint="next"
          placeholder="Minh Anh Nguyen"
          required
          minLength={2}
          value={fullName}
          onChange={(e) => {
            setFullName(e.target.value);
            setStatusNote(null);
          }}
          errorMessage="Please enter your full name (at least 2 characters)."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1.25fr_1fr] sm:gap-3">
          <AuthField
            id="register-email"
            name="email"
            label="Email Address"
            type="email"
            autoComplete="username"
            spellCheck={false}
            autoCorrect="off"
            autoCapitalize="none"
            enterKeyHint="next"
            placeholder="minhanh@example.com"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setStatusNote(null);
            }}
            errorMessage="Enter an email in the format name@example.com."
          />

          <AuthField
            id="register-phone"
            name="phone"
            label="Phone Number"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            enterKeyHint="next"
            placeholder="+84 90 123 4567"
            required
            pattern="\+?[0-9][0-9 .\-]{7,18}"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              setStatusNote(null);
            }}
            errorMessage="Enter a valid phone number for SMS appointment reminders."
          />
        </div>

        <div className="space-y-2">
          <AuthField
            id="register-password"
            name="password"
            label="Password"
            type="password"
            autoComplete="new-password"
            enterKeyHint="done"
            hint="At least 8 characters with uppercase, lowercase, and a number."
            placeholder="••••••••••••"
            required
            minLength={8}
            allowPasswordToggle
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setStatusNote(null);
            }}
            errorMessage="Password must be at least 8 characters long."
          />

          {/* 3-segment Sage Olive password strength indicator */}
          <div className="space-y-1.5 pt-0.5">
            <div
              aria-hidden="true"
              className="grid grid-cols-3 gap-1.5"
            >
              {[1, 2, 3].map((step) => (
                <div
                  key={step}
                  className={cn(
                    "h-1 rounded-full transition-colors duration-200",
                    strength.score >= step ? "bg-[#4E6655]" : "bg-[#E5DDD2]"
                  )}
                />
              ))}
            </div>
            <p
              className={cn(
                "text-[11px] font-medium",
                strength.score === 3 ? "text-[#4E6655]" : "text-[#6B625B]"
              )}
            >
              {strength.label}
            </p>
          </div>
        </div>

        <div className="aurelia-field pt-0.5">
          <div className="flex items-start gap-2.5">
            <input
              id="register-terms"
              name="terms"
              type="checkbox"
              required
              aria-invalid="false"
              data-error="register-terms-error"
              checked={agreedTerms}
              onChange={(e) => setAgreedTerms(e.target.checked)}
              className="aurelia-input mt-0.5 size-4 rounded border-[#E5DDD2] accent-[#9E784F]"
            />
            <label
              htmlFor="register-terms"
              className="cursor-pointer py-1 -my-1 text-xs leading-relaxed text-[#3E3833] select-none"
            >
              I agree to the{" "}
              <button
                type="button"
                onClick={() =>
                  setStatusNote("Terms of Service UI preview modal triggered.")
                }
                className="font-medium text-[#9E784F] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E784F]"
              >
                Terms
              </button>{" "}
              &amp;{" "}
              <button
                type="button"
                onClick={() =>
                  setStatusNote("Privacy Policy UI preview modal triggered.")
                }
                className="font-medium text-[#9E784F] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E784F]"
              >
                Privacy Policy
              </button>
            </label>
          </div>

          <div
            id="register-terms-error"
            className="aurelia-error-msg mt-1.5 items-start gap-1.5 text-xs text-[#B44C43]"
          >
            <span role="img" aria-label="Error" className="mt-0.5 shrink-0">
              <AlertCircle className="size-3.5" aria-hidden="true" />
            </span>
            <span>Please accept the Terms &amp; Privacy Policy to continue.</span>
          </div>
        </div>

        <button
          type="submit"
          className="mt-1 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#1E1A17] px-6 text-sm font-semibold text-[#FAF7F2] transition-all hover:bg-[#332C27] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E784F] active:translate-y-px"
        >
          Create Account
        </button>
      </form>

      <AuthSocialButtons
        dividerLabel="or sign up with"
        onSelectProvider={(provider) =>
          setStatusNote(`${provider} registration trigger (UI Preview) — ready to connect OAuth.`)
        }
      />

      <p className="pt-1 text-center text-xs text-[#6B625B]">
        Already a member?{" "}
        <Link
          href="/login"
          className="font-semibold text-[#9E784F] underline-offset-4 transition-colors hover:text-[#84613D] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E784F]"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
