import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X, Moon, Sun, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { BRAND } from "@/data/site";

const links = [
  { to: "/properties", label: "Properties" },
  { to: "/villas", label: "Villas" },
  { to: "/apartments", label: "Apartments" },
  { to: "/commercial", label: "Commercial" },
  { to: "/agents", label: "Agents" },
  { to: "/about", label: "About" },
  { to: "/blog", label: "Journal" },
  { to: "/contact", label: "Contact" },
] as const;

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 30, mass: 0.2 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gold"
      aria-hidden
    />
  );
}

function ThemeToggle({ light }: { light: boolean }) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("skynest-theme");
    const isDark = stored === "dark";
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("skynest-theme", next ? "dark" : "light");
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark mode"
      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-colors ${
        light
          ? "border-white/30 text-white hover:border-gold hover:text-gold"
          : "border-border text-foreground hover:border-gold hover:text-gold"
      }`}
    >
      {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}

export function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const overHero = pathname === "/" && !scrolled;
  const light = overHero || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        overHero
          ? "nav-scrim"
          : "border-b border-border bg-background/85 backdrop-blur-xl"
      }`}
    >
      <div className="shell grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6 py-5 lg:flex lg:justify-between">
        <Link to="/" className="min-w-0 leading-none">
          <span
            className={`block font-display text-2xl tracking-[0.14em] ${
              light ? "text-white" : "text-foreground"
            }`}
          >
            SKYNEST
          </span>
          <span className="mt-1 block text-[0.55rem] uppercase tracking-[0.42em] text-gold">
            Luxury Properties
          </span>
        </Link>

        <nav className="hidden items-center gap-8 xl:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`link-underline text-[0.7rem] font-medium uppercase tracking-[0.18em] transition-colors ${
                light ? "text-white/85 hover:text-white" : "text-muted-foreground hover:text-foreground"
              }`}
              activeProps={{ className: light ? "text-gold" : "text-gold" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${BRAND.phone.replace(/\s/g, "")}`}
            className={`hidden items-center gap-2 text-[0.7rem] tracking-[0.14em] lg:flex ${
              light ? "text-white/80" : "text-muted-foreground"
            }`}
          >
            <Phone className="h-3.5 w-3.5 text-gold" />
            {BRAND.phone}
          </a>
          <ThemeToggle light={light} />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className={`grid h-9 w-9 shrink-0 place-items-center xl:hidden ${
              light ? "text-white" : "text-foreground"
            }`}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden bg-ink xl:hidden"
          >
            <nav className="shell flex flex-col gap-1 py-8">
              {links.map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.04 }}
                >
                  <Link
                    to={l.to}
                    className="block border-b border-white/10 py-4 font-display text-2xl text-white"
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
