"use client";

import { yupResolver } from "@hookform/resolvers/yup";
import { Controller, useForm } from "react-hook-form";
import { Sparkles } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "@/components/ui/toast";
import { loginSchema, type LoginFormValues } from "@/schemas/login-schema";
import { authService, type LoginResponse } from "@/services/auth-service";
import { useAuthStore } from "@/stores/auth-store";
import { AuthField } from "./auth-field";
import { AuthSocialButtons } from "./auth-social-buttons";

export function LoginForm() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);
  const setIsLoading = useAuthStore((state) => state.setIsLoading);
  const isAuthLoading = useAuthStore((state) => state.isLoading);
  const {
    control,
    handleSubmit,
    formState: { isValid, isSubmitting, isValidating },
  } = useForm<LoginFormValues>({
    resolver: yupResolver(loginSchema),
    mode: "onChange",
    defaultValues: { email: "", password: "", rememberMe: true },
  });

  const onValidSubmit = async ({ email, password }: LoginFormValues) => {
    setIsLoading(true);

    try {
      const response = await authService.login<LoginResponse>({
        email: email.trim(),
        password,
      });
      const { user, accessToken } = response.data;

      if (!user || !accessToken) {
        throw new Error("Invalid login response.");
      }

      window.localStorage.setItem("accessToken", accessToken);
      setAuth(user, accessToken);
      toast.add({ title: "Signed in successfully.", type: "success" });
      router.replace("/home");
    } catch {
      toast.add({ title: "Bad Predential", type: "error" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      <form noValidate onSubmit={handleSubmit(onValidSubmit)} className="space-y-4">
        <Controller
          name="email"
          control={control}
          render={({ field, fieldState }) => (
            <AuthField
              id="login-email"
              {...field}
              value={field.value}
              onChange={(event) => field.onChange(event.currentTarget.value)}
              label="Email Address"
              type="text"
              inputMode="email"
              autoComplete="username"
              spellCheck={false}
              autoCorrect="off"
              autoCapitalize="none"
              enterKeyHint="next"
              placeholder="guest@aurelia.com"
              required
              hasError={Boolean(fieldState.error)}
              errorMessage={fieldState.error?.message ?? "Enter an email in the format name@example.com."}
            />
          )}
        />

        <Controller
          name="password"
          control={control}
          render={({ field, fieldState }) => (
            <AuthField
              id="login-password"
              {...field}
              value={field.value}
              onChange={(event) => field.onChange(event.currentTarget.value)}
              label="Password"
              type="password"
              autoComplete="current-password"
              enterKeyHint="done"
              hint="At least 8 characters with an uppercase letter, a number, and a special character."
              placeholder="••••••••••••"
              required
              minLength={8}
              allowPasswordToggle
              hasError={Boolean(fieldState.error)}
              errorMessage={fieldState.error?.message ?? "Password must meet all the requirements above."}
              labelAction={
                <details className="group relative py-1 -my-1 text-xs">
                  <summary className="cursor-pointer list-none font-medium text-[#9E784F] underline-offset-4 hover:text-[#84613D] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E784F] [&::-webkit-details-marker]:hidden">
                    Forgot password?
                  </summary>
                  <div
                    role="status"
                    className="absolute top-full right-0 z-20 mt-2 flex w-72 items-start gap-2 rounded-xl border border-[#E5DDD2] bg-[#FAF7F2] p-3 text-xs leading-relaxed whitespace-normal text-[#3E3833] shadow-lg"
                  >
                    <Sparkles className="mt-0.5 size-4 shrink-0 text-[#9E784F]" aria-hidden="true" />
                    <span>Enter your email above to receive a one-time password reset code.</span>
                  </div>
                </details>
              }
            />
          )}
        />

        <Controller
          name="rememberMe"
          control={control}
          render={({ field }) => (
            <div className="flex items-center gap-2.5 pt-0.5">
              <input
                id="login-remember"
                name={field.name}
                type="checkbox"
                checked={field.value}
                onBlur={field.onBlur}
                onChange={(event) => field.onChange(event.currentTarget.checked)}
                ref={field.ref}
                className="size-4 rounded border-[#E5DDD2] accent-[#9E784F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E784F]"
              />
              <label
                htmlFor="login-remember"
                className="cursor-pointer py-1 -my-1 text-xs font-medium text-[#3E3833] select-none"
              >
                Keep me signed in for 30 days
              </label>
            </div>
          )}
        />

        <button
          type="submit"
          disabled={!isValid || isSubmitting || isValidating || isAuthLoading}
          className="mt-1 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#1E1A17] px-6 text-sm font-semibold text-[#FAF7F2] transition-all hover:bg-[#332C27] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E784F] active:translate-y-px disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? "Signing In..." : "Sign In"}
        </button>
      </form>

      <AuthSocialButtons
        dividerLabel="or continue with"
        onSelectProvider={(provider) =>
          toast.add({ title: `${provider} sign-in trigger (UI Preview).`, type: "info" })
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
            onClick={() => toast.add({ title: "Partner Venue Portal UI preview.", type: "info" })}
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
