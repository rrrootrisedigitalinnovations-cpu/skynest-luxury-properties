import { createFileRoute } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { toast } from "sonner";
import hero from "@/assets/prop-2.jpg";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/primitives";
import { BRAND } from "@/data/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact the SkyNest Private Office | Dubai, Chennai, Coimbatore" },
      {
        name: "description",
        content:
          "Book a private consultation with a SkyNest partner. Offices in Dubai, Chennai and Coimbatore, open seven days a week.",
      },
      { property: "og:title", content: "Contact SkyNest Luxury Properties" },
      {
        property: "og:description",
        content: "Book a private consultation with a SkyNest partner.",
      },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

const offices = [
  { city: "Dubai", line: "Gate Village 4, DIFC", hours: "Sun–Fri · 9:00–19:00" },
  { city: "Chennai", line: "Boat Club Road, Alwarpet", hours: "Mon–Sat · 9:30–18:30" },
  { city: "Coimbatore", line: "Avinashi Road, Race Course", hours: "Mon–Sat · 9:30–18:30" },
];

function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Private Office"
        title="Begin a conversation."
        copy="Tell us the shape of the life you want. Everything that follows is confidential."
        image={hero}
      />

      <section className="bg-background py-24 lg:py-32">
        <div className="shell grid gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <span className="eyebrow">Consultation</span>
            <h2 className="mt-6 display-lg">Request a partner call.</h2>
            <form
              className="mt-12 grid gap-8 sm:grid-cols-2"
              onSubmit={(e) => {
                e.preventDefault();
                toast.success("Thank you. A partner will be in touch within one business day.");
                (e.target as HTMLFormElement).reset();
              }}
            >
              {[
                { id: "name", label: "Full name", type: "text", span: false },
                { id: "email", label: "Email", type: "email", span: false },
                { id: "phone", label: "Phone", type: "tel", span: false },
                { id: "budget", label: "Indicative budget", type: "text", span: false },
              ].map((f) => (
                <div key={f.id} className="min-w-0">
                  <label
                    htmlFor={f.id}
                    className="block text-[0.6rem] uppercase tracking-[0.22em] text-gold"
                  >
                    {f.label}
                  </label>
                  <input
                    id={f.id}
                    type={f.type}
                    required={f.id !== "budget"}
                    className="mt-3 w-full border-b border-border bg-transparent py-3 text-sm focus:border-gold focus:outline-none"
                  />
                </div>
              ))}

              <div className="sm:col-span-2">
                <label
                  htmlFor="interest"
                  className="block text-[0.6rem] uppercase tracking-[0.22em] text-gold"
                >
                  Area of interest
                </label>
                <select
                  id="interest"
                  className="mt-3 w-full border-b border-border bg-transparent py-3 text-sm focus:border-gold focus:outline-none"
                >
                  {["Villas", "Apartments & Penthouses", "Commercial", "Off-market only"].map(
                    (o) => (
                      <option key={o}>{o}</option>
                    ),
                  )}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="brief"
                  className="block text-[0.6rem] uppercase tracking-[0.22em] text-gold"
                >
                  Your brief
                </label>
                <textarea
                  id="brief"
                  rows={4}
                  className="mt-3 w-full resize-none border-b border-border bg-transparent py-3 text-sm focus:border-gold focus:outline-none"
                />
              </div>

              <button type="submit" className="btn-base btn-gold sm:col-span-2 sm:justify-self-start">
                Book Consultation
              </button>
            </form>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="bg-ink p-10 text-white">
              <h3 className="font-display text-2xl">Direct lines</h3>
              <ul className="mt-8 space-y-6 text-sm">
                <li className="flex items-start gap-4">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <a href={`tel:${BRAND.phone.replace(/\s/g, "")}`} className="text-white/75">
                    {BRAND.phone}
                  </a>
                </li>
                <li className="flex items-start gap-4">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <a href={`mailto:${BRAND.email}`} className="break-all text-white/75">
                    {BRAND.email}
                  </a>
                </li>
                <li className="flex items-start gap-4">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span className="text-white/75">Private viewings, seven days a week</span>
                </li>
              </ul>

              <div className="mt-10 space-y-6 border-t border-white/10 pt-8">
                {offices.map((o) => (
                  <div key={o.city} className="flex items-start gap-4">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    <div>
                      <p className="font-display text-xl">{o.city}</p>
                      <p className="mt-1 text-xs text-white/55">{o.line}</p>
                      <p className="mt-0.5 text-[0.62rem] uppercase tracking-[0.18em] text-white/35">
                        {o.hours}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-border">
        <iframe
          title="SkyNest Dubai office location map"
          src="https://www.google.com/maps?q=Gate%20Village%20DIFC%20Dubai&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-[420px] w-full grayscale"
        />
      </section>
    </>
  );
}
