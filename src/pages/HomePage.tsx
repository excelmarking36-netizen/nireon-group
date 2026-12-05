import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { BOOKS } from "@/src/data/books";
import { AUTHORS } from "@/src/data/authors";
import {
  AUTHOR_TESTIMONIALS,
  HERO_POSTER_URL,
  HERO_REEL_URL,
  HERO_SLIDES,
} from "@/src/data/agency";
import { SiteHeader } from "@/src/components/SiteHeader";
import { SiteFooter } from "@/src/components/SiteFooter";
import { MediaImage } from "@/src/components/MediaImage";

const HERO_PILLARS = [
  {
    title: "Film & Television",
    detail: "Studio, Streaming & Packaging",
  },
  {
    title: "Dramatic & Stage",
    detail: "Option Architecture & Producing",
  },
  {
    title: "50+ Global Languages",
    detail: "Worldwide Translation Licensing",
  },
];

export function HomePage() {
  const [reelFailed, setReelFailed] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );
  const reelRef = useRef<HTMLVideoElement | null>(null);
  const fallbackRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const spotlightBooks = BOOKS.slice(0, 2);
  const galleryBooks = BOOKS.slice(2);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || reelFailed) return;
    const vid = reelRef.current;
    if (!vid) return;
    vid.muted = true;
    const p = vid.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => void 0);
    }
  }, [prefersReducedMotion, reelFailed]);

  useEffect(() => {
    if (prefersReducedMotion || !reelFailed) return;
    const interval = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);
    return () => window.clearInterval(interval);
  }, [prefersReducedMotion, reelFailed]);

  useEffect(() => {
    if (prefersReducedMotion || !reelFailed) return;
    fallbackRefs.current.forEach((vid, idx) => {
      if (!vid) return;
      if (idx === slideIndex) {
        vid.muted = true;
        vid.currentTime = 0;
        const p = vid.play();
        if (p && typeof p.catch === "function") {
          p.catch(() => void 0);
        }
      } else {
        vid.pause();
      }
    });
  }, [slideIndex, prefersReducedMotion, reelFailed]);

  return (
    <div className="min-h-screen bg-[#F8F8F8] text-[#0A0A0A]">
      {/* Centered Architectural Hero with Seamless 4-Scene Film Production Reel */}
      <section
        aria-label="Nireon Group showcase"
        className="relative overflow-hidden border-b border-[#9E1B32] bg-[#0A0A0A] text-white"
      >
        {/* Static poster fallback layer (and sole background under prefers-reduced-motion) */}
        <img
          src={HERO_POSTER_URL}
          alt=""
          aria-hidden="true"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Primary seamless 4-scene film production background video from orrivane-group.ai.studio */}
        {!prefersReducedMotion && !reelFailed && (
          <video
            ref={reelRef}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster={HERO_POSTER_URL}
            onError={() => setReelFailed(true)}
            aria-label="Seamless 4-scene film production background sequence"
            className="absolute inset-0 h-full w-full object-cover object-center"
          >
            <source src={HERO_REEL_URL} type="video/mp4" />
          </video>
        )}

        {/* Fallback multi-clip sequence if primary reel is unavailable */}
        {!prefersReducedMotion &&
          reelFailed &&
          HERO_SLIDES.map((slide, idx) => (
            <video
              key={slide.id}
              ref={(el) => {
                fallbackRefs.current[idx] = el;
              }}
              autoPlay={idx === 0}
              muted
              loop
              playsInline
              preload={idx === 0 ? "auto" : "metadata"}
              poster={slide.poster}
              aria-label={slide.label}
              aria-hidden={idx !== slideIndex}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
                idx === slideIndex ? "opacity-100" : "opacity-0"
              }`}
            >
              <source src={slide.src} type="video/mp4" />
            </video>
          ))}

        {/* Dark #0A0A0A / #9E1B32-tinted contrast overlay ensuring >= 4.5:1 legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              "radial-gradient(ellipse 70% 65% at 50% 35%, rgba(158, 27, 50, 0.22), transparent 72%), linear-gradient(to bottom, rgba(10, 10, 10, 0.78) 0%, rgba(10, 10, 10, 0.72) 45%, rgba(10, 10, 10, 0.92) 100%)",
          }}
        />

        <SiteHeader variant="overlay" />

        <div className="relative z-10 mx-auto flex max-w-[1380px] flex-col items-center px-6 py-16 text-center md:px-10 md:py-24">
          <p className="inline-flex items-center justify-center gap-3 text-xs font-semibold tracking-[0.2em] text-[#C92A46] uppercase">
            <span aria-hidden="true" className="inline-block h-[1px] w-7 bg-[#9E1B32]" />
            <span>Film, Television &amp; Literary Rights</span>
            <span aria-hidden="true" className="inline-block h-[1px] w-7 bg-[#9E1B32]" />
          </p>

          <h1 className="mt-6 max-w-full font-sans text-[clamp(1.25rem,4.4vw,3.65rem)] font-bold leading-[1.12] tracking-tight text-white">
            <span className="block whitespace-nowrap">
              Great Books Belong on Screen.
            </span>
            <span className="mt-2 block whitespace-nowrap font-semibold italic text-[#E2E2E2]">
              We Bridge the Divide.
            </span>
          </h1>

          <span
            aria-hidden="true"
            className="mt-7 block h-[2px] w-16 bg-[#9E1B32]"
          />

          <p className="mt-7 max-w-2xl text-sm leading-relaxed text-[#E2E2E2] md:text-base md:leading-7">
            Nireon Group partners with accomplished authors, estates, and publishers
            to place distinctive literary works with leading film studios,
            television networks, and international publishing houses.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-5 sm:gap-7">
            <Link
              to="/film-and-tv"
              className="inline-flex h-12 items-center justify-center gap-2.5 border border-[#9E1B32] bg-[#9E1B32] px-7 text-xs font-semibold tracking-[0.18em] text-white uppercase whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#B8203B] hover:bg-[#B8203B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C92A46]"
            >
              <span>EXPLORE FILM &amp; TV</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              to="/contact"
              className="inline-flex h-12 items-center border border-white/30 bg-[#0A0A0A]/45 px-6 text-xs font-semibold tracking-[0.18em] text-white uppercase whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#9E1B32] hover:bg-[#141414] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C92A46]"
            >
              DISCUSS A PROPERTY
            </Link>
          </div>

          {/* Centered Representation Pillars Strip */}
          <div className="mt-14 w-full max-w-4xl border-t border-white/20 pt-8">
            <div className="grid gap-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-[#9E1B32]/75">
              {HERO_PILLARS.map((pillar) => (
                <div key={pillar.title} className="sm:px-6">
                  <p className="font-serif text-base text-white md:text-lg">
                    {pillar.title}
                  </p>
                  <p className="mt-1 text-xs tracking-wide text-[#E2E2E2]/85">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Bento & Staggered Book Showcase */}
      <main className="mx-auto max-w-[1380px] px-6 pt-16 md:px-10 md:pt-24">
        <section aria-labelledby="catalog-showcase-heading">
          <div className="mb-10 flex flex-col gap-3 border-b border-[#0A0A0A]/12 pb-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="editorial-kicker">Represented Properties</p>
              <h2
                id="catalog-showcase-heading"
                className="mt-3 font-sans text-2xl font-semibold tracking-tight text-[#0A0A0A] md:text-4xl"
              >
                Selected Titles for Screen &amp; Global Rights
              </h2>
            </div>
            <Link
              to="/authors"
              className="text-xs font-semibold tracking-[0.16em] text-[#9E1B32] uppercase whitespace-nowrap shrink-0 transition-colors hover:text-[#B8203B]"
            >
              Browse Author Roster →
            </Link>
          </div>

          {/* 2 Large Spotlight Property Cards Side-by-Side */}
          <div className="grid gap-6 lg:grid-cols-2">
            {spotlightBooks.map((book) => (
              <Link
                key={book.slug}
                to={`/books/${book.slug}`}
                className="group grid grid-cols-[120px_1fr] gap-5 border border-[#0A0A0A]/12 bg-white p-5 transition-colors duration-200 hover:border-[#9E1B32] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E1B32] sm:grid-cols-[168px_1fr] sm:gap-7 sm:p-6"
              >
                <div className="aspect-[2/3] overflow-hidden border border-[#0A0A0A]/12 bg-[#141414]">
                  <MediaImage
                    src={book.cover}
                    alt={`${book.title} by ${book.author}`}
                    loading="eager"
                    fallbackTitle={book.title}
                    className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex min-w-0 flex-col justify-between py-1">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-[#9E1B32] uppercase">
                      {book.category} · Screen &amp; Translation Rights
                    </p>
                    <h3 className="mt-3 font-serif text-xl leading-snug text-[#0A0A0A] transition-colors group-hover:text-[#9E1B32] sm:text-2xl">
                      {book.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#525252]">by {book.author}</p>
                  </div>

                  <div className="mt-6 flex items-center gap-2 border-t border-[#0A0A0A]/10 pt-4 text-xs font-semibold tracking-[0.16em] text-[#0A0A0A] uppercase transition-colors group-hover:text-[#9E1B32]">
                    <span>View Property</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 text-[#9E1B32] transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* 4-Column Staggered Gallery for Remaining Catalog */}
          <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-9 md:grid-cols-4 md:gap-x-7 md:gap-y-10">
            {galleryBooks.map((book, idx) => {
              const isStaggeredColumn = idx % 4 === 1 || idx % 4 === 3;
              return (
                <motion.div
                  key={book.slug}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.4,
                    delay: Math.min((idx % 4) * 0.05, 0.2),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={isStaggeredColumn ? "md:mt-8" : ""}
                >
                  <Link
                    to={`/books/${book.slug}`}
                    className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E1B32]"
                  >
                    <div className="aspect-[2/3] overflow-hidden border border-[#0A0A0A]/12 bg-[#141414] transition-colors duration-200 group-hover:border-[#9E1B32]">
                      <MediaImage
                        src={book.cover}
                        alt={`${book.title} by ${book.author}`}
                        loading={idx < 8 ? "eager" : "lazy"}
                        fallbackTitle={book.title}
                        className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
                      />
                    </div>
                    <h3 className="mt-3 line-clamp-2 font-serif text-base leading-snug text-[#0A0A0A] transition-colors group-hover:text-[#9E1B32]">
                      {book.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#525252]">{book.author}</p>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Two-Column Asymmetric Author Testimonials Section */}
        <section
          aria-labelledby="author-testimonials-heading"
          className="mt-24 border-t border-[#0A0A0A]/12 pt-16"
        >
          <div className="grid gap-12 lg:grid-cols-[0.35fr_0.65fr] lg:gap-16">
            {/* Sticky Left Column (35%) */}
            <div className="lg:sticky lg:top-10 lg:self-start">
              <p className="editorial-kicker">Author Perspectives</p>
              <h2
                id="author-testimonials-heading"
                className="mt-4 font-sans text-3xl font-semibold leading-snug tracking-tight text-[#0A0A0A] md:text-4xl"
              >
                Trusted by Writers Whose Stories Travel Far Beyond the First Edition
              </h2>
              <span
                aria-hidden="true"
                className="mt-6 block h-[2px] w-14 bg-[#9E1B32]"
              />
              <p className="mt-5 text-sm leading-relaxed text-[#525252]">
                Author-first representation begins with protecting narrative voice across
                every option contract, writer attachment, and international co-edition.
              </p>
            </div>

            {/* Right Column (65%): 5 Horizontal Editorial Quote Rows */}
            <div className="divide-y divide-[#0A0A0A]/12 border-y border-[#0A0A0A]/12 bg-white">
              {AUTHOR_TESTIMONIALS.map((item, index) => {
                const authorRecord = AUTHORS.find((a) => a.slug === item.authorSlug);
                return (
                  <motion.article
                    key={item.authorSlug}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="grid gap-5 p-6 transition-colors duration-200 hover:bg-[#F8F8F8]/70 sm:grid-cols-[96px_1fr] sm:gap-7 sm:p-8"
                  >
                    <div className="h-24 w-24 shrink-0 overflow-hidden border border-[#9E1B32]/40 bg-[#141414]">
                      <MediaImage
                        src={authorRecord?.portrait}
                        alt={item.authorName}
                        fallbackTitle={item.authorName}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>

                    <div className="min-w-0">
                      <blockquote className="font-sans text-base font-normal leading-relaxed text-[#0A0A0A] md:text-lg">
                        “{item.quote}”
                      </blockquote>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#0A0A0A]/8 pt-4">
                        <div>
                          <h3 className="text-sm font-semibold text-[#0A0A0A]">
                            {item.authorName}
                          </h3>
                          <p className="text-xs italic text-[#9E1B32]">
                            {item.featuredTitle}
                          </p>
                        </div>

                        <Link
                          to={`/authors/${item.authorSlug}`}
                          className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#0A0A0A] uppercase whitespace-nowrap transition-colors hover:text-[#9E1B32] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E1B32]"
                        >
                          <span>Read Author Bio</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 text-[#9E1B32]"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
