import { createFileRoute, Link } from "@tanstack/react-router";
import hero from "@/assets/prop-3.jpg";
import interior from "@/assets/prop-4.jpg";
import { PageHero } from "@/components/site/page-hero";
import { Reveal, Counter } from "@/components/site/primitives";
import { stats } from "@/data/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About SkyNest | A Private Client Property Practice" },
      {
        name: "description",
        content:
          "Eighteen years representing exceptional homes across Dubai, Chennai and Coimbatore. Discretion, judgement and a deliberately small client list.",
      },
      { property: "og:title", content: "About SkyNest Luxury Properties" },
      {
        property: "og:description",
        content: "Eighteen years of discreet representation across the Gulf and South India.",
      },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

const principles = [
  {
    n: "01",
    title: "Discretion first",
    copy: "Roughly a third of what we transact is never published. Owners trust us because we do not advertise them.",
  },
  {
    n: "02",
    title: "Judgement over volume",
    copy: "We decline more instructions than we accept. A short list is the only way to know every property intimately.",
  },
  {
    n: "03",
    title: "One partner, start to finish",
    copy: "The advisor who takes your brief is the advisor who stands with you at handover.",
  },
  {
    n: "04",
    title: "Evidence, not opinion",
    copy: "Every recommendation arrives with comparables, yield modelling and an honest exit view.",
  },
];

function About() {
  return (
    <>
      <PageHero
        eyebrow="Our Practice"
        title="Eighteen years of quiet representation."
        copy="SkyNest was founded on a simple premise: the finest homes are not sold, they are introduced."
        image={hero}
      />

      <section className="bg-background py-24 lg:py-32">
        <div className="shell grid gap-16 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <span className="eyebrow">The Story</span>
            <h2 className="mt-6 display-lg">
              Founded in Dubai. Rooted in South India.
            </h2>
            <div className="mt-8 space-y-5 text-[0.95rem] leading-relaxed text-muted-foreground">
              <p>
                We began in 2008 with a single beachfront instruction on the Palm and a conviction
                that the luxury market deserved advisory standards borrowed from private banking
                rather than brokerage.
              </p>
              <p>
                Today the practice spans three cities and a client list we keep intentionally
                small. Our advisors sit on both sides of the transaction only once: never. We
                represent you, and only you.
              </p>
              <p>
                What has not changed is the method — walk the property, study the light, read the
                title, model the exit, then speak.
              </p>
            </div>
            <Link to="/contact" className="btn-base btn-outline-ink mt-10">
              Speak with a partner
            </Link>
          </Reveal>

          <Reveal delay={0.15}>
            <img
              src={interior}
              alt="Double-height luxury living room with marble floors"
              loading="lazy"
              width={1200}
              height={900}
              className="aspect-[4/5] w-full object-cover"
            />
          </Reveal>
        </div>
      </section>

      <section className="border-y border-border bg-ink py-20 text-white">
        <div className="shell grid grid-cols-2 gap-10 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <p className="font-display text-5xl font-light text-gold">
                <Counter to={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-3 text-[0.62rem] uppercase tracking-[0.22em] text-white/50">
                {s.label}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-background py-24 lg:py-32">
        <div className="shell">
          <Reveal>
            <span className="eyebrow">Principles</span>
            <h2 className="mt-6 display-lg max-w-2xl">Four rules we do not bend.</h2>
          </Reveal>
          <div className="mt-14 grid gap-px bg-border md:grid-cols-2">
            {principles.map((p, i) => (
              <Reveal key={p.n} delay={i * 0.08} className="bg-background">
                <div className="h-full p-10">
                  <span className="font-display text-4xl text-gold">{p.n}</span>
                  <h3 className="mt-6 font-display text-[1.75rem]">{p.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{p.copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
