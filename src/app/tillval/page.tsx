import ProductHero from "@/components/ProductHero";

export default function TillvalPage() {
  return (
    <main className="flex min-h-screen flex-col bg-[#f4f3ef]">
      <ProductHero
        image="/images/hero-tillval.webp"
        alt="Uteplats med markis och belysning i kvällsljus"
        eyebrow="Produkter"
        headline={
          <>
            Tillval för din uteplats –
            <br />
            markiser, vindskydd, räcken
          </>
        }
        emphasis="och belysning"
        subtext="De sista detaljerna som ger uteplatsen det lilla extra – skugga en solig eftermiddag, lä en blåsig kväll, och mjukt ljus när mörkret faller."
        card={{
          label: "Exempelbygge",
          title: "Markis och belysning",
          location: "Dalarna",
        }}
        sectionIndex="/05"
      />
    </main>
  );
}
