import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { AGENCY_INFO, NAV_LINKS } from "@/src/data/agency";
import { NireonLogo } from "./NireonLogo";

interface SiteHeaderProps {
  variant?: "overlay" | "solid";
}

export function SiteHeader({ variant = "overlay" }: SiteHeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [drawerOpen]);

  const isActiveLink = (to: string) => {
    if (to === "/") return pathname === "/";
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  // Submissions has its dedicated header action button on desktop
  const centerLinks = NAV_LINKS.filter((item) => item.to !== "/submissions");

  return (
    <>
      <header
        className={`${
          variant === "overlay"
            ? "relative z-30 w-full bg-transparent"
            : "relative z-30 w-full bg-[#0A0A0A]"
        }`}
      >
        <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-4 border-b border-white/10 px-6 py-4 md:px-10 md:py-5">
          {/* Left: Horizontal Transparent Nireon Group Lockup */}
          <Link
            to="/"
            aria-label="Nireon Group — Home"
            className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C92A46]"
          >
            <NireonLogo variant="dark" compact />
          </Link>

          {/* Center: Single-Line Primary Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center justify-center gap-4 xl:gap-6 lg:flex"
          >
            {centerLinks.map((item) => {
              const active = isActiveLink(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative py-1.5 text-[12px] font-medium tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C92A46] xl:text-[13px] ${
                    active ? "text-white" : "text-[#E2E2E2] hover:text-white"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#9E1B32]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: Crisp #9E1B32 Action CTA + Mobile Drawer Trigger */}
          <div className="flex shrink-0 items-center gap-3">
            <Link
              to="/submissions"
              className={`hidden h-10 items-center justify-center border px-4 text-[11px] font-semibold tracking-[0.16em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C92A46] sm:inline-flex ${
                isActiveLink("/submissions")
                  ? "border-[#B8203B] bg-[#B8203B] text-white"
                  : "border-[#9E1B32] bg-[#9E1B32] text-white hover:border-[#B8203B] hover:bg-[#B8203B]"
              }`}
            >
              SUBMIT A QUERY
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#9E1B32]/70 bg-transparent text-white transition-colors hover:border-[#B8203B] hover:bg-[#9E1B32] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C92A46] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Responsive Mobile Navigation Drawer */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-50 flex flex-col bg-[#0A0A0A] text-white"
        >
          <div className="flex items-center justify-between border-b border-[#9E1B32]/40 px-6 py-4 md:px-10">
            <Link
              to="/"
              onClick={() => setDrawerOpen(false)}
              aria-label="Nireon Group — Home"
            >
              <NireonLogo variant="dark" compact />
            </Link>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center border border-[#9E1B32]/65 text-white transition-colors hover:border-[#B8203B] hover:bg-[#9E1B32]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav
            aria-label="Mobile navigation"
            className="flex flex-1 flex-col justify-center gap-2 overflow-y-auto px-8 py-8"
          >
            {NAV_LINKS.map((item) => {
              const active = isActiveLink(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setDrawerOpen(false)}
                  className={`border-b border-white/10 py-3 font-serif text-2xl transition-colors sm:text-3xl ${
                    active ? "text-[#C92A46]" : "text-white hover:text-[#C92A46]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="pt-6">
              <Link
                to="/submissions"
                onClick={() => setDrawerOpen(false)}
                className="inline-flex h-11 items-center justify-center border border-[#9E1B32] bg-[#9E1B32] px-6 text-xs font-semibold tracking-[0.16em] text-white uppercase transition-colors hover:border-[#B8203B] hover:bg-[#B8203B]"
              >
                SUBMIT A QUERY
              </Link>
            </div>
          </nav>

          <div className="border-t border-[#9E1B32]/30 px-8 py-6 text-xs tracking-wide text-[#E2E2E2]">
            <a
              href={`mailto:${AGENCY_INFO.emails.general}`}
              className="block font-medium text-[#C92A46] hover:text-white hover:underline"
            >
              {AGENCY_INFO.emails.general}
            </a>
            <p className="mt-1 text-white/70">{AGENCY_INFO.address}</p>
          </div>
        </div>
      )}
    </>
  );
}
