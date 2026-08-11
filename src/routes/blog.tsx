import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import hero from "@/assets/prop-6.jpg";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/primitives";
import { posts } from "@/data/site";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "The SkyNest Journal | Luxury Property Insight" },
      {
        name: "description",
        content:
          "Market trends, investment guidance, interior design and architecture notes from the SkyNest private office.",
      },
      { property: "og:title", content: "The SkyNest Journal" },
      {
        property: "og:description",
        content: "Market trends, investment guidance and design notes from SkyNest.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/blog" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: Blog,
});

const categories = ["All", "Luxury Living", "Investment Guide", "Interior Design", "Architecture", "Market Trends"];

function Blog() {
  const [cat, setCat] = useState("All");
  const list = cat === "All" ? posts : posts.filter((p) => p.category === cat);
  const [lead, ...rest] = list;

  return (
    <>
      <PageHero
        eyebrow="Journal"
        title="Notes from the private office."
        copy="Occasional writing on the markets, materials and architecture we spend our days inside."
        image={hero}
      />

      <section className="bg-background py-20 lg:py-28">
        <div className="shell">
          <Reveal className="flex flex-wrap gap-x-8 gap-y-3 border-b border-border pb-6">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`text-[0.66rem] uppercase tracking-[0.22em] transition-colors ${
                  cat === c ? "text-gold" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {c}
              </button>
            ))}
          </Reveal>

          {lead && (
            <Reveal className="mt-14">
              <article className="group grid gap-10 lg:grid-cols-2 lg:items-center">
                <div className="overflow-hidden">
                  <img
                    src={lead.image}
                    alt={lead.title}
                    loading="lazy"
                    width={1200}
                    height={900}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-[1400ms] group-hover:scale-105"
                  />
                </div>
                <div>
                  <span className="eyebrow">{lead.category}</span>
                  <h2 className="mt-5 display-lg">{lead.title}</h2>
                  <p className="mt-6 text-[0.95rem] leading-relaxed text-muted-foreground">
                    {lead.excerpt}
                  </p>
                  <p className="mt-8 text-[0.62rem] uppercase tracking-[0.2em] text-muted-foreground">
                    {lead.date} · {lead.read} read
                  </p>
                </div>
              </article>
            </Reveal>
          )}

          <div className="mt-20 grid gap-10 md:grid-cols-2 xl:grid-cols-4">
            {rest.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.08}>
                <article className="group">
                  <div className="overflow-hidden">
                    <img
                      src={p.image}
                      alt={p.title}
                      loading="lazy"
                      width={1200}
                      height={900}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-[1400ms] group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-6 text-[0.6rem] uppercase tracking-[0.22em] text-gold">
                    {p.category}
                  </p>
                  <h3 className="mt-3 font-display text-[1.5rem] leading-tight">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.excerpt}</p>
                  <p className="mt-5 text-[0.6rem] uppercase tracking-[0.2em] text-muted-foreground">
                    {p.date} · {p.read}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
