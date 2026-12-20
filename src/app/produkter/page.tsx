import Link from "next/link";
import Image from "next/image";
import Nav from "@/components/Nav";

const PRODUKTER = [
  {
    namn: "Pergola",
    beskrivning: "Tak men fria väggar.",
    href: "/pergola",
    bild: "/images/hero-pergola.webp",
  },
  {
    namn: "Uterum",
    beskrivning: "Ett nytt rum hemma.",
    href: "/uterum",
    bild: "/images/hero-uterum.webp",
  },
  {
    namn: "Altan",
    beskrivning: "Golv under bar himmel.",
    href: "/altan",
    bild: "/images/hero-altan.webp",
  },
  {
    namn: "Glaspartier",
    beskrivning: "Öppet eller slutet. Du bestämmer.",
    href: "/glaspartier",
    bild: "/images/hero-glaspartier.webp",
  },
  {
    namn: "Tillval",
    beskrivning: "Markiser, vindskydd, räcken och belysning.",
    href: "/tillval",
    bild: "/images/hero-tillval.webp",
  },
];

export default function ProdukterPage() {
  return (
    <main className="flex min-h-screen flex-col bg-[#f4f3ef] text-black">
      <div className="bg-[#14201a]">
        <Nav />
        <div className="px-10 pb-20 pt-6 text-white">
          <p className="mb-4 text-xs uppercase tracking-wide text-white/60">
            Sortiment
          </p>
          <h1 className="font-heading max-w-2xl text-4xl font-medium leading-tight tracking-tight md:text-5xl">
            Uterum, pergola, altan, glaspartier och{" "}
            <span
              className="italic font-semibold"
              style={{ fontFamily: "var(--font-accent)" }}
            >
              inglasning
            </span>
          </h1>
        </div>
      </div>

      <section className="grid gap-px overflow-hidden bg-black/10 sm:grid-cols-2 lg:grid-cols-3">
        {PRODUKTER.map((p) => (
          <Link
            key={p.href}
            href={p.href}
            className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden bg-[#f4f3ef] p-7"
          >
            <Image
              src={p.bild}
              alt=""
              fill
              sizes="(max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105 [filter:saturate(0.78)_contrast(0.97)_brightness(0.9)]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="relative z-10 text-white">
              <p className="font-heading text-2xl font-medium">{p.namn}</p>
              <p className="mt-1 text-sm text-white/80">{p.beskrivning}</p>
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}
