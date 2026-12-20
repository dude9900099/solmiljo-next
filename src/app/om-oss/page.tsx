import Nav from "@/components/Nav";

// Content pulled directly from the live but noindexed/unlinked "Om oss (ny)"
// (solmiljo.se/om-oss-ny/) and "Vårt team" (solmiljo.se/om-oss-ny/vart-team/)
// pages, per Addee's instruction (2026-12-20) to rebuild Om oss from the
// hidden pages rather than the old live "Om oss". Not invented.
const VARDEN = [
  {
    title: "Kundnöjdhet först",
    text: "Vi är inte klara förrän du är nöjd. Vi finns här för dig som husägare och ställer höga krav på oss själva för att alltid leverera bästa möjliga lösning och upplevelse.",
  },
  {
    title: "Ärlighet och öppenhet",
    text: "Vi tror på raka besked, tydliga förväntningar och att hålla vad vi lovar. Hos oss ska du alltid veta vad du kan förvänta dig.",
  },
  {
    title: "Noggrannhet i varje detalj",
    text: "Från sortiment till färdigt resultat. Vi tror att det är de små detaljerna som skapar helheten – och på att göra rätt, även när ingen ser.",
  },
  {
    title: "Trygghet och garanti",
    text: "Vi arbetar med tydliga processer och lämnar garanti på våra lösningar så att du kan känna dig trygg både vid överlämningen och långt därefter.",
  },
  {
    title: "Alltid lite bättre",
    text: "Vi tror att det mesta kan göras lite smartare och enklare. Därför lyssnar vi, lär oss och utvecklar ständigt både våra lösningar och vårt sätt att arbeta, med kunden i fokus.",
  },
];

const TEAM = [
  {
    name: "Marcus Weilund",
    role: "Utvecklare & VD för Dala Metallpartier",
    text: "Ansvarar för utvecklingen av Solmiljös koncept och erbjudande. Som VD för systerbolaget Dala Metallpartier kombinerar han erfarenhet av tillverkning och teknik med ett starkt kundfokus. Hans mål är att skapa smarta, prisvärda lösningar som gör husägarnas idéer till verklighet.",
  },
];

export default function OmOssPage() {
  return (
    <main className="flex min-h-screen flex-col bg-[#f4f3ef] text-black">
      <div className="bg-[#14201a]">
        <Nav />
        <div className="px-10 pb-20 pt-6 text-white">
          <p className="mb-4 text-xs uppercase tracking-wide text-white/60">
            Om Solmiljö
          </p>
          <h1 className="font-heading max-w-2xl text-4xl font-medium leading-tight tracking-tight md:text-5xl">
            En enklare väg till ditt uterum och din{" "}
            <span
              className="italic font-semibold"
              style={{ fontFamily: "var(--font-accent)" }}
            >
              uteplats
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/80">
            Vi tror att varje hem förtjänar sin egen lösning. Därför bygger vi
            efter dina behov, med svenskt hantverk och kvalitet som håller –
            och tar över projekt- och kvalitetsansvaret, så att du kan luta
            dig tillbaka.
          </p>
          <div className="mt-8 flex gap-3">
            <button className="rounded-full border border-white/60 px-6 py-3 text-sm">
              Utforska våra lösningar
            </button>
            <button
              className="rounded-full px-6 py-3 text-sm font-medium text-white"
              style={{ backgroundColor: "var(--color-accent)" }}
            >
              Boka rådgivning
            </button>
          </div>
        </div>
      </div>

      {/* Story */}
      <section className="px-10 py-20">
        <p className="mb-3 text-xs uppercase tracking-wide text-black/50">
          Vår story /02
        </p>
        <div className="grid gap-10 md:grid-cols-2">
          <h2 className="font-heading text-3xl font-medium leading-snug tracking-tight md:text-4xl">
            Solmiljö grundades för att göra det enklare att förverkliga sin
            drömuteplats.
          </h2>
          <div className="space-y-4 text-black/70">
            <p>
              Idag hamnar ofta ett stort ansvar på husägaren själv: att hitta
              rätt design och teknisk lösning, välja leverantörer, samordna
              hantverkare och säkerställa kvaliteten, ofta utan att veta
              slutkostnaden. Det ville vi ändra på.
            </p>
            <p>
              Därför tar vi hand om hela resan, från första idé till färdig
              installation och garanti, med tydlighet kring kostnaderna längs
              vägen.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl bg-black/5 p-8">
            <p className="mb-2 text-xs uppercase tracking-wide text-black/50">
              Vision
            </p>
            <p className="font-heading text-lg">
              Svenska husägarens förstahandsval för uterum och uteplatser – ett
              förtroende vi förtjänar genom personligt bemötande, genuint
              hantverk och hög kvalitet.
            </p>
          </div>
          <div className="rounded-2xl bg-black/5 p-8">
            <p className="mb-2 text-xs uppercase tracking-wide text-black/50">
              Mission
            </p>
            <p className="font-heading text-lg">
              Att skapa den bästa möjliga lösningen för varje hem – en
              investering som höjer både hemmet och vardagen, och håller år
              efter år.
            </p>
          </div>
        </div>
      </section>

      {/* Värderingar */}
      <section className="bg-[#14201a] px-10 py-20 text-white">
        <p className="mb-3 text-xs uppercase tracking-wide text-white/50">
          Det här står vi för /03
        </p>
        <div className="grid gap-px overflow-hidden rounded-2xl bg-white/10 md:grid-cols-3">
          {VARDEN.map((v) => (
            <div key={v.title} className="bg-[#14201a] p-8">
              <h3 className="font-heading mb-3 text-xl font-medium">
                {v.title}
              </h3>
              <p className="text-sm text-white/70">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Vårt team */}
      <section className="px-10 py-20">
        <p className="mb-3 text-xs uppercase tracking-wide text-black/50">
          Vårt team /04
        </p>
        <h2 className="font-heading mb-10 text-3xl font-medium tracking-tight md:text-4xl">
          Lär känna vårt team
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {TEAM.map((p) => (
            <div key={p.name} className="rounded-2xl bg-black/5 p-8">
              <p className="font-heading text-xl font-semibold">{p.name}</p>
              <p className="mb-4 text-sm text-black/50">{p.role}</p>
              <p className="text-black/70">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col items-center gap-6 px-10 py-24 text-center">
        <h2 className="font-heading max-w-xl text-3xl font-medium tracking-tight md:text-4xl">
          Redo att förverkliga din dröm?
        </h2>
        <button
          className="rounded-full px-7 py-3.5 text-sm font-medium text-white"
          style={{ backgroundColor: "var(--color-accent)" }}
        >
          Boka rådgivning
        </button>
      </section>
    </main>
  );
}
