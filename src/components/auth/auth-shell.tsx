import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { AuthTabs } from "./auth-tabs";

interface AuthShellProps {
  mode: "login" | "register";
  title: string;
  subtitle: string;
  quote: string;
  highlights: readonly string[];
  children: ReactNode;
}

/**
 * Shared 50/50 split editorial layout on desktop and rounded sanctuary sheet on mobile.
 */
export function AuthShell({
  mode,
  title,
  subtitle,
  quote,
  highlights,
  children,
}: AuthShellProps) {
  return (
    <div className="min-h-screen w-full bg-[#FAF7F2] text-[#1E1A17] lg:grid lg:grid-cols-2">
      {/* Desktop Left Editorial Sanctuary Panel */}
      <aside className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-[#1E1A17] p-12 xl:p-16 text-[#FAF7F2]">
        <Image
          src="/images/auth-sanctuary.jpg"
          alt="Sunlit architectural travertine and oak spa sanctuary with calm reflection pool"
          fill
          priority
          sizes="50vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#1E1A17]/75 via-[#1E1A17]/25 to-[#1E1A17]/90"
        />

        <div className="relative z-10 flex flex-col items-start gap-3">
          <Link
            href="/"
            className="font-serif text-[28px] font-medium tracking-[0.14em] uppercase text-[#FAF7F2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAF7F2]"
          >
            AURELIA
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-[#FAF7F2]/85 underline-offset-4 transition-colors hover:text-[#FAF7F2] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAF7F2]"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>Back to Explore</span>
          </Link>
        </div>

        <div className="relative z-10 max-w-md space-y-5">
          <blockquote className="font-serif text-[40px] xl:text-[44px] font-medium leading-[1.12] tracking-[-0.015em] text-[#FAF7F2]">
            {quote}
          </blockquote>
          <ul className="space-y-2 text-sm text-[#FAF7F2]/85">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-[#9E784F]"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Right Workspace (Desktop) / Stacked Header + Sheet (Mobile) */}
      <div className="flex min-h-screen flex-col bg-[#FAF7F2]">
        {/* Mobile Compact Sanctuary Header */}
        <header className="relative flex h-40 w-full items-center justify-center overflow-hidden bg-[#1E1A17] px-5 pb-4 lg:hidden">
          <Image
            src="/images/auth-sanctuary.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-70"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#1E1A17]/65 via-[#1E1A17]/35 to-[#1E1A17]/75"
          />
          <Link
            href="/"
            aria-label="Back to Explore"
            className="absolute left-4 top-5 z-10 inline-flex size-11 items-center justify-center rounded-full text-[#FAF7F2] transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F2]"
          >
            <ArrowLeft className="size-5" aria-hidden="true" />
          </Link>
          <Link
            href="/"
            className="relative z-10 font-serif text-2xl font-medium tracking-[0.16em] uppercase text-[#FAF7F2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAF7F2]"
          >
            AURELIA
          </Link>
        </header>

        {/* Form Content Area */}
        <main className="relative z-10 -mt-6 flex flex-1 flex-col justify-center rounded-t-[24px] bg-[#FAF7F2] px-5 pt-7 pb-10 sm:px-8 lg:mt-0 lg:rounded-none lg:px-12 lg:py-8">
          <div className="mx-auto w-full max-w-[440px]">
            <AuthTabs mode={mode} />

            <div className="mt-6 text-center">
              <h1 className="font-serif text-[32px] sm:text-[36px] font-medium leading-[1.15] tracking-[-0.01em] text-[#1E1A17]">
                {title}
              </h1>
              <p className="mt-1.5 text-sm leading-relaxed text-[#6B625B]">
                {subtitle}
              </p>
            </div>

            <div className="mt-6">{children}</div>
          </div>
        </main>
      </div>
    </div>
  );
}
