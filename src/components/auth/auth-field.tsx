"use client";

import { AlertCircle, Eye, EyeOff } from "lucide-react";
import {
  forwardRef,
  useId,
  useState,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface AuthFieldProps
  extends Omit<ComponentPropsWithoutRef<"input">, "size"> {
  id: string;
  label: string;
  errorMessage: string;
  hasError?: boolean;
  hint?: string;
  labelAction?: ReactNode;
  allowPasswordToggle?: boolean;
}

/**
 * Accessible form input field with stacked label, pre-input hint (not covered by autofill),
 * deferred :user-invalid error state, and optional accessible password reveal toggle.
 */
export const AuthField = forwardRef<HTMLInputElement, AuthFieldProps>(
  function AuthField(
    {
      id,
      label,
      errorMessage,
      hasError,
      hint,
      labelAction,
      allowPasswordToggle = false,
      type = "text",
      className,
      "aria-describedby": ariaDescribedBy,
      ...inputProps
    },
    ref
  ) {
    const hasControlledError = hasError !== undefined;
    const isInvalid = hasError ?? false;
    const [showPassword, setShowPassword] = useState(false);
    const generatedId = useId();
    const errorId = `${id}-error`;
    const hintId = hint ? `${id}-hint` : undefined;
    const toggleWarningId = `toggle-warning-${generatedId}`;

    const resolvedType =
      allowPasswordToggle && type === "password"
        ? showPassword
          ? "text"
          : "password"
        : type;

    const describedBy =
      [hintId, ariaDescribedBy, isInvalid ? errorId : undefined]
        .filter(Boolean)
        .join(" ") || undefined;

    const errorContent = (
      <>
        <span role="img" aria-label="Error" className="mt-0.5 shrink-0">
          <AlertCircle className="size-3.5" aria-hidden="true" />
        </span>
        <span>{errorMessage}</span>
      </>
    );

    return (
      <div className="aurelia-field flex flex-col">
        <div className="mb-1.5 flex items-baseline justify-between gap-3">
          <Label
            htmlFor={id}
            className="inline-block py-1 -my-1 text-[11px] font-semibold uppercase tracking-[0.09em] text-[#3E3833]"
          >
            {label}
            {inputProps.required ? (
              <span aria-hidden="true" className="ml-0.5 text-[#9E784F]">
                *
              </span>
            ) : null}
          </Label>
          {labelAction}
        </div>

        {hint ? (
          <span id={hintId} className="mb-1.5 block text-xs text-[#6B625B]">
            {hint}
          </span>
        ) : null}

        <div className="relative">
          <Input
            id={id}
            type={resolvedType}
            aria-invalid={isInvalid}
            aria-describedby={describedBy}
            data-error={errorId}
            className={cn(
              "aurelia-input h-auto min-h-12 [@media(pointer:coarse)]:min-h-[52px] w-full rounded-xl border border-[#E5DDD2] bg-white px-3.5 py-3 text-[#1E1A17] placeholder:text-[#6B625B]/60",
              allowPasswordToggle && "pr-12",
              isInvalid && "user-invalid-fallback",
              className
            )}
            {...inputProps}
            ref={ref}
          />

          {allowPasswordToggle ? (
            <>
              <button
                type="button"
                onMouseDown={(event) => event.preventDefault()}
                onClick={(event) => {
                  event.preventDefault();
                  setShowPassword((prev) => !prev);
                }}
                aria-pressed={showPassword}
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-describedby={toggleWarningId}
                className="absolute right-1.5 top-1/2 z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-lg text-[#6B625B] transition-colors hover:bg-[#F1EAE0] hover:text-[#1E1A17] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E784F]"
              >
                {showPassword ? (
                  <EyeOff className="size-4" aria-hidden="true" />
                ) : (
                  <Eye className="size-4" aria-hidden="true" />
                )}
              </button>
              <span id={toggleWarningId} className="visually-hidden">
                Warning: this will display your password on the screen.
              </span>
            </>
          ) : null}
        </div>

        {hasControlledError ? (
          isInvalid ? (
            <div
              id={errorId}
              role="alert"
              className="mt-1.5 flex items-start gap-1.5 text-xs leading-snug text-[#B44C43]"
            >
              {errorContent}
            </div>
          ) : null
        ) : (
          <div
            id={errorId}
            className="aurelia-error-msg mt-1.5 items-start gap-1.5 text-xs leading-snug text-[#B44C43]"
          >
            {errorContent}
          </div>
        )}
      </div>
    );
  }
);
