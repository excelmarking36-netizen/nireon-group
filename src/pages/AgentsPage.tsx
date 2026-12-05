import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { AGENTS } from "@/src/data/agents";
import { PageShell } from "@/src/components/PageShell";
import { MediaImage } from "@/src/components/MediaImage";

export function AgentsPage() {
  const featuredAgents = AGENTS.filter((agent) => !agent.hidePhoto);
  const directoryAgents = AGENTS.filter((agent) => agent.hidePhoto).sort((a, b) =>
    a.name.localeCompare(b.name)
  );

  return (
    <PageShell
      kicker="Representation"
      title="Our Team"
      subtitle="Nireon Group brings together film and television agents, international rights specialists, and client advisors dedicated to long-term stewardship of our authors' work."
    >
      {/* Flat Roster: 3-Column Split-Card Layout for the 11 Photo-Featured Agents */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {featuredAgents.map((agent, idx) => (
          <Link
            key={agent.slug}
            to={`/agents/${agent.slug}`}
            className="group flex items-stretch gap-5 border border-[#0A0A0A]/12 border-l-2 border-l-[#9E1B32] bg-white p-4 transition-colors duration-200 hover:border-[#9E1B32] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E1B32]"
          >
            <div className="w-28 shrink-0 overflow-hidden bg-[#141414] aspect-[3/4]">
              <MediaImage
                src={agent.portrait}
                alt={agent.name}
                loading={idx < 6 ? "eager" : "lazy"}
                fallbackTitle={agent.name}
                className="h-full w-full object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-105"
              />
            </div>

            <div className="flex min-w-0 flex-1 flex-col justify-between py-1">
              <div>
                <h2 className="font-serif text-xl leading-snug text-[#0A0A0A] transition-colors group-hover:text-[#9E1B32]">
                  {agent.name}
                </h2>
                <p className="mt-2 text-xs font-medium leading-relaxed tracking-wider text-[#525252] uppercase">
                  {agent.role}
                </p>
              </div>

              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#9E1B32] uppercase transition-colors group-hover:text-[#B8203B]">
                <span>Profile</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* Compact, High-Density 2-Column Executive Roster Table/List */}
      {directoryAgents.length > 0 && (
        <div className="mt-16 border-t border-[#9E1B32]/50 pt-10">
          <div className="grid border-y border-[#0A0A0A]/12 bg-white md:grid-cols-2">
            {directoryAgents.map((agent, idx) => (
              <Link
                key={agent.slug}
                to={`/agents/${agent.slug}`}
                className={`group flex items-center justify-between gap-4 border-b border-[#0A0A0A]/10 px-6 py-4 transition-colors hover:bg-[#F8F8F8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E1B32] ${
                  idx % 2 === 0 ? "md:border-r md:border-r-[#0A0A0A]/10" : ""
                }`}
              >
                <div className="min-w-0">
                  <h2 className="font-serif text-lg leading-snug text-[#0A0A0A] transition-colors group-hover:text-[#9E1B32]">
                    {agent.name}
                  </h2>
                  <p className="mt-0.5 text-xs text-[#525252]">{agent.role}</p>
                </div>

                <span className="inline-flex shrink-0 items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#9E1B32] uppercase transition-colors group-hover:text-[#B8203B]">
                  <span>Profile</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </PageShell>
  );
}
