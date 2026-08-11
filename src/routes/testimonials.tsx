import { createFileRoute } from "@tanstack/react-router";
import { Quote } from "lucide-react";
import hero from "@/assets/prop-5.jpg";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/primitives";
import { testimonials } from "@/data/site";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Client Testimonials | SkyNest Luxury Properties" },
      {
        name: "description",
        content:
          "Family offices, international buyers and private collectors on working with the SkyNest private office.",
      },
      { property: "og:title", content: "Client Testimonials | SkyNest" },
      {
        property: "og:description",
        content: "What family offices and international buyers say about SkyNest.",
      },
      { property: "og:url", content: "/testimonials" },
    ],
    links: [{ rel: "canonical", href: "/testimonials" }],
  }),
  component: Testimonials,
});

function Testimonials() {
  return (
    <>
      <PageHero
        eyebrow="Client Voices"
        title="Represented, not sold to."
        copy="A selection of remarks from clients who agreed to be quoted — most prefer not to be."
        image={hero}
      />

      <section className="bg-background py-24 lg:py-32">
        <div className="shell grid gap-px bg-border md:grid-cols-2">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08} className="bg-background">
              <figure className="flex h-full flex-col p-10 lg:p-14">
                <Quote className="h-8 w-8 text-gold" />
                <blockquote className="mt-8 font-display text-[1.5rem] font-light leading-snug lg:text-[1.8rem]">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-auto pt-10">
                  <p className="text-sm font-medium">{t.name}</p>
                  <p className="mt-1 text-[0.62rem] uppercase tracking-[0.2em] text-muted-foreground">
                    {t.detail}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
