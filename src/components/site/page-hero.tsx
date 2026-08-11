import { Reveal } from "@/components/site/primitives";

export function PageHero({
  eyebrow,
  title,
  copy,
  image,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
  image: string;
}) {
  return (
    <section className="relative flex min-h-[62vh] items-end overflow-hidden bg-ink pb-16 pt-40 lg:min-h-[70vh] lg:pb-24">
      <img
        src={image}
        alt=""
        aria-hidden
        width={1200}
        height={900}
        className="absolute inset-0 h-full w-full scale-105 object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/45 to-ink/90" />
      <div className="shell relative">
        <Reveal>
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="mt-6 display-lg max-w-3xl text-white">{title}</h1>
          {copy ? (
            <p className="mt-6 max-w-xl text-[0.95rem] leading-relaxed text-white/65">{copy}</p>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}
