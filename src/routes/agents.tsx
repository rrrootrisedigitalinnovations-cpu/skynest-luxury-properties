import { createFileRoute, Link } from "@tanstack/react-router";
import hero from "@/assets/prop-4.jpg";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/primitives";
import { agents } from "@/data/site";

export const Route = createFileRoute("/agents")({
  head: () => ({
    meta: [
      { title: "Our Advisors | SkyNest Luxury Properties" },
      {
        name: "description",
        content:
          "Meet the SkyNest private client advisors across Dubai, Chennai and Coimbatore — experience, languages and awards.",
      },
      { property: "og:title", content: "Our Advisors | SkyNest Luxury Properties" },
      {
        property: "og:description",
        content: "Named partners representing every SkyNest client from brief to handover.",
      },
      { property: "og:url", content: "/agents" },
    ],
    links: [{ rel: "canonical", href: "/agents" }],
  }),
  component: Agents,
});

function Agents() {
  return (
    <>
      <PageHero
        eyebrow="The Team"
        title="Small by design."
        copy="Nine advisors across three cities. Every client is represented by a named partner."
        image={hero}
      />

      <section className="bg-background py-24 lg:py-32">
        <div className="shell space-y-px bg-border">
          {agents.map((a, i) => (
            <Reveal key={a.slug} delay={i * 0.08} className="bg-background">
              <article className="group grid gap-10 py-12 lg:grid-cols-[320px_1fr] lg:items-center">
                <div className="overflow-hidden">
                  <img
                    src={a.image}
                    alt={a.name}
                    loading="lazy"
                    width={800}
                    height={1000}
                    className="aspect-[4/5] w-full object-cover grayscale transition-all duration-[1200ms] group-hover:grayscale-0"
                  />
                </div>
                <div>
                  <span className="eyebrow">{a.role}</span>
                  <h2 className="mt-5 display-lg">{a.name}</h2>
                  <dl className="mt-8 grid gap-8 sm:grid-cols-3">
                    {[
                      { k: "Experience", v: a.experience },
                      { k: "Languages", v: a.languages },
                      { k: "Recognition", v: a.awards },
                    ].map((d) => (
                      <div key={d.k}>
                        <dt className="text-[0.6rem] uppercase tracking-[0.22em] text-gold">
                          {d.k}
                        </dt>
                        <dd className="mt-2 text-sm text-muted-foreground">{d.v}</dd>
                      </div>
                    ))}
                  </dl>
                  <Link to="/contact" className="btn-base btn-outline-ink mt-10">
                    Schedule Consultation
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
