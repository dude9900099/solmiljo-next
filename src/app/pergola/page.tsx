import ProductHero from "@/components/ProductHero";

export default function PergolaPage() {
  return (
    <main className="flex min-h-screen flex-col bg-[#f4f3ef]">
      <ProductHero
        image="/images/hero-pergola.webp"
        alt="Svart limträpergola med ljusslinga på trädäck i skymning"
        eyebrow="Produkter"
        headline={
          <>
            Pergola med tak,
            <br />
            byggd för ditt
          </>
        }
        emphasis="hem"
        subtext="Skuggan faller mjukt genom spjälorna, eller regnet stoppas av ett tätt glastak – du väljer vilken känsla och funktion din pergola ska ge."
        card={{
          label: "Exempelbygge",
          title: "Pergola med glastak",
          location: "Västra Götaland",
        }}
        sectionIndex="/01"
      />
    </main>
  );
}
