import { AGENCY_INFO } from "@/src/data/agency";
import { PageShell } from "@/src/components/PageShell";

export function PrivacyPolicyPage() {
  return (
    <PageShell
      kicker="Legal"
      title="Privacy Policy"
      subtitle={`Effective Date: January 1, 2026 · ${AGENCY_INFO.name} (${AGENCY_INFO.domain})`}
    >
      <div className="max-w-3xl space-y-8 text-sm leading-relaxed text-[#333333] md:text-base">
        <section className="space-y-3 border-b border-[#0A0A0A]/10 pb-8">
          <h2 className="font-serif text-2xl text-[#0A0A0A]">
            1. Information We Collect
          </h2>
          <p>
            Nireon Group collects only the contact details and manuscript or rights
            materials you voluntarily provide when emailing{" "}
            <a
              href={`mailto:${AGENCY_INFO.emails.general}`}
              className="text-[#9E1B32] underline underline-offset-4 hover:text-[#B8203B]"
            >
              {AGENCY_INFO.emails.general}
            </a>
            ,{" "}
            <a
              href={`mailto:${AGENCY_INFO.emails.rights}`}
              className="text-[#9E1B32] underline underline-offset-4 hover:text-[#B8203B]"
            >
              {AGENCY_INFO.emails.rights}
            </a>
            , or{" "}
            <a
              href={`mailto:${AGENCY_INFO.emails.queries}`}
              className="text-[#9E1B32] underline underline-offset-4 hover:text-[#B8203B]"
            >
              {AGENCY_INFO.emails.queries}
            </a>
            , or when preparing an inquiry on {AGENCY_INFO.domain}.
          </p>
        </section>

        <section className="space-y-3 border-b border-[#0A0A0A]/10 pb-8">
          <h2 className="font-serif text-2xl text-[#0A0A0A]">
            2. How We Use Information
          </h2>
          <p>
            Submitted information is used solely to evaluate literary submissions,
            coordinate film, television, and international translation rights
            inquiries, and correspond with prospective clients, studios, and
            publishing partners. Nireon Group does not sell, rent, or broker personal
            data to third parties.
          </p>
        </section>

        <section className="space-y-3 border-b border-[#0A0A0A]/10 pb-8">
          <h2 className="font-serif text-2xl text-[#0A0A0A]">
            3. Confidentiality &amp; Submissions
          </h2>
          <p>
            Editorial query materials sent to our designated email desks are reviewed
            internally by Nireon Group agents and staff. Unsolicited attachments are not
            opened unless expressly invited for graphic novel pitch packages.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-2xl text-[#0A0A0A]">4. Contact</h2>
          <p>
            Questions regarding this Privacy Policy or requests to update or remove
            correspondence records may be directed to{" "}
            <a
              href={`mailto:${AGENCY_INFO.emails.general}`}
              className="text-[#9E1B32] underline underline-offset-4 hover:text-[#B8203B]"
            >
              {AGENCY_INFO.emails.general}
            </a>{" "}
            or mailed to {AGENCY_INFO.name}, {AGENCY_INFO.address}.
          </p>
        </section>
      </div>
    </PageShell>
  );
}

export function TermsAndConditionsPage() {
  return (
    <PageShell
      kicker="Legal"
      title="Terms and Conditions"
      subtitle={`Effective Date: January 1, 2026 · ${AGENCY_INFO.name} (${AGENCY_INFO.domain})`}
    >
      <div className="max-w-3xl space-y-8 text-sm leading-relaxed text-[#333333] md:text-base">
        <section className="space-y-3 border-b border-[#0A0A0A]/10 pb-8">
          <h2 className="font-serif text-2xl text-[#0A0A0A]">
            1. Use of This Website
          </h2>
          <p>
            This website is operated by {AGENCY_INFO.name} ({AGENCY_INFO.domain}) as an
            informational directory of represented authors, literary titles, film and
            television projects, and submission procedures. By accessing this site, you
            agree to use its materials lawfully and solely for legitimate editorial,
            publishing, or rights-licensing reference.
          </p>
        </section>

        <section className="space-y-3 border-b border-[#0A0A0A]/10 pb-8">
          <h2 className="font-serif text-2xl text-[#0A0A0A]">
            2. Intellectual Property &amp; No Agency Relationship
          </h2>
          <p>
            All Nireon Group trademarks, Page-to-Screen emblems, editorial
            commentary, and catalog compilations remain the property of Nireon Group or
            its respective authors and rightsholders. Transmitting a query or
            contacting an agent through this website does not create an agency,
            fiduciary, or representation agreement unless confirmed in a signed
            written contract.
          </p>
        </section>

        <section className="space-y-3 border-b border-[#0A0A0A]/10 pb-8">
          <h2 className="font-serif text-2xl text-[#0A0A0A]">
            3. Official Communications &amp; Fraud Notice
          </h2>
          <p>
            Official communications from Nireon Group originate exclusively from{" "}
            <span className="font-semibold text-[#0A0A0A]">@nireongroup.com</span>{" "}
            email addresses. Nireon Group agents never solicit reading fees, wire
            transfers, or upfront payments from authors via free webmail accounts.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-2xl text-[#0A0A0A]">
            4. Governing Law &amp; Contact
          </h2>
          <p>
            These terms are governed by the laws of the State of Delaware, United
            States. Direct any legal correspondence to {AGENCY_INFO.name},{" "}
            {AGENCY_INFO.address}, or{" "}
            <a
              href={`mailto:${AGENCY_INFO.emails.general}`}
              className="text-[#9E1B32] underline underline-offset-4 hover:text-[#B8203B]"
            >
              {AGENCY_INFO.emails.general}
            </a>
            .
          </p>
        </section>
      </div>
    </PageShell>
  );
}
