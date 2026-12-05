import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { INTERNATIONAL_TEAM } from "@/src/data/agents";
import { AGENCY_INFO } from "@/src/data/agency";
import { PageShell } from "@/src/components/PageShell";
import { MediaImage } from "@/src/components/MediaImage";

const GLOBAL_METRICS = [
  {
    value: "50+ Languages",
    label: "Negotiated every year across global territories",
  },
  {
    value: "100s Annual Deals",
    label: "Foreign licensing agreements concluded each year",
  },
  {
    value: "Global Markets",
    label: "Direct presence at Frankfurt, London & Bologna fairs",
  },
];

export function InternationalRightsPage() {
  const teamNamesSummary = INTERNATIONAL_TEAM.map((member, idx) =>
    `${idx === INTERNATIONAL_TEAM.length - 1 ? "and " : ""}${member.name} (${member.role})`
  ).join(", ");

  return (
    <PageShell
      kicker="Global Licensing"
      title="International Rights"
      subtitle="Expanding the geographic and linguistic footprint of our clients' stories through curated foreign-language and territorial partnerships."
    >
      <div className="grid gap-12 lg:grid-cols-[0.34fr_0.66fr] lg:items-start lg:gap-16">
        {/* Left-Sidebar Metrics Column */}
        <aside className="border border-[#0A0A0A]/12 border-t-2 border-t-[#9E1B32] bg-white p-7 lg:sticky lg:top-10">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-[#9E1B32] uppercase">
            Territorial Scale
          </p>

          <div className="mt-6 divide-y divide-[#0A0A0A]/10 border-t border-[#0A0A0A]/10">
            {GLOBAL_METRICS.map((metric) => (
              <div key={metric.value} className="py-5">
                <p className="tabular-nums font-serif text-2xl text-[#0A0A0A] md:text-[1.65rem]">
                  {metric.value}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#525252]">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 border-t border-[#9E1B32]/35 pt-6">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#9E1B32] uppercase">
              Direct Licensing Desk
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#525252]">
              For translation, co-edition, and regional territorial inquiries:
            </p>
            <a
              href={`mailto:${AGENCY_INFO.emails.rights}`}
              className="mt-3 inline-block break-all border-b border-[#9E1B32] pb-0.5 font-serif text-lg text-[#0A0A0A] transition-colors hover:text-[#9E1B32]"
            >
              {AGENCY_INFO.emails.rights}
            </a>
          </div>
        </aside>

        {/* Right Column: Editorial Breakdown + International Rights Team */}
        <div className="space-y-14">
          <section className="border-b border-[#0A0A0A]/12 pb-12">
            <h2 className="font-serif text-3xl leading-snug text-[#0A0A0A] md:text-4xl">
              Every Story. <span className="italic text-[#9E1B32]">Every Territory.</span>
            </h2>

            <div className="mt-6 space-y-5 text-base leading-relaxed text-[#333333] md:text-[17px] md:leading-8">
              <p>
                Nireon Group represents an extensive roster of internationally
                bestselling novelists and non-fiction voices. Our dedicated
                international rights desk includes {teamNamesSummary}.
              </p>
              <p>
                Each year, our specialists negotiate hundreds of translation and
                regional publishing agreements in more than fifty languages with houses
                outside the United States. That momentum grows out of decades of direct
                editor relationships, annual participation at Frankfurt, London, and
                Bologna, and focused visits to key foreign markets.
              </p>
              <p>
                By sequencing territorial submissions carefully—rather than flooding
                every market simultaneously—we build sustained international demand that
                reinforces both print sales and global screen interest.
              </p>
            </div>
          </section>

          <section>
            <h2 className="editorial-kicker mb-8">Our International Rights Team</h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {INTERNATIONAL_TEAM.map((member, idx) => (
                <Link
                  key={member.slug}
                  to={`/agents/${member.slug}`}
                  className="group flex items-stretch gap-4 border border-[#0A0A0A]/12 border-l-2 border-l-[#9E1B32] bg-white p-4 transition-colors duration-200 hover:border-[#9E1B32] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E1B32]"
                >
                  {!member.hidePhoto ? (
                    <div className="w-24 shrink-0 overflow-hidden bg-[#141414] aspect-[3/4]">
                      <MediaImage
                        src={member.portrait}
                        alt={`Portrait of ${member.name}`}
                        loading={idx === 0 ? "eager" : "lazy"}
                        fallbackTitle={member.name}
                        className="h-full w-full object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-105"
                      />
                    </div>
                  ) : (
                    <div className="flex w-20 shrink-0 items-center justify-center border border-[#0A0A0A]/10 bg-[#F8F8F8] font-serif text-xl text-[#9E1B32]">
                      {member.name
                        .split(" ")
                        .slice(0, 2)
                        .map((part) => part[0])
                        .join("")}
                    </div>
                  )}

                  <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
                    <div>
                      <h3 className="font-serif text-xl leading-snug text-[#0A0A0A] transition-colors group-hover:text-[#9E1B32]">
                        {member.name}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#525252]">
                        {member.role}
                      </p>
                    </div>

                    <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#9E1B32] uppercase transition-colors group-hover:text-[#B8203B]">
                      <span>Profile</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    </PageShell>
  );
}
