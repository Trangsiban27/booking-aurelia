"use client";

import { AlertCircle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { yupResolver } from "@hookform/resolvers/yup";
import { Controller, useForm, useWatch } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";
import { passwordRules, registerSchema, type RegisterFormValues } from "@/schemas/register-schema";
import { ApiError, authService, type RegisterPayload } from "@/services/auth-service";
import { AuthField } from "./auth-field";
import { AuthSocialButtons } from "./auth-social-buttons";

function computePasswordStrength(password: string): {
  score: 0 | 1 | 2 | 3;
  label: string;
} {
  if (!password) {
    return { score: 0, label: "Use 8+ characters with an uppercase letter, a number & a special character" };
  }
  let checks = 0;
  if (password.length >= passwordRules.minLength) checks += 1;
  if (passwordRules.uppercase.test(password)) checks += 1;
  if (passwordRules.number.test(password)) checks += 1;
  if (passwordRules.specialCharacter.test(password)) checks += 1;

  if (checks <= 1) return { score: 1, label: "Weak • Use 8+ characters, uppercase, a number & a special character" };
  if (checks < 4) return { score: 2, label: "Moderate • Meet all password requirements above" };
  return { score: 3, label: "Strong password • 8+ characters" };
}

/**
 * Registration form with Yup validation and the AURELIA visual design system.
 */
export function RegisterForm() {
  const router = useRouter();
  const {
    control,
    handleSubmit,
    formState: { errors, isValid, isValidating },
  } = useForm<RegisterFormValues>({
    resolver: yupResolver(registerSchema),
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      password: "",
      agreedTerms: false,
    },
  });

  const registrationMutation = useMutation({
    mutationFn: (payload: RegisterPayload) => authService.register(payload),
    onError: (error) => {
      const body = error instanceof ApiError ? error.body : null;
      const message =
        typeof body === "object" && body !== null && "message" in body &&
        typeof body.message === "string"
          ? body.message.trim()
          : "";

      toast.add({
        title: message || "Unable to create your account. Please try again later.",
        type: "error",
      });
    },
    onSuccess: () => {
      toast.add({
        title: "Account created successfully",
        description: "Please sign in to continue.",
        type: "success",
      });
      router.replace("/login");
    },
  });

  const password = useWatch({ control, name: "password" }) ?? "";
  const strength = computePasswordStrength(password);

  const clearFeedback = () => {
    registrationMutation.reset();
  };

  const onValidSubmit = (values: RegisterFormValues) => {
    if (registrationMutation.isPending) return;

    registrationMutation.mutate({
      fullName: values.fullName,
      email: values.email,
      phone: values.phone,
      password: values.password,
    });
  };

  const handleRegister = handleSubmit(onValidSubmit);

  return (
    <div className="space-y-5">
      <form
        noValidate
        onChange={clearFeedback}
        onSubmit={handleRegister}
        className="space-y-4"
      >
        <Controller
          name="fullName"
          control={control}
          render={({ field, fieldState }) => (
            <AuthField
              id="register-name"
              name={field.name}
              value={field.value ?? ""}
              onChange={(event) => field.onChange(event.currentTarget.value)}
              onBlur={(event) => {
                field.onChange(event.currentTarget.value);
                field.onBlur();
              }}
              ref={field.ref}
              label="Full Name"
              type="text"
              autoComplete="name"
              enterKeyHint="next"
              placeholder="Minh Anh Nguyen"
              required
              hint="Maximum 60 characters."
              hasError={Boolean(fieldState.error)}
              errorMessage={fieldState.error?.message ?? "Please enter your full name (maximum 60 characters)."}
            />
          )}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1.25fr_1fr] sm:gap-3">
          <Controller
            name="email"
            control={control}
            render={({ field, fieldState }) => (
              <AuthField
                id="register-email"
                name={field.name}
                value={field.value ?? ""}
                onChange={(event) => field.onChange(event.currentTarget.value)}
                onBlur={(event) => {
                  field.onChange(event.currentTarget.value);
                  field.onBlur();
                }}
                ref={field.ref}
                label="Email Address"
                type="email"
                autoComplete="username"
                spellCheck={false}
                autoCorrect="off"
                autoCapitalize="none"
                enterKeyHint="next"
                placeholder="minhanh@example.com"
                required
                hasError={Boolean(fieldState.error)}
                errorMessage={fieldState.error?.message ?? "Enter an email in the format name@example.com."}
              />
            )}
          />

          <Controller
            name="phone"
            control={control}
            render={({ field, fieldState }) => (
              <AuthField
                id="register-phone"
                name={field.name}
                value={field.value ?? ""}
                onChange={(event) => field.onChange(event.currentTarget.value)}
                onBlur={(event) => {
                  field.onChange(event.currentTarget.value);
                  field.onBlur();
                }}
                ref={field.ref}
                label="Phone Number"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                enterKeyHint="next"
                placeholder="+84 90 123 4567"
                required
                hasError={Boolean(fieldState.error)}
                errorMessage={fieldState.error?.message ?? "Enter a valid phone number for SMS appointment reminders."}
              />
            )}
          />
        </div>

        <div className="space-y-2">
          <Controller
            name="password"
            control={control}
            render={({ field, fieldState }) => (
              <AuthField
                id="register-password"
                name={field.name}
                value={field.value ?? ""}
                onChange={(event) => field.onChange(event.currentTarget.value)}
                onBlur={(event) => {
                  field.onChange(event.currentTarget.value);
                  field.onBlur();
                }}
                ref={field.ref}
                label="Password"
                type="password"
                autoComplete="new-password"
                enterKeyHint="done"
                hint="At least 8 characters with an uppercase letter, a number, and a special character."
                placeholder="••••••••••••"
                required
                minLength={8}
                allowPasswordToggle
                hasError={Boolean(fieldState.error)}
                errorMessage={fieldState.error?.message ?? "Password must be at least 8 characters long."}
              />
            )}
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
            <Controller
              name="agreedTerms"
              control={control}
              render={({ field }) => (
                <Checkbox
                  id="register-terms"
                  nativeButton
                  render={<button type="button" />}
                  name={field.name}
                  required
                  checked={field.value}
                  onBlur={field.onBlur}
                  onCheckedChange={(checked) => field.onChange(checked)}
                  onClick={(event) => {
                    // Update from the button click without synthesizing a hidden-input click.
                    event.preventBaseUIHandler();
                    field.onChange(!field.value);
                    clearFeedback();
                  }}
                  ref={field.ref}
                  aria-invalid={Boolean(errors.agreedTerms)}
                  aria-describedby={errors.agreedTerms ? "register-terms-error" : undefined}
                  className={cn(
                    "mt-0.5 size-4 cursor-pointer rounded border-[#E5DDD2] bg-white text-white data-checked:border-[#9E784F] data-checked:bg-[#9E784F] data-checked:text-white",
                    errors.agreedTerms && "border-[#B44C43]"
                  )}
                />
              )}
            />
            <div className="text-xs leading-relaxed font-medium text-[#3E3833]">
              <Label
                htmlFor="register-terms"
                className="inline cursor-pointer py-1 text-xs leading-relaxed"
              >
                I agree to the
              </Label>{" "}
              <button
                type="button"
                onClick={() =>
                  toast.add({ title: "Terms of Service UI preview modal triggered.", type: "info" })
                }
                className="font-medium text-[#9E784F] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E784F]"
              >
                Terms
              </button>{" "}
              &amp;{" "}
              <button
                type="button"
                onClick={() =>
                  toast.add({ title: "Privacy Policy UI preview modal triggered.", type: "info" })
                }
                className="font-medium text-[#9E784F] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E784F]"
              >
                Privacy Policy
              </button>
            </div>
          </div>

          {errors.agreedTerms?.message ? (
            <div
              id="register-terms-error"
              role="alert"
              className="mt-1.5 flex items-start gap-1.5 text-xs text-[#B44C43]"
            >
              <span role="img" aria-label="Error" className="mt-0.5 shrink-0">
                <AlertCircle className="size-3.5" aria-hidden="true" />
              </span>
              <span>{errors.agreedTerms.message}</span>
            </div>
          ) : null}
        </div>

        <Button
          type="button"
          variant="default"
          onClick={handleRegister}
          disabled={!isValid || isValidating || registrationMutation.isPending}
          className="mt-1 h-auto min-h-12 w-full rounded-full bg-[#1E1A17] px-6 text-sm font-semibold text-[#FAF7F2] transition-all hover:bg-[#332C27] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E784F] focus-visible:ring-0 active:translate-y-px disabled:cursor-wait disabled:opacity-70"
        >
          {registrationMutation.isPending ? "Creating Account..." : "Create Account"}
        </Button>
      </form>

      <AuthSocialButtons
        dividerLabel="or sign up with"
        onSelectProvider={(provider) =>
          toast.add({ title: `${provider} registration trigger (UI Preview) — ready to connect OAuth.`, type: "info" })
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
