import Nav from "@/components/Nav";

// Placeholder — the real live page (solmiljo.se/boka-kostnadsfri-radgivning/)
// has a lead form (Fluent Forms) that needs a real backend (Resend/Postmark)
// before this can go live for real. Not built yet; flagged to Addee.
export default function BokaRadgivningPage() {
  return (
    <main className="flex min-h-screen flex-col bg-[#f4f3ef] text-black">
      <div className="bg-[#14201a]">
        <Nav />
      </div>
      <section className="flex flex-1 flex-col items-center justify-center gap-6 px-10 py-24 text-center">
        <p className="text-xs uppercase tracking-wide text-black/50">
          Boka rådgivning
        </p>
        <h1 className="font-heading max-w-xl text-4xl font-medium tracking-tight">
          Ring och prata med oss
        </h1>
        <a href="tel:0243213184" className="font-heading text-2xl">
          0243-213184
        </a>
        <p className="max-w-md text-black/60">
          Formuläret för att boka rådgivning direkt på sidan är inte byggt
          än – det kräver en riktig mejl-backend (t.ex. Resend) istället för
          Fluent Forms som används på den gamla sidan.
        </p>
      </section>
    </main>
  );
}
