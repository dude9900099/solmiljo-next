import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";

const SORTIMENT = [
  { kategori: "Altaner", rad1: "Golv under", rad2: "bar himmel.", href: "/altan" },
  { kategori: "Pergola", rad1: "Tak men", rad2: "fria väggar.", href: "/pergola" },
  { kategori: "Uterum", rad1: "Ett nytt rum", rad2: "hemma.", href: "/uterum" },
  { kategori: "Tak", rad1: "Förändrar skydd", rad2: "och känsla.", href: "/produkter" },
  { kategori: "Markiser", rad1: "Välj mellan", rad2: "sol och skugga.", href: "/tillval" },
  {
    kategori: "Väggar & glaspartier",
    rad1: "Öppet eller slutet.",
    rad2: "Du bestämmer.",
    href: "/glaspartier",
  },
  {
    kategori: "Vindskydd & räcken",
    rad1: "Skydd mot höjd,",
    rad2: "vind eller insyn.",
    href: "/tillval",
  },
  { kategori: "Dörrar", rad1: "Olika sätt", rad2: "att öppna upp.", href: "/produkter" },
];

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-[#f4f3ef]">
      {/* Hero — real homepage copy pulled directly from the live solmiljo.se/
          (2026-12-20), not invented. Placeholder photo: hero-altan.webp,
          since the real homepage hero shot hasn't been chosen for this
          rebuild yet. */}
      <section className="relative flex min-h-screen flex-col overflow-hidden">
        <Image
          src="/images/hero-altan.webp"
          alt="Altan i skymning med utemöbler"
          fill
          priority
          sizes="100vw"
          className="object-cover [filter:saturate(0.78)_contrast(0.97)_brightness(0.97)]"
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(0deg, rgba(10,12,9,.55) 0%, rgba(10,12,9,.1) 45%, rgba(10,12,9,.35) 100%)",
          }}
        />

        <Nav />

        <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 text-center text-white">
          <h1 className="font-heading max-w-3xl text-[2.75rem] font-medium leading-[1.1] tracking-tight md:text-6xl">
            Bygg din drömuteplats eller ditt{" "}
            <span
              className="italic font-semibold"
              style={{ fontFamily: "var(--font-accent)" }}
            >
              drömuterum
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/85">
            Altaner, uterum, pergolor och markiser – designade och byggda som
            en genomtänkt Solmiljö för ditt hem.
          </p>
          <button
            className="mt-8 rounded-full px-7 py-3.5 text-sm font-medium text-white"
            style={{ backgroundColor: "var(--color-accent)" }}
          >
            Boka kostnadsfri rådgivning
          </button>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-white/20 px-10 py-4 text-xs uppercase tracking-wide text-white/70">
          <span>Hem</span>
          <span>/01</span>
        </div>
      </section>

      {/* Sortiment — the real 8-category grid from the live site */}
      <section className="px-10 py-24">
        <div className="mb-14 flex items-end justify-between">
          <div>
            <p className="mb-3 text-xs uppercase tracking-wide text-black/50">
              Produkter /02
            </p>
            <h2 className="font-heading text-4xl font-medium tracking-tight md:text-5xl">
              Solmiljö-sortimentet
            </h2>
            <p className="mt-4 max-w-md text-black/60">
              Produkter och tillval för att skapa din Solmiljö.
            </p>
          </div>
          <Link
            href="/produkter"
            className="hidden shrink-0 rounded-full border border-black/20 px-6 py-3 text-sm md:block"
          >
            Utforska hela sortimentet
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-black/10 md:grid-cols-4">
          {SORTIMENT.map((item) => (
            <Link
              key={item.kategori}
              href={item.href}
              className="flex aspect-square flex-col justify-between bg-[#f4f3ef] p-6 transition-colors hover:bg-white"
            >
              <p className="text-xs font-medium uppercase tracking-wide text-black/50">
                {item.kategori}
              </p>
              <p className="font-heading text-xl font-medium leading-snug">
                {item.rad1}
                <br />
                {item.rad2}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
