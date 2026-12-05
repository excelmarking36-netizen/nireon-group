import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink, Play, X } from "lucide-react";
import { FILM_PROJECTS, type FilmProject } from "@/src/data/films";
import { PageShell } from "@/src/components/PageShell";
import { MediaImage } from "@/src/components/MediaImage";

const ADAPTATION_NOTES = [
  "Structured with tailored option architecture to preserve the underlying manuscript's tonal discipline from pitch through theatrical or episodic release.",
  "Coordinated alongside studio development executives, showrunners, and producing partners to translate rich literary character arcs for global audiences.",
  "Positioned within Nireon Group's dramatic rights portfolio to align screen momentum with international publishing and catalog visibility.",
  "Managed from initial rights clearance and script attachment through final production coordination, safeguarding author creative equity.",
];

export function FilmTvPage() {
  const [activeFilm, setActiveFilm] = useState<FilmProject | null>(null);

  useEffect(() => {
    if (!activeFilm) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveFilm(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeFilm]);

  return (
    <PageShell
      kicker="Screen Adaptations"
      title="Television & Film"
      subtitle="From initial option architecture to creative alignment with showrunners, studios, and global streaming platforms."
    >
      {/* Editorial Packaging & Adaptation Overview */}
      <section className="grid gap-10 border-b border-[#0A0A0A]/12 pb-14 lg:grid-cols-[0.4fr_0.6fr] lg:gap-16">
        <div>
          <p className="editorial-kicker">Dramatic Representation</p>
          <h2 className="mt-4 font-serif text-2xl leading-snug text-[#0A0A0A] md:text-3xl">
            Packaging Distinguished Pages for Global Screens
          </h2>
          <span aria-hidden="true" className="mt-5 block h-[2px] w-14 bg-[#9E1B32]" />
          <Link
            to="/contact"
            className="mt-6 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#9E1B32] uppercase transition-colors hover:text-[#B8203B]"
          >
            <span>Inquire About Screen Rights</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="space-y-5 text-base leading-8 text-[#333333] md:text-[17px]">
          <p>
            Nireon Group structures option, purchase, and co-production agreements that
            pair literary properties with major studio divisions, streaming networks,
            and independent production banners. Every mandate is shaped around the
            specific tone, scale, and narrative ambition of the underlying work.
          </p>
          <p>
            Rather than treating an option as a handoff, our dramatic rights team works
            alongside authors, literary estates, and publishing partners from initial
            packaging and showrunner alignment through principal photography and global
            release coordination—protecting the integrity of the voice on screen while
            amplifying print and international readership.
          </p>
        </div>
      </section>

      {/* Alternating Left-Video / Right-Details & Right-Video / Left-Details Showcase Rows */}
      <section aria-label="Film and television adaptations" className="mt-14 space-y-12 md:space-y-16">
        {FILM_PROJECTS.map((project, idx) => {
          const isReversed = idx % 2 === 1;
          const indexLabel = String(idx + 1).padStart(2, "0");
          const editorialNote = ADAPTATION_NOTES[idx % ADAPTATION_NOTES.length];

          return (
            <article
              key={project.title}
              className="grid gap-8 border-b border-[#0A0A0A]/12 pb-12 md:grid-cols-2 md:items-center md:gap-12"
            >
              {/* Video / Poster Viewport */}
              <div className={isReversed ? "md:order-2" : "md:order-1"}>
                <button
                  type="button"
                  onClick={() => setActiveFilm(project)}
                  aria-label={`Play ${project.title} trailer`}
                  className="group relative block aspect-[16/10] w-full overflow-hidden border border-[#0A0A0A]/15 bg-[#0A0A0A] text-left transition-colors duration-200 hover:border-[#9E1B32] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E1B32]"
                >
                  {/* Ambient darkened backdrop so 2:3 portrait posters render without cropping */}
                  <img
                    src={project.poster}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 h-full w-full scale-110 object-cover opacity-25 blur-md"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-[#0A0A0A]/45 to-[#0A0A0A]/65"
                  />

                  <div className="relative z-10 flex h-full w-full items-center justify-center p-5">
                    <div className="h-full aspect-[2/3] overflow-hidden border border-white/20 bg-[#141414] shadow-2xl transition-transform duration-500 motion-safe:group-hover:scale-[1.03]">
                      <MediaImage
                        src={project.poster}
                        alt={`${project.title} poster`}
                        loading={idx < 4 ? "eager" : "lazy"}
                        fallbackTitle={project.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>

                  <span className="absolute inset-0 z-20 flex items-center justify-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#9E1B32] bg-[#0A0A0A]/85 text-white transition-transform duration-200 group-hover:scale-110 group-hover:border-[#B8203B] group-hover:bg-[#9E1B32]">
                      <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                    </span>
                  </span>
                </button>
              </div>

              {/* Project Details Column */}
              <div className={isReversed ? "md:order-1" : "md:order-2"}>
                <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.18em] text-[#9E1B32] uppercase">
                  <span className="tabular-nums">{indexLabel}</span>
                  <span aria-hidden="true" className="h-[1px] w-6 bg-[#9E1B32]" />
                  <span>Screen Adaptation</span>
                </div>

                <h3 className="mt-4 font-serif text-2xl leading-snug text-[#0A0A0A] md:text-4xl">
                  {project.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-[#333333] md:text-base">
                  {editorialNote}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={() => setActiveFilm(project)}
                    className="inline-flex h-11 items-center gap-2.5 border border-[#9E1B32] bg-[#9E1B32] px-6 text-xs font-semibold tracking-[0.16em] text-white uppercase whitespace-nowrap transition-colors hover:border-[#B8203B] hover:bg-[#B8203B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E1B32]"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    <span>Watch Trailer</span>
                  </button>

                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] text-[#0A0A0A] uppercase transition-colors hover:text-[#9E1B32]"
                  >
                    <span>Rights Inquiry</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#9E1B32]" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* Trailer Playback Modal */}
      {activeFilm && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeFilm.title} trailer`}
          onClick={() => setActiveFilm(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/88 p-4 md:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl border border-[#9E1B32]/50 bg-[#0A0A0A] p-4 text-white md:p-6"
          >
            <div className="mb-4 flex items-center justify-between gap-4 border-b border-white/10 pb-3">
              <h3 className="font-serif text-xl text-white md:text-2xl">
                {activeFilm.title}
              </h3>
              <button
                type="button"
                onClick={() => setActiveFilm(null)}
                aria-label="Close trailer"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#9E1B32]/65 text-white transition-colors hover:border-[#B8203B] hover:bg-[#9E1B32]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="aspect-video w-full bg-black">
              <iframe
                key={activeFilm.videoId}
                src={`https://www.youtube.com/embed/${activeFilm.videoId}?autoplay=1&playsinline=1&rel=0&controls=1`}
                title={`${activeFilm.title} official trailer`}
                className="h-full w-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>

            <div className="mt-4 flex items-center justify-between gap-4">
              <p className="text-xs text-[#E2E2E2]">
                Adapted property showcase · Poster fallback available offline
              </p>
              <a
                href={`https://www.youtube.com/watch?v=${activeFilm.videoId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#C92A46] uppercase hover:text-white hover:underline"
              >
                <span>Watch on YouTube</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </PageShell>
  );
}
