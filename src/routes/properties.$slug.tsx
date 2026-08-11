import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import {
  BedDouble,
  Bath,
  Maximize,
  MapPin,
  Compass,
  Play,
  Calendar,
  ArrowLeft,
} from "lucide-react";
import { toast } from "sonner";
import { Reveal } from "@/components/site/primitives";
import { PropertyCard } from "@/components/site/property-card";
import { properties, type Property } from "@/data/site";

export const Route = createFileRoute("/properties/$slug")({
  loader: ({ params }) => {
    const property = properties.find((p) => p.slug === params.slug);
    if (!property) throw notFound();
    return { property };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Residence unavailable | SkyNest" }, { name: "robots", content: "noindex" }],
      };
    }
    const p = loaderData.property;
    const description = `${p.summary} ${p.beds ? `${p.beds} bedrooms · ` : ""}${p.area} · ${p.location}.`;
    return {
      meta: [
        { title: `${p.title}, ${p.location} | SkyNest` },
        { name: "description", content: description },
        { property: "og:title", content: `${p.title} — ${p.price}` },
        { property: "og:description", content: description },
        { property: "og:type", content: "product" },
        { property: "og:url", content: `/properties/${params.slug}` },
      ],
      links: [{ rel: "canonical", href: `/properties/${params.slug}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Residence",
            name: p.title,
            description: p.summary,
            address: { "@type": "PostalAddress", addressLocality: p.city },
            numberOfRooms: p.beds || undefined,
          }),
        },
      ],
    };
  },
  component: PropertyDetail,
});

function MortgageCalculator({ priceValue, currency }: { priceValue: number; currency: string }) {
  const [down, setDown] = useState(25);
  const [years, setYears] = useState(20);
  const [rate, setRate] = useState(4.5);

  const monthly = useMemo(() => {
    const principal = priceValue * (1 - down / 100);
    const r = rate / 100 / 12;
    const n = years * 12;
    if (r === 0) return principal / n;
    return (principal * r) / (1 - Math.pow(1 + r, -n));
  }, [priceValue, down, years, rate]);

  const fmt = (n: number) =>
    `${currency} ${Math.round(n).toLocaleString("en-US")}`;

  const rows: { label: string; value: number; min: number; max: number; step: number; set: (v: number) => void; suffix: string }[] = [
    { label: "Down payment", value: down, min: 10, max: 80, step: 5, set: setDown, suffix: "%" },
    { label: "Term", value: years, min: 5, max: 30, step: 1, set: setYears, suffix: " yrs" },
    { label: "Interest rate", value: rate, min: 2, max: 9, step: 0.1, set: setRate, suffix: "%" },
  ];

  return (
    <div className="border border-border bg-card p-8">
      <h3 className="font-display text-2xl">Mortgage calculator</h3>
      <p className="mt-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">
        Indicative only
      </p>

      <div className="mt-8 space-y-7">
        {rows.map((r) => (
          <div key={r.label}>
            <div className="flex items-baseline justify-between">
              <label htmlFor={r.label} className="text-[0.66rem] uppercase tracking-[0.2em]">
                {r.label}
              </label>
              <span className="font-display text-xl">
                {r.value}
                {r.suffix}
              </span>
            </div>
            <input
              id={r.label}
              type="range"
              min={r.min}
              max={r.max}
              step={r.step}
              value={r.value}
              onChange={(e) => r.set(Number(e.target.value))}
              className="mt-3 w-full accent-[var(--gold)]"
            />
          </div>
        ))}
      </div>

      <div className="mt-8 border-t border-border pt-6">
        <p className="text-[0.62rem] uppercase tracking-[0.24em] text-muted-foreground">
          Estimated monthly
        </p>
        <p className="mt-2 font-display text-4xl text-gold">{fmt(monthly)}</p>
      </div>
    </div>
  );
}

function PropertyDetail() {
  const { property } = Route.useLoaderData() as { property: Property };
  const [active, setActive] = useState(0);
  const currency = property.price.startsWith("₹") ? "₹" : "AED";
  const related = properties.filter((p) => p.slug !== property.slug).slice(0, 3);

  return (
    <>
      <section className="bg-ink pb-16 pt-32 lg:pt-36">
        <div className="shell">
          <Link
            to="/properties"
            className="inline-flex items-center gap-2 text-[0.64rem] uppercase tracking-[0.24em] text-white/60 transition-colors hover:text-gold"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All properties
          </Link>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_auto] lg:items-end">
            <div>
              <span className="eyebrow">{property.status}</span>
              <h1 className="mt-5 display-lg text-white">{property.title}</h1>
              <p className="mt-4 flex items-center gap-2 text-sm text-white/60">
                <MapPin className="h-4 w-4 text-gold" /> {property.location}, {property.city}
              </p>
            </div>
            <p className="font-display text-4xl text-gold lg:text-5xl">{property.price}</p>
          </div>

          <motion.div
            key={active}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 aspect-[16/9] overflow-hidden"
          >
            <img
              src={property.gallery[active]}
              alt={`${property.title} — view ${active + 1}`}
              width={1200}
              height={900}
              className="h-full w-full object-cover"
            />
          </motion.div>

          <div className="mt-4 grid grid-cols-3 gap-4">
            {property.gallery.map((g, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show image ${i + 1}`}
                className={`aspect-[16/10] overflow-hidden border transition-opacity ${
                  active === i ? "border-gold opacity-100" : "border-transparent opacity-55"
                }`}
              >
                <img
                  src={g}
                  alt=""
                  loading="lazy"
                  width={1200}
                  height={900}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-2 gap-px bg-white/10 lg:grid-cols-4">
            {[
              { icon: BedDouble, label: "Bedrooms", value: property.beds || "—" },
              { icon: Bath, label: "Bathrooms", value: property.baths },
              { icon: Maximize, label: "Built area", value: property.area },
              { icon: Compass, label: "Category", value: property.category },
            ].map((s) => (
              <div key={s.label} className="bg-ink p-6">
                <s.icon className="h-5 w-5 text-gold" />
                <p className="mt-4 font-display text-2xl capitalize text-white">{s.value}</p>
                <p className="mt-1 text-[0.6rem] uppercase tracking-[0.2em] text-white/45">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-20 lg:py-28">
        <div className="shell grid gap-16 lg:grid-cols-[1.35fr_1fr] lg:items-start">
          <div>
            <Reveal>
              <span className="eyebrow">The Residence</span>
              <p className="mt-6 font-display text-[1.6rem] font-light leading-snug lg:text-[2rem]">
                {property.summary}
              </p>
              <p className="mt-6 text-[0.95rem] leading-relaxed text-muted-foreground">
                {property.description}
              </p>
            </Reveal>

            <Reveal delay={0.1} className="mt-14">
              <h2 className="font-display text-3xl">Amenities</h2>
              <ul className="mt-6 grid gap-px bg-border sm:grid-cols-2">
                {property.amenities.map((a) => (
                  <li key={a} className="bg-background px-5 py-4 text-sm text-muted-foreground">
                    {a}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1} className="mt-14 grid gap-6 sm:grid-cols-2">
              <div className="group relative aspect-[4/3] overflow-hidden bg-ink">
                <img
                  src={property.gallery[1]}
                  alt="Virtual tour preview"
                  loading="lazy"
                  width={1200}
                  height={900}
                  className="h-full w-full object-cover opacity-45 transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 grid place-items-center text-center">
                  <div>
                    <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-gold text-gold">
                      <Play className="h-5 w-5" />
                    </span>
                    <p className="mt-4 font-display text-2xl text-white">360° Virtual Tour</p>
                    <p className="mt-1 text-[0.6rem] uppercase tracking-[0.22em] text-white/55">
                      Available on request
                    </p>
                  </div>
                </div>
              </div>

              <div className="border border-border p-8">
                <h3 className="font-display text-2xl">3D floor plans</h3>
                <ul className="mt-6 space-y-4 text-sm text-muted-foreground">
                  {["Ground level", "Upper level", "Lower level & wellness"].map((f, i) => (
                    <li
                      key={f}
                      className="flex items-center justify-between border-b border-border pb-3"
                    >
                      <span>{f}</span>
                      <span className="text-[0.62rem] uppercase tracking-[0.2em] text-gold">
                        Plan 0{i + 1}
                      </span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => toast.success("Floor plans will be emailed by your advisor.")}
                  className="link-underline mt-8 text-[0.66rem] uppercase tracking-[0.24em]"
                >
                  Request plan set
                </button>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="mt-14">
              <h2 className="font-display text-3xl">Nearby</h2>
              <div className="mt-6 grid gap-px bg-border sm:grid-cols-2">
                {property.nearby.map((n) => (
                  <div
                    key={n.name}
                    className="flex items-center justify-between bg-background px-5 py-4 text-sm"
                  >
                    <span className="text-muted-foreground">{n.name}</span>
                    <span className="text-[0.62rem] uppercase tracking-[0.2em] text-gold">
                      {n.distance}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="space-y-8 lg:sticky lg:top-28">
            <div className="bg-ink p-8 text-white">
              <h3 className="font-display text-2xl">Book a viewing</h3>
              <p className="mt-2 text-sm text-white/55">
                Private appointments, seven days a week.
              </p>
              <form
                className="mt-8 space-y-5"
                onSubmit={(e) => {
                  e.preventDefault();
                  toast.success("Request received. A partner will call you shortly.");
                  (e.target as HTMLFormElement).reset();
                }}
              >
                {[
                  { id: "v-name", label: "Full name", type: "text" },
                  { id: "v-email", label: "Email", type: "email" },
                  { id: "v-date", label: "Preferred date", type: "date" },
                ].map((f) => (
                  <div key={f.id}>
                    <label
                      htmlFor={f.id}
                      className="block text-[0.6rem] uppercase tracking-[0.22em] text-gold"
                    >
                      {f.label}
                    </label>
                    <input
                      id={f.id}
                      type={f.type}
                      required
                      className="mt-2 w-full border-b border-white/25 bg-transparent py-2.5 text-sm text-white focus:border-gold focus:outline-none"
                    />
                  </div>
                ))}
                <button type="submit" className="btn-base btn-gold w-full">
                  <Calendar className="h-3.5 w-3.5" /> Request Viewing
                </button>
              </form>
            </div>

            <MortgageCalculator priceValue={property.priceValue} currency={currency} />
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-muted py-20 lg:py-28">
        <div className="shell">
          <h2 className="display-lg">You may also consider.</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {related.map((p, i) => (
              <PropertyCard key={p.slug} property={p} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
