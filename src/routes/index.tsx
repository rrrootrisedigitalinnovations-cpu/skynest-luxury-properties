import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowRight, Search, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import heroVilla from "@/assets/hero-villa.jpg";
import { Reveal, Counter, SectionHeading } from "@/components/site/primitives";
import { PropertyCard } from "@/components/site/property-card";
import {
  agents,
  communities,
  lifestyle,
  properties,
  stats,
  testimonials,
} from "@/data/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SkyNest Luxury Properties | Where Luxury Finds Home." },
      {
        name: "description",
        content:
          "Discover extraordinary living. Beachfront villas, skyline penthouses and landmark commercial addresses in Dubai, Chennai and Coimbatore.",
      },
      { property: "og:title", content: "SkyNest Luxury Properties | Where Luxury Finds Home." },
      {
        property: "og:description",
        content:
          "A private client practice representing exceptional homes across Dubai, Chennai and Coimbatore.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.04, 1.16]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const words = "Discover Extraordinary Living.".split(" ");

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[640px] overflow-hidden bg-ink">
      <motion.img
        src={heroVilla}
        alt="Cliffside luxury villa with infinity pool overlooking the ocean at dusk"
        width={1920}
        height={1088}
        fetchPriority="high"
        style={{ y, scale }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/75 via-ink/35 to-ink/90" />

      <motion.div
        style={{ opacity: fade }}
        className="shell relative flex h-full flex-col justify-end pb-24 lg:pb-32"
      >
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="eyebrow text-gold"
        >
          Dubai · Chennai · Coimbatore
        </motion.span>

        <h1 className="mt-8 display-xl max-w-4xl text-white">
          {words.map((w, i) => (
            <span key={i} className="inline-block overflow-hidden pb-1">
              <motion.span
                className="inline-block pr-[0.25em]"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, delay: 0.35 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-7 max-w-lg text-[0.95rem] leading-relaxed text-white/70"
        >
          Where Luxury Finds Home. A private client practice for the region's most considered
          residences — represented quietly, transacted precisely.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.05 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <Link to="/properties" className="btn-base btn-gold">
            Explore Properties <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link to="/contact" className="btn-base btn-outline-light">
            Book Consultation
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Stats() {
  return (
    <section className="border-b border-border bg-background">
      <div className="shell grid grid-cols-2 divide-x divide-border border-x border-border lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.1} className="px-6 py-12 text-center lg:py-16">
            <p className="font-display text-5xl font-light text-foreground lg:text-6xl">
              <Counter to={s.value} suffix={s.suffix} />
            </p>
            <p className="mt-3 text-[0.65rem] uppercase tracking-[0.24em] text-muted-foreground">
              {s.label}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function SearchPanel() {
  const [searching, setSearching] = useState(false);
  const fields = [
    { label: "Location", options: ["Any Location", "Dubai", "Chennai", "Coimbatore"] },
    { label: "Property Type", options: ["All Types", "Villa", "Apartment", "Commercial"] },
    { label: "Budget", options: ["Any Budget", "Up to 25M", "25M – 60M", "60M+"] },
    { label: "Bedrooms", options: ["Any", "3+", "4+", "5+", "6+"] },
  ];

  return (
    <section className="relative -mt-px bg-ink py-24 lg:py-32">
      <div className="shell">
        <SectionHeading
          eyebrow="Find Your Address"
          title="Refined search, private results."
          copy="Tell us the shape of the life you want. Our advisors return a curated shortlist — including off-market residences never published online."
          invert
        />

        <Reveal delay={0.15} className="mt-12">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSearching(true);
              setTimeout(() => setSearching(false), 1400);
            }}
            className="glass-panel grid gap-px overflow-hidden bg-white/5 p-6 sm:grid-cols-2 lg:grid-cols-5 lg:items-end lg:gap-6 lg:p-8"
          >
            {fields.map((f) => (
              <div key={f.label} className="min-w-0">
                <label
                  htmlFor={f.label}
                  className="block text-[0.6rem] uppercase tracking-[0.24em] text-gold"
                >
                  {f.label}
                </label>
                <select
                  id={f.label}
                  className="mt-3 w-full border-b border-white/25 bg-transparent pb-3 text-sm text-white focus:border-gold focus:outline-none"
                >
                  {f.options.map((o) => (
                    <option key={o} value={o} className="bg-ink text-white">
                      {o}
                    </option>
                  ))}
                </select>
              </div>
            ))}
            <button type="submit" className="btn-base btn-gold mt-6 w-full lg:mt-0">
              {searching ? (
                <motion.span
                  className="inline-block h-3.5 w-3.5 rounded-full border-2 border-ink/30 border-t-ink"
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                />
              ) : (
                <Search className="h-3.5 w-3.5" />
              )}
              {searching ? "Searching" : "Search"}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Featured() {
  return (
    <section className="bg-background py-24 lg:py-32">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            eyebrow="The Collection"
            title="Featured luxury properties."
            copy="Six residences currently represented by our private office."
          />
          <Reveal delay={0.1}>
            <Link
              to="/properties"
              className="link-underline text-[0.68rem] font-medium uppercase tracking-[0.24em]"
            >
              View all properties
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {properties.map((p, i) => (
            <PropertyCard key={p.slug} property={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Communities() {
  return (
    <section className="border-y border-border bg-muted py-24 lg:py-32">
      <div className="shell">
        <SectionHeading
          eyebrow="Where We Represent"
          title="Luxury communities."
          copy="From private beach fronds to fairway estates and smart-home enclaves."
        />
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {communities.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.07}>
              <article className="group relative aspect-[3/4] overflow-hidden">
                <img
                  src={c.image}
                  alt={c.name}
                  loading="lazy"
                  width={1200}
                  height={900}
                  className="h-full w-full object-cover grayscale-[35%] transition-all duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-display text-2xl text-white">{c.name}</h3>
                  <p className="mt-1 text-[0.62rem] uppercase tracking-[0.2em] text-gold">
                    {c.note}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Lifestyle() {
  return (
    <section className="bg-background py-24 lg:py-32">
      <div className="shell grid gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <Reveal>
          <span className="eyebrow">Lifestyle</span>
          <h2 className="mt-5 display-lg">A standard held quietly, everywhere.</h2>
          <p className="mt-6 text-[0.95rem] leading-relaxed text-muted-foreground">
            Every SkyNest residence is assessed against the same private brief: light, proportion,
            material honesty and the invisible engineering that makes a home effortless.
          </p>
          <Link
            to="/about"
            className="link-underline mt-8 inline-block text-[0.68rem] font-medium uppercase tracking-[0.24em]"
          >
            Our philosophy
          </Link>
        </Reveal>

        <div className="grid gap-px bg-border sm:grid-cols-2">
          {lifestyle.map((l, i) => (
            <Reveal key={l.title} delay={i * 0.08} className="bg-background">
              <div className="group h-full p-8 transition-colors duration-500 hover:bg-ink">
                <p className="font-display text-[1.6rem] transition-colors group-hover:text-white">
                  {l.title}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground transition-colors group-hover:text-white/60">
                  {l.copy}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function AgentsStrip() {
  return (
    <section className="bg-ink py-24 text-white lg:py-32">
      <div className="shell">
        <SectionHeading
          eyebrow="The Practice"
          title="Meet our advisors."
          copy="Small by design. Each client is represented by a named partner from first viewing to handover."
          invert
        />
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {agents.map((a, i) => (
            <Reveal key={a.slug} delay={i * 0.1}>
              <article className="group">
                <div className="relative overflow-hidden">
                  <img
                    src={a.image}
                    alt={a.name}
                    loading="lazy"
                    width={800}
                    height={1000}
                    className="aspect-[4/5] w-full object-cover grayscale transition-all duration-[1200ms] group-hover:grayscale-0"
                  />
                </div>
                <h3 className="mt-6 font-display text-2xl">{a.name}</h3>
                <p className="mt-1 text-[0.62rem] uppercase tracking-[0.2em] text-gold">{a.role}</p>
                <dl className="mt-5 space-y-2 text-xs text-white/55">
                  <div className="flex gap-3">
                    <dt className="w-24 shrink-0 uppercase tracking-[0.14em]">Experience</dt>
                    <dd>{a.experience}</dd>
                  </div>
                  <div className="flex gap-3">
                    <dt className="w-24 shrink-0 uppercase tracking-[0.14em]">Languages</dt>
                    <dd>{a.languages}</dd>
                  </div>
                  <div className="flex gap-3">
                    <dt className="w-24 shrink-0 uppercase tracking-[0.14em]">Awards</dt>
                    <dd>{a.awards}</dd>
                  </div>
                </dl>
                <Link
                  to="/contact"
                  className="link-underline mt-6 inline-block text-[0.66rem] uppercase tracking-[0.24em] text-white"
                >
                  Schedule Consultation
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TestimonialCarousel() {
  const [i, setI] = useState(0);
  const t = testimonials[i];
  const go = (d: number) => setI((p) => (p + d + testimonials.length) % testimonials.length);

  return (
    <div className="mt-14 grid gap-10 lg:grid-cols-[auto_1fr] lg:items-start">
      <Quote className="h-12 w-12 shrink-0 text-gold" />
      <div>
        <motion.blockquote
          key={i}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-display text-[1.75rem] font-light leading-snug lg:text-[2.4rem]">
            “{t.quote}”
          </p>
          <footer className="mt-8">
            <p className="text-sm font-medium">{t.name}</p>
            <p className="mt-1 text-[0.62rem] uppercase tracking-[0.2em] text-muted-foreground">
              {t.detail}
            </p>
          </footer>
        </motion.blockquote>

        <div className="mt-10 flex items-center gap-4">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous testimonial"
            className="grid h-11 w-11 place-items-center border border-border transition-colors hover:border-gold hover:text-gold"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next testimonial"
            className="grid h-11 w-11 place-items-center border border-border transition-colors hover:border-gold hover:text-gold"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <span className="ml-2 text-[0.65rem] tracking-[0.2em] text-muted-foreground">
            {String(i + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
          </span>
        </div>
      </div>
    </div>
  );
}

function Testimonials() {
  return (
    <section className="border-y border-border bg-background py-24 lg:py-32">
      <div className="shell">
        <SectionHeading eyebrow="Client Voices" title="Represented, not sold to." />
        <TestimonialCarousel />
      </div>
    </section>
  );
}

function ClosingCta() {
  return (
    <section className="relative overflow-hidden bg-muted py-28 lg:py-36">
      <div className="shell text-center">
        <Reveal>
          <span className="eyebrow justify-center">Private Office</span>
          <h2 className="mx-auto mt-6 max-w-3xl display-lg">
            Begin a conversation, not a transaction.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-[0.95rem] leading-relaxed text-muted-foreground">
            Share your brief with a partner. Everything that follows is confidential.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="btn-base btn-gold">
              Book Consultation
            </Link>
            <Link to="/properties" className="btn-base btn-outline-ink">
              Browse the Collection
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Featured />
      <SearchPanel />
      <Communities />
      <Lifestyle />
      <AgentsStrip />
      <Testimonials />
      <ClosingCta />
    </>
  );
}
