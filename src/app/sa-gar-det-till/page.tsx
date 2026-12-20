import Nav from "@/components/Nav";

// Real process copy pulled from the live homepage (solmiljo.se/, "Så går
// det till" section), 2026-12-20 — not invented.
const STEPS = [
  {
    nr: "01",
    title: "Design utifrån dina önskemål",
    text: "Tillsammans med en lokal Solmiljödesigner tar vi fram en lösning som passar ditt hem, dina behov och din budget.",
  },
  {
    nr: "02",
    title: "Offert med fast pris",
    text: "När lösningen är klar får du en tydlig offert med fast pris. Det ska kännas rätt innan vi går vidare.",
  },
  {
    nr: "03",
    title: "Planering med tydlig tidsplan",
    text: "När du känner dig nöjd med lösningen planerar vi installationen. Vi går igenom tidsplan och praktiska detaljer.",
  },
  {
    nr: "04",
    title: "Installation utan krångel",
    text: "Vi tar helhetsansvaret för projektet – från bygglov och beställningar till installation och färdigställande. Du behöver inte samordna olika leverantörer eller hantverkare.",
  },
  {
    nr: "05",
    title: "Slutcheck och garanti",
    text: "När allt är klart går vi tillsammans igenom resultatet och säkerställer att du är nöjd. Du får garanti på både produkter och utförande.",
  },
];

export default function SaGarDetTillPage() {
  return (
    <main className="flex min-h-screen flex-col bg-[#f4f3ef] text-black">
      <div className="bg-[#14201a]">
        <Nav />
        <div className="px-10 pb-20 pt-6 text-white">
          <p className="mb-4 text-xs uppercase tracking-wide text-white/60">
            Process
          </p>
          <h1 className="font-heading max-w-2xl text-4xl font-medium leading-tight tracking-tight md:text-5xl">
            Enkelt – från idé till färdig{" "}
            <span
              className="italic font-semibold"
              style={{ fontFamily: "var(--font-accent)" }}
            >
              Solmiljö
            </span>
          </h1>
        </div>
      </div>

      <section className="px-10 py-20">
        <div className="grid gap-px overflow-hidden rounded-2xl bg-black/10 md:grid-cols-5">
          {STEPS.map((step) => (
            <div key={step.nr} className="flex flex-col gap-4 bg-[#f4f3ef] p-7">
              <p className="text-xs uppercase tracking-wide text-black/40">
                Steg /{step.nr}
              </p>
              <h2 className="font-heading text-lg font-medium leading-snug">
                {step.title}
              </h2>
              <p className="text-sm text-black/60">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col items-center gap-6 px-10 py-24 text-center">
        <h2 className="font-heading max-w-xl text-3xl font-medium tracking-tight md:text-4xl">
          Boka en kostnadsfri rådgivning med din lokala Solmiljörådgivare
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
