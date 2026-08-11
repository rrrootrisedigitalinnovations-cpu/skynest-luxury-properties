import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { BedDouble, Bath, Maximize, MapPin, Heart } from "lucide-react";
import { useState } from "react";
import type { Property } from "@/data/site";

export function PropertyCard({ property, index = 0 }: { property: Property; index?: number }) {
  const [saved, setSaved] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col bg-card"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          loading="lazy"
          width={1200}
          height={900}
          className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/5 to-transparent opacity-70 transition-opacity duration-700 group-hover:opacity-90" />
        <span className="absolute left-5 top-5 bg-background/90 px-3 py-1.5 text-[0.6rem] font-medium uppercase tracking-[0.22em] text-foreground">
          {property.status}
        </span>
        <button
          type="button"
          aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={saved}
          onClick={() => setSaved((s) => !s)}
          className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full bg-background/85 text-foreground transition-colors hover:bg-gold hover:text-ink"
        >
          <Heart className="h-4 w-4" fill={saved ? "currentColor" : "none"} />
        </button>
        <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
          <p className="font-display text-2xl font-light text-white">{property.price}</p>
          <p className="text-[0.65rem] uppercase tracking-[0.2em] text-white/75">
            {property.area}
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col border border-t-0 border-border p-6">
        <h3 className="font-display text-[1.65rem] leading-tight">{property.title}</h3>
        <p className="mt-2 flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-muted-foreground">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-gold" />
          <span className="truncate">{property.location}</span>
        </p>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{property.summary}</p>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-5 text-xs text-muted-foreground">
          {property.beds > 0 && (
            <span className="flex items-center gap-2">
              <BedDouble className="h-4 w-4 text-gold" /> {property.beds} Bed
            </span>
          )}
          <span className="flex items-center gap-2">
            <Bath className="h-4 w-4 text-gold" /> {property.baths} Bath
          </span>
          <span className="flex items-center gap-2">
            <Maximize className="h-4 w-4 text-gold" /> {property.area}
          </span>
        </div>

        <Link
          to="/properties/$slug"
          params={{ slug: property.slug }}
          className="link-underline mt-6 self-start text-[0.68rem] font-medium uppercase tracking-[0.24em] text-foreground"
        >
          View Details
        </Link>
      </div>
    </motion.article>
  );
}
