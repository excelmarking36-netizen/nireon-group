import type { ReactNode } from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

interface PageShellProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
}

/**
 * Shared editorial page layout for subpages:
 * Center-aligned masthead on Pure Black (#0A0A0A / #141414)
 * with #9E1B32 accents, crisp off-white body, and global footer.
 */
export function PageShell({ kicker, title, subtitle, children }: PageShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8F8F8] text-[#0A0A0A]">
      <section className="relative overflow-hidden border-b border-[#9E1B32] bg-[#0A0A0A] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 75% at 50% 20%, rgba(158, 27, 50, 0.14), transparent 70%), linear-gradient(180deg, #0A0A0A 0%, #141414 100%)",
          }}
        />
        <SiteHeader variant="overlay" />

        <div className="relative z-10 mx-auto flex max-w-[1380px] flex-col items-center px-6 py-12 text-center md:px-10 md:py-16">
          {kicker && (
            <p className="mb-4 inline-flex items-center justify-center gap-3 text-xs font-semibold tracking-[0.2em] text-[#C92A46] uppercase">
              <span aria-hidden="true" className="inline-block h-[1px] w-7 bg-[#9E1B32]" />
              <span>{kicker}</span>
              <span aria-hidden="true" className="inline-block h-[1px] w-7 bg-[#9E1B32]" />
            </p>
          )}

          <h1 className="max-w-4xl font-sans text-3xl font-bold leading-[1.12] tracking-tight text-white md:text-5xl lg:text-[3.25rem]">
            {title}
          </h1>

          {subtitle && (
            <>
              <span
                aria-hidden="true"
                className="mt-5 block h-[2px] w-14 bg-[#9E1B32]"
              />
              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#E2E2E2] md:text-base">
                {subtitle}
              </p>
            </>
          )}
        </div>
      </section>

      <main className="mx-auto w-full max-w-[1380px] flex-1 px-6 pt-12 md:px-10 md:pt-16">
        {children}
      </main>

      <SiteFooter />
    </div>
  );
}
