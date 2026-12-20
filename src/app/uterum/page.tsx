import ProductHero from "@/components/ProductHero";

export default function UterumPage() {
  return (
    <main className="flex min-h-screen flex-col bg-[#f4f3ef]">
      <ProductHero
        image="/images/hero-uterum.webp"
        alt="Uterum med glastak i kvällsljus"
        eyebrow="Produkter"
        headline={
          <>
            Uterum byggt
            <br />
            för ditt
          </>
        }
        emphasis="hem"
        subtext="Ett nytt rum hemma – från ett enkelt sommarrum till ett helisolerat uterum du kan använda året runt."
        card={{
          label: "Exempelbygge",
          title: "Uterum med glastak",
          location: "Dalarna",
        }}
        sectionIndex="/02"
      />
    </main>
  );
}
