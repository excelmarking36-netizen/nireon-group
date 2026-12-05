import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Search, X } from "lucide-react";
import { AUTHORS } from "@/src/data/authors";
import { PageShell } from "@/src/components/PageShell";
import { MediaImage } from "@/src/components/MediaImage";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export function AuthorsPage() {
  const [query, setQuery] = useState("");
  const [selectedLetter, setSelectedLetter] = useState<string>("ALL");

  const filteredAuthors = useMemo(() => {
    const q = query.trim().toLowerCase();
    return AUTHORS.filter((author) => {
      const matchesLetter =
        selectedLetter === "ALL" ||
        author.name.trim().toUpperCase().startsWith(selectedLetter);
      const matchesQuery =
        !q ||
        author.name.toLowerCase().includes(q) ||
        author.biography.some((p) => p.toLowerCase().includes(q));
      return matchesLetter && matchesQuery;
    });
  }, [query, selectedLetter]);

  return (
    <PageShell
      kicker="Roster"
      title="Authors"
      subtitle="Nireon Group champions novelists, historians, journalists, and thought leaders—guiding original works into feature films, television series, and international editions across more than fifty languages."
    >
      {/* Sticky A–Z Jump Index & Search Bar */}
      <div className="sticky top-0 z-20 -mx-6 mb-10 border-b border-[#0A0A0A]/12 bg-[#F8F8F8]/95 px-6 py-5 backdrop-blur-sm md:-mx-10 md:px-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full max-w-md">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#525252]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search authors by name or subject..."
              aria-label="Search authors"
              className="h-11 w-full border border-[#0A0A0A]/20 bg-white pr-10 pl-10 text-sm text-[#0A0A0A] placeholder:text-[#6B6B6B] focus:border-[#9E1B32] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-3 -translate-y-1/2 text-[#525252] hover:text-[#9E1B32]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {(query || selectedLetter !== "ALL") && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedLetter("ALL");
              }}
              className="self-start text-xs font-semibold tracking-[0.16em] text-[#9E1B32] uppercase hover:text-[#B8203B] lg:self-auto"
            >
              Reset Filters
            </button>
          )}
        </div>

        <div
          role="group"
          aria-label="Filter authors by first letter"
          className="mt-4 flex flex-wrap gap-1.5"
        >
          <button
            type="button"
            onClick={() => setSelectedLetter("ALL")}
            className={`h-8 px-3 text-xs font-medium tracking-wider uppercase transition-colors ${
              selectedLetter === "ALL"
                ? "bg-[#9E1B32] text-white"
                : "border border-[#0A0A0A]/15 bg-white text-[#333333] hover:border-[#9E1B32] hover:text-[#9E1B32]"
            }`}
          >
            All
          </button>
          {ALPHABET.map((letter) => (
            <button
              key={letter}
              type="button"
              onClick={() => setSelectedLetter(letter)}
              className={`h-8 w-8 text-xs font-medium transition-colors ${
                selectedLetter === letter
                  ? "bg-[#9E1B32] text-white"
                  : "border border-[#0A0A0A]/15 bg-white text-[#333333] hover:border-[#9E1B32] hover:text-[#9E1B32]"
              }`}
            >
              {letter}
            </button>
          ))}
        </div>
      </div>

      {/* 3-Column Horizontal-Card Author Directory */}
      {filteredAuthors.length === 0 ? (
        <div className="border border-[#0A0A0A]/10 bg-white px-6 py-14 text-center">
          <p className="font-serif text-xl text-[#0A0A0A]">
            No matching authors found
          </p>
          <p className="mt-2 text-sm text-[#525252]">
            Try clearing your filter or searching with another name or keyword.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredAuthors.map((author, idx) => (
            <Link
              key={author.slug}
              to={`/authors/${author.slug}`}
              className="group flex items-stretch gap-4 border border-[#0A0A0A]/12 bg-white p-3.5 transition-colors duration-200 hover:border-[#9E1B32] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E1B32]"
            >
              <div className="h-28 w-22 shrink-0 overflow-hidden border border-[#0A0A0A]/10 bg-[#141414]">
                <MediaImage
                  src={author.portrait}
                  alt={author.name}
                  loading={idx < 12 ? "eager" : "lazy"}
                  fallbackTitle={author.name}
                  className="h-full w-full object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-105"
                />
              </div>

              <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
                <div>
                  <h2 className="font-serif text-lg leading-snug text-[#0A0A0A] transition-colors group-hover:text-[#9E1B32]">
                    {author.name}
                  </h2>
                  <p className="mt-1 text-[11px] font-medium tracking-[0.14em] text-[#525252] uppercase">
                    Represented Client
                  </p>
                </div>

                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#9E1B32] uppercase transition-colors group-hover:text-[#B8203B]">
                  <span>View Bio</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </PageShell>
  );
}
