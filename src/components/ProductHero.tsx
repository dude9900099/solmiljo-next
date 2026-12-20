import Image from "next/image";
import type { ReactNode } from "react";
import Nav from "./Nav";

export default function ProductHero({
  image,
  alt,
  eyebrow,
  headline,
  emphasis,
  subtext,
  card,
  sectionIndex,
  primaryCta = "Boka rådgivning",
  secondaryCta = "Se varianterna",
}: {
  image: string;
  alt: string;
  eyebrow: string;
  headline: ReactNode;
  emphasis?: string;
  subtext: string;
  card?: { label: string; title: string; location: string };
  sectionIndex: string;
  primaryCta?: string;
  secondaryCta?: string;
}) {
  return (
    <section className="relative flex min-h-screen flex-col overflow-hidden">
      <Image
        src={image}
        alt={alt}
        fill
        priority
        sizes="100vw"
        className="object-cover [filter:saturate(0.78)_contrast(0.97)_brightness(0.97)]"
      />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(10,12,9,.62) 0%, rgba(10,12,9,0) 55%), linear-gradient(0deg, rgba(10,12,9,.5) 0%, rgba(10,12,9,0) 45%)",
        }}
      />

      <Nav />

      {card && (
        <div className="absolute right-10 top-24 z-10 flex w-[260px] items-center gap-4 rounded-2xl bg-white/95 p-4 shadow-xl backdrop-blur">
          <div className="relative h-14 w-16 shrink-0 overflow-hidden rounded-lg">
            <Image src={image} alt="" fill sizes="64px" className="object-cover" />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wide text-black/50">
              {card.label}
            </p>
            <p className="font-heading text-sm font-semibold text-black">
              {card.title}
            </p>
            <p className="text-xs text-black/60">{card.location}</p>
          </div>
        </div>
      )}

      <div className="relative z-10 mt-auto max-w-xl px-10 pb-16 text-white">
        <p className="mb-3 text-xs uppercase tracking-wide text-white/60">
          {eyebrow}
        </p>
        <h1 className="font-heading text-[2.75rem] font-medium leading-[1.08] tracking-tight md:text-6xl">
          {headline}
          {emphasis && (
            <>
              {" "}
              <span
                className="italic font-semibold"
                style={{ fontFamily: "var(--font-accent)" }}
              >
                {emphasis}
              </span>
            </>
          )}
        </h1>
        <p className="mt-6 max-w-md text-lg text-white/85">{subtext}</p>
        <div className="mt-7 flex gap-3">
          <button className="rounded-full border border-white/60 px-6 py-3 text-sm">
            {secondaryCta}
          </button>
          <button
            className="rounded-full px-6 py-3 text-sm font-medium text-white"
            style={{ backgroundColor: "var(--color-accent)" }}
          >
            {primaryCta}
          </button>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-white/20 px-10 py-4 text-xs uppercase tracking-wide text-white/70">
        <span>Produkter</span>
        <span>{sectionIndex}</span>
      </div>
    </section>
  );
}
