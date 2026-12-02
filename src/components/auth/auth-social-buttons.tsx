"use client";

interface AuthSocialButtonsProps {
  dividerLabel: string;
  onSelectProvider?: (provider: "Google" | "Apple") => void;
}

/**
 * Secondary federated authentication triggers (Google & Apple) with 48px tap targets.
 */
export function AuthSocialButtons({
  dividerLabel,
  onSelectProvider,
}: AuthSocialButtonsProps) {
  return (
    <div className="space-y-4">
      <div className="relative flex items-center justify-center">
        <div
          aria-hidden="true"
          className="h-px w-full bg-[#E5DDD2]"
        />
        <span className="shrink-0 bg-[#FAF7F2] px-3 text-xs text-[#6B625B]">
          {dividerLabel}
        </span>
        <div
          aria-hidden="true"
          className="h-px w-full bg-[#E5DDD2]"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => onSelectProvider?.("Google")}
          className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full border border-[#E5DDD2] bg-white px-4 text-sm font-medium text-[#1E1A17] transition-colors hover:border-[#9E784F]/60 hover:bg-[#F1EAE0]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E784F] active:translate-y-px"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="size-4 shrink-0"
          >
            <path
              fill="#EA4335"
              d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.9-5.5 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.9 1.5l2.6-2.5C16.8 3.4 14.6 2.5 12 2.5 6.8 2.5 2.5 6.8 2.5 12S6.8 21.5 12 21.5c6.9 0 9.1-4.8 9.1-7.3 0-.5 0-.9-.1-1.3H12z"
            />
            <path
              fill="#4285F4"
              d="M21.1 14.2c0-.5 0-.9-.1-1.3H12v3.9h5.5c-.3 1.4-1.2 2.5-2.4 3.2l3.7 2.9c2.2-2 3.3-5 3.3-8.7z"
            />
            <path
              fill="#FBBC05"
              d="M6 14.2c-.2-.7-.4-1.4-.4-2.2s.1-1.5.4-2.2L2.2 6.9C1.4 8.4 1 10.1 1 12s.4 3.6 1.2 5.1L6 14.2z"
            />
            <path
              fill="#34A853"
              d="M12 21.5c2.6 0 4.8-.9 6.4-2.4l-3.7-2.9c-.9.6-2 .9-2.7.9-2.1 0-3.9-1.4-4.5-3.4l-3.8 2.9c1.6 3.1 4.8 4.9 8.3 4.9z"
            />
          </svg>
          <span>Google</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectProvider?.("Apple")}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#E5DDD2] bg-white px-4 text-sm font-medium text-[#1E1A17] transition-colors hover:border-[#9E784F]/60 hover:bg-[#F1EAE0]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E784F] active:translate-y-px"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="size-4 shrink-0"
          >
            <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
          </svg>
          <span>Apple</span>
        </button>
      </div>
    </div>
  );
}
