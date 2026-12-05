import { Link } from "react-router-dom";
import { AGENCY_INFO } from "@/src/data/agency";
import { NireonLogo } from "./NireonLogo";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-[#9E1B32] bg-[#0A0A0A] px-6 py-16 text-white md:px-10">
      <div className="mx-auto grid max-w-[1380px] gap-12 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.85fr_0.85fr_1.15fr] lg:gap-10">
        {/* Column 1: Brand & Mission */}
        <div>
          <Link
            to="/"
            aria-label="Nireon Group — Home"
            className="inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C92A46]"
          >
            <NireonLogo variant="dark" />
          </Link>
          <p className="mt-5 max-w-sm text-xs leading-relaxed text-[#E2E2E2]/80">
            Independent literary, film, television, and international translation
            rights representation—connecting distinguished stories with global studios,
            showrunners, and publishing houses.
          </p>
          <a
            href={`mailto:${AGENCY_INFO.emails.general}`}
            className="mt-5 inline-block border-b border-[#9E1B32] pb-0.5 text-sm font-medium text-white transition-colors hover:text-[#C92A46]"
          >
            {AGENCY_INFO.emails.general}
          </a>
        </div>

        {/* Column 2: Representation */}
        <div>
          <h2 className="text-[11px] font-semibold tracking-[0.2em] text-[#C92A46] uppercase">
            Representation
          </h2>
          <ul className="mt-5 space-y-2.5 text-sm text-[#E2E2E2]">
            <li>
              <Link to="/about-us" className="transition-colors hover:text-[#C92A46]">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/authors" className="transition-colors hover:text-[#C92A46]">
                Authors
              </Link>
            </li>
            <li>
              <Link to="/agents" className="transition-colors hover:text-[#C92A46]">
                Team
              </Link>
            </li>
            <li>
              <Link
                to="/international-rights"
                className="transition-colors hover:text-[#C92A46]"
              >
                International Rights
              </Link>
            </li>
            <li>
              <Link to="/film-and-tv" className="transition-colors hover:text-[#C92A46]">
                Television &amp; Film
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Company & Legal */}
        <div>
          <h2 className="text-[11px] font-semibold tracking-[0.2em] text-[#C92A46] uppercase">
            Company &amp; Legal
          </h2>
          <ul className="mt-5 space-y-2.5 text-sm text-[#E2E2E2]">
            <li>
              <Link to="/submissions" className="transition-colors hover:text-[#C92A46]">
                Submissions
              </Link>
            </li>
            <li>
              <Link to="/submissions" className="transition-colors hover:text-[#C92A46]">
                Submission Instructions
              </Link>
            </li>
            <li>
              <Link to="/contact" className="transition-colors hover:text-[#C92A46]">
                Contact
              </Link>
            </li>
            <li>
              <Link
                to="/privacy-policy"
                className="transition-colors hover:text-[#C92A46]"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                to="/terms-and-conditions"
                className="transition-colors hover:text-[#C92A46]"
              >
                Terms and Conditions
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Hockessin Office & Verification */}
        <div className="border-t border-white/10 pt-6 sm:border-t-0 sm:pt-0 lg:border-l lg:border-white/10 lg:pl-8">
          <h2 className="text-[11px] font-semibold tracking-[0.2em] text-[#C92A46] uppercase">
            Hockessin Office
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#E2E2E2]">
            {AGENCY_INFO.address}
          </p>
          <div className="mt-4 space-y-1.5 text-xs text-white/75">
            <p>
              Rights:{" "}
              <a
                href={`mailto:${AGENCY_INFO.emails.rights}`}
                className="text-[#E2E2E2] underline decoration-[#9E1B32] underline-offset-2 hover:text-[#C92A46]"
              >
                {AGENCY_INFO.emails.rights}
              </a>
            </p>
            <p>
              Queries:{" "}
              <a
                href={`mailto:${AGENCY_INFO.emails.queries}`}
                className="text-[#E2E2E2] underline decoration-[#9E1B32] underline-offset-2 hover:text-[#C92A46]"
              >
                {AGENCY_INFO.emails.queries}
              </a>
            </p>
          </div>
          <p className="mt-4 text-[11px] leading-relaxed text-white/60">
            Official correspondence originates exclusively from verified{" "}
            <span className="text-white/85">@nireongroup.com</span> addresses.
          </p>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-[1380px] flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
        <p>{AGENCY_INFO.copyright}</p>
        <div className="flex items-center gap-6">
          <Link to="/privacy-policy" className="transition-colors hover:text-[#C92A46]">
            Privacy Policy
          </Link>
          <Link
            to="/terms-and-conditions"
            className="transition-colors hover:text-[#C92A46]"
          >
            Terms and Conditions
          </Link>
        </div>
      </div>
    </footer>
  );
}
