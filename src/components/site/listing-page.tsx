import { useMemo, useState } from "react";
import { PageHero } from "@/components/site/page-hero";
import { PropertyCard } from "@/components/site/property-card";
import { Reveal } from "@/components/site/primitives";
import { properties, type PropertyCategory } from "@/data/site";

export function ListingPage({
  eyebrow,
  title,
  copy,
  image,
  category,
  showFilters = false,
}: {
  eyebrow: string;
  title: string;
  copy: string;
  image: string;
  category?: PropertyCategory;
  showFilters?: boolean;
}) {
  const base = useMemo(
    () => (category ? properties.filter((p) => p.category === category) : properties),
    [category],
  );
  const cities = useMemo(() => ["All", ...new Set(base.map((p) => p.city))], [base]);
  const [city, setCity] = useState("All");
  const [sort, setSort] = useState<"featured" | "asc" | "desc">("featured");

  const list = useMemo(() => {
    const filtered = city === "All" ? base : base.filter((p) => p.city === city);
    if (sort === "asc") return [...filtered].sort((a, b) => a.priceValue - b.priceValue);
    if (sort === "desc") return [...filtered].sort((a, b) => b.priceValue - a.priceValue);
    return filtered;
  }, [base, city, sort]);

  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} copy={copy} image={image} />

      <section className="bg-background py-20 lg:py-28">
        <div className="shell">
          {showFilters && (
            <Reveal className="mb-12 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6 border-b border-border pb-6 sm:flex sm:justify-between">
              <div className="flex min-w-0 flex-wrap gap-6">
                {cities.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCity(c)}
                    className={`text-[0.66rem] uppercase tracking-[0.22em] transition-colors ${
                      city === c ? "text-gold" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
              <div className="shrink-0">
                <label htmlFor="sort" className="sr-only">
                  Sort by
                </label>
                <select
                  id="sort"
                  value={sort}
                  onChange={(e) => setSort(e.target.value as typeof sort)}
                  className="bg-transparent text-[0.66rem] uppercase tracking-[0.22em] text-muted-foreground focus:outline-none"
                >
                  <option value="featured">Featured</option>
                  <option value="desc">Price · High to Low</option>
                  <option value="asc">Price · Low to High</option>
                </select>
              </div>
            </Reveal>
          )}

          <p className="mb-10 text-[0.66rem] uppercase tracking-[0.24em] text-muted-foreground">
            {list.length} {list.length === 1 ? "Residence" : "Residences"} Represented
          </p>

          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {list.map((p, i) => (
              <PropertyCard key={p.slug} property={p} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
