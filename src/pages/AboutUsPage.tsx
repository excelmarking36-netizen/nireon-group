import { PageShell } from "@/src/components/PageShell";

const AGENCY_PILLARS = [
  {
    number: "01",
    title: "Perspective",
    text: "We look past the initial publication cycle to chart durable, multi-format careers. By evaluating how a manuscript resonates across cinema, episodic television, and foreign markets, we position each work for lasting cultural relevance.",
  },
  {
    number: "02",
    title: "Stewardship",
    text: "Every author's catalog carries distinct creative ambitions and intellectual property value. We structure bespoke representation around long-term audience loyalty rather than chasing fleeting industry trends.",
  },
  {
    number: "03",
    title: "Candor",
    text: "Enduring representation is built on plain-spoken counsel. In complex negotiations among studios, publishers, and co-agents, we advocate transparently, clarify every contractual trade-off, and protect our clients' leverage.",
  },
  {
    number: "04",
    title: "Craft",
    text: "Modern authorship demands balance—protecting deep writing time while navigating media appearances, adaptations, and international launches. Our advisors bring backgrounds spanning dramatic rights, publishing law, and global licensing.",
  },
  {
    number: "05",
    title: "Reach",
    text: "Compelling stories belong on bookshelves and screens in every corner of the world. We champion distinctive voices and fresh perspectives that expand who gets to tell stories—and who sees themselves reflected in them.",
  },
];

export function AboutUsPage() {
  return (
    <PageShell
      kicker="The Agency"
      title="About Us"
      subtitle="Nireon Group is an independent film, television, and international dramatic rights agency built for authors whose stories demand a wider stage."
    >
      <section className="grid gap-8 border-b border-[#0A0A0A]/12 pb-16 lg:grid-cols-[0.4fr_0.6fr] lg:gap-16">
        <div>
          <p className="editorial-kicker">Editorial Mandate</p>
          <h2 className="mt-4 font-serif text-2xl leading-snug text-[#0A0A0A] md:text-3xl">
            From Quiet Manuscript Pages to Enduring Screen &amp; Global Presence
          </h2>
          <span aria-hidden="true" className="mt-5 block h-[2px] w-14 bg-[#9E1B32]" />
        </div>

        <div className="space-y-6 text-base leading-relaxed text-[#333333] md:text-lg md:leading-8">
          <p>
            <span className="font-semibold text-[#0A0A0A]">Nireon Group</span>{" "}
            represents accomplished authors, estates, and publishing partners across
            film, television, and international dramatic and translation rights. We
            identify original material with unmistakable screen vitality, align it
            with committed creative teams, and negotiate disciplined agreements.
          </p>
          <p>
            Operating independently across North America, Europe, and key global
            territories, we coordinate studio packaging, streaming partnerships, and
            foreign-language publishing so each property grows in unison.
          </p>
        </div>
      </section>

      {/* Alternating Two-Column Numbered Editorial Ledger (01–05) */}
      <section className="pt-14">
        <h2 className="editorial-kicker mb-6">Guiding Principles</h2>
        <div className="divide-y divide-[#0A0A0A]/12 border-t border-b border-[#0A0A0A]/12">
          {AGENCY_PILLARS.map((pillar, idx) => {
            const isFlipped = idx % 2 === 1;
            return (
              <article
                key={pillar.number}
                className="grid gap-6 py-10 md:grid-cols-2 md:items-center md:gap-16 md:py-12"
              >
                <div
                  className={`flex items-baseline gap-6 ${
                    isFlipped ? "md:order-2 md:justify-end" : "md:order-1"
                  }`}
                >
                  <span className="tabular-nums font-serif text-5xl leading-none text-[#9E1B32] md:text-6xl">
                    {pillar.number}
                  </span>
                  <h3 className="font-serif text-3xl tracking-wide text-[#0A0A0A] uppercase md:text-4xl">
                    {pillar.title}
                  </h3>
                </div>

                <p
                  className={`text-base leading-relaxed text-[#333333] md:text-[17px] md:leading-8 ${
                    isFlipped ? "md:order-1" : "md:order-2"
                  }`}
                >
                  {pillar.text}
                </p>
              </article>
            );
          })}
        </div>
      </section>
    </PageShell>
  );
}
