import { useState, type FormEvent } from "react";
import { CheckCircle2, Mail, MapPin, ShieldAlert } from "lucide-react";
import { AGENCY_INFO } from "@/src/data/agency";
import { PageShell } from "@/src/components/PageShell";

const INQUIRY_CHANNELS = [
  {
    label: "General & Dramatic Rights",
    description:
      "For studio executives, producers, literary estates, and general agency correspondence, reach our central desk at",
    email: AGENCY_INFO.emails.general,
  },
  {
    label: "International & Translation Rights",
    description:
      "For foreign-language licensing, co-edition inquiries, and international publishing partnerships, contact",
    email: AGENCY_INFO.emails.rights,
  },
  {
    label: "Manuscript & Project Submissions",
    description:
      "For literary and dramatic query submissions formatted per our editorial guidelines, send materials to",
    email: AGENCY_INFO.emails.queries,
  },
];

export function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Film & Television Rights");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!name.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (message.trim().length < 15) {
      setError("Please include a brief overview of your inquiry.");
      return;
    }
    setSubmitted(true);
  };

  return (
    <PageShell
      kicker="Correspondence"
      title="Contact"
      subtitle="Whether you represent a production studio, an international publisher, or an original literary property, direct your note to the desk aligned with your inquiry."
    >
      {/* 65/35 Two-Column Split Layout */}
      <div className="grid gap-12 lg:grid-cols-[0.65fr_0.35fr] lg:items-start lg:gap-14">
        {/* Left (65%): Inquiry Channels & Interactive Correspondence Form */}
        <div className="space-y-10">
          <div className="border border-[#0A0A0A]/12 bg-white p-7 md:p-9">
            <h2 className="editorial-kicker mb-5">Direct Desks</h2>
            <div className="divide-y divide-[#0A0A0A]/10 border-t border-[#0A0A0A]/10">
              {INQUIRY_CHANNELS.map((channel) => (
                <div key={channel.email} className="py-5 last:pb-0">
                  <p className="text-xs font-semibold tracking-[0.18em] text-[#9E1B32] uppercase">
                    {channel.label}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#333333] md:text-base">
                    {channel.description}{" "}
                    <a
                      href={`mailto:${channel.email}`}
                      className="font-medium text-[#0A0A0A] underline decoration-[#9E1B32] underline-offset-4 transition-colors hover:text-[#9E1B32]"
                    >
                      {channel.email}
                    </a>
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-[#0A0A0A]/12 bg-white p-7 md:p-9">
            <h2 className="font-serif text-2xl text-[#0A0A0A] md:text-3xl">
              Send an Inquiry
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#525252]">
              Draft a rights or general inquiry below, or email our desks directly.
            </p>

            {submitted ? (
              <div className="mt-8 border border-[#9E1B32] bg-[#F8F8F8] p-6">
                <div className="flex items-center gap-2.5 text-[#0A0A0A]">
                  <CheckCircle2 className="h-5 w-5 text-[#9E1B32]" aria-hidden="true" />
                  <h3 className="font-serif text-lg">Inquiry Prepared</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#333333]">
                  Thank you, {name}. Your inquiry regarding{" "}
                  <span className="font-medium text-[#0A0A0A]">{topic}</span> has been
                  recorded for review. For immediate dispatch, you may also transmit a
                  copy directly to{" "}
                  <a
                    href={`mailto:${AGENCY_INFO.emails.general}?subject=${encodeURIComponent(
                      `${topic} — ${name}`
                    )}&body=${encodeURIComponent(message)}`}
                    className="font-medium text-[#9E1B32] underline"
                  >
                    {AGENCY_INFO.emails.general}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage("");
                  }}
                  className="mt-5 text-xs font-semibold tracking-[0.14em] text-[#0A0A0A] uppercase underline underline-offset-4 hover:text-[#9E1B32]"
                >
                  Send Another Note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                {error && (
                  <div
                    role="alert"
                    className="border border-[#9E1B32] bg-[#9E1B32]/10 px-4 py-3 text-xs font-medium text-[#9E1B32]"
                  >
                    {error}
                  </div>
                )}

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold tracking-[0.14em] text-[#0A0A0A] uppercase"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-1.5 h-11 w-full border border-[#0A0A0A]/20 bg-[#F8F8F8] px-3.5 text-sm text-[#0A0A0A] focus:border-[#9E1B32] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold tracking-[0.14em] text-[#0A0A0A] uppercase"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="mt-1.5 h-11 w-full border border-[#0A0A0A]/20 bg-[#F8F8F8] px-3.5 text-sm text-[#0A0A0A] focus:border-[#9E1B32] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs font-semibold tracking-[0.14em] text-[#0A0A0A] uppercase"
                  >
                    Inquiry Focus
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-1.5 h-11 w-full border border-[#0A0A0A]/20 bg-[#F8F8F8] px-3.5 text-sm text-[#0A0A0A] focus:border-[#9E1B32] focus:bg-white focus:outline-none"
                  >
                    <option>Film &amp; Television Rights</option>
                    <option>International Translation Rights</option>
                    <option>Press &amp; General Inquiries</option>
                    <option>Estate &amp; Catalog Representation</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold tracking-[0.14em] text-[#0A0A0A] uppercase"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share the title, territory, or production context..."
                    className="mt-1.5 w-full border border-[#0A0A0A]/20 bg-[#F8F8F8] p-3.5 text-sm text-[#0A0A0A] focus:border-[#9E1B32] focus:bg-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex h-11 items-center justify-center gap-2 bg-[#9E1B32] px-8 text-xs font-semibold tracking-[0.18em] text-white uppercase transition-colors hover:bg-[#B8203B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E1B32]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Submit Inquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Right (35%): Sticky Hockessin Office & Official @nireongroup.com Verification Card */}
        <aside className="space-y-6 lg:sticky lg:top-10">
          <div className="border border-[#0A0A0A]/12 border-t-2 border-t-[#9E1B32] bg-white p-7">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#9E1B32] uppercase">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>Office Address</span>
            </div>
            <p className="mt-3 font-serif text-xl text-[#0A0A0A]">Nireon Group</p>
            <p className="mt-1 text-sm leading-relaxed text-[#525252]">
              {AGENCY_INFO.address}
            </p>
          </div>

          <div className="border border-[#9E1B32]/40 bg-[#0A0A0A] p-7 text-white">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#C92A46] uppercase">
              <ShieldAlert className="h-4 w-4" aria-hidden="true" />
              <span>Domain Verification</span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#E2E2E2]">
              Every Nireon Group representative communicates exclusively from an
              official{" "}
              <span className="font-semibold text-white">@nireongroup.com</span>{" "}
              address. We never conduct agency business through generic free webmail
              accounts.
            </p>
            <div className="mt-5 space-y-1.5 border-t border-white/10 pt-4 text-xs text-white/80">
              <p>{AGENCY_INFO.emails.general}</p>
              <p>{AGENCY_INFO.emails.rights}</p>
              <p>{AGENCY_INFO.emails.queries}</p>
            </div>
          </div>
        </aside>
      </div>
    </PageShell>
  );
}
