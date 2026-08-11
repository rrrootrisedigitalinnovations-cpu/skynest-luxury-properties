import { Link } from "@tanstack/react-router";
import { Instagram, Linkedin, Facebook, Youtube, ArrowRight, MessageCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { BRAND, communities, properties } from "@/data/site";

export function WhatsAppFab() {
  return (
    <a
      href={`https://wa.me/${BRAND.whatsapp}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with a private client advisor on WhatsApp"
      className="fixed bottom-6 right-6 z-50 grid h-14 w-14 place-items-center rounded-full bg-gold text-ink shadow-luxe transition-transform duration-500 hover:scale-110"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}

export function SiteFooter() {
  const [email, setEmail] = useState("");

  return (
    <footer className="bg-ink text-white">
      <div className="shell py-20 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div>
            <span className="font-display text-3xl tracking-[0.14em]">SKYNEST</span>
            <span className="mt-2 block text-[0.55rem] uppercase tracking-[0.42em] text-gold">
              Luxury Properties
            </span>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/55">
              {BRAND.tagline} A private client practice representing exceptional homes across
              {" "}
              {BRAND.cities.join(", ")}.
            </p>
            <div className="mt-8 flex gap-3">
              {[Instagram, Linkedin, Facebook, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social profile"
                  className="grid h-10 w-10 place-items-center border border-white/15 text-white/70 transition-colors hover:border-gold hover:text-gold"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[0.65rem] uppercase tracking-[0.28em] text-gold">Properties</h3>
            <ul className="mt-6 space-y-3 text-sm text-white/60">
              {properties.slice(0, 5).map((p) => (
                <li key={p.slug}>
                  <Link
                    to="/properties/$slug"
                    params={{ slug: p.slug }}
                    className="transition-colors hover:text-white"
                  >
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[0.65rem] uppercase tracking-[0.28em] text-gold">Quick Links</h3>
            <ul className="mt-6 space-y-3 text-sm text-white/60">
              {[
                { to: "/about", label: "About Us" },
                { to: "/agents", label: "Our Agents" },
                { to: "/testimonials", label: "Testimonials" },
                { to: "/blog", label: "Journal" },
                { to: "/contact", label: "Contact" },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[0.65rem] uppercase tracking-[0.28em] text-gold">
              Private Newsletter
            </h3>
            <p className="mt-6 text-sm leading-relaxed text-white/55">
              Off-market listings and market notes, sent quietly once a month.
            </p>
            <form
              className="mt-6 flex border-b border-white/25 focus-within:border-gold"
              onSubmit={(e) => {
                e.preventDefault();
                if (!email) return;
                toast.success("You're on the list. Welcome to SkyNest.");
                setEmail("");
              }}
            >
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full bg-transparent py-3 text-sm text-white placeholder:text-white/35 focus:outline-none"
              />
              <button type="submit" aria-label="Subscribe" className="px-2 text-gold">
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <h3 className="mt-10 text-[0.65rem] uppercase tracking-[0.28em] text-gold">
              Instagram
            </h3>
            <div className="mt-4 grid grid-cols-5 gap-2">
              {communities.map((c) => (
                <img
                  key={c.name}
                  src={c.image}
                  alt={c.name}
                  loading="lazy"
                  width={120}
                  height={120}
                  className="aspect-square w-full object-cover opacity-70 transition-opacity hover:opacity-100"
                />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 text-[0.7rem] tracking-[0.12em] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} SkyNest Luxury Properties. All rights reserved.</p>
          <p>{BRAND.cities.join("  ·  ")}</p>
        </div>
      </div>
    </footer>
  );
}
