import ProductHero from "@/components/ProductHero";

export default function GlaspartierPage() {
  return (
    <main className="flex min-h-screen flex-col bg-[#f4f3ef]">
      <ProductHero
        image="/images/hero-glaspartier.webp"
        alt="Vikbara glaspartier mot uterum i kvällsljus"
        eyebrow="Produkter"
        headline={
          <>
            Glaspartier – skjutdörrar,
            <br />
            vikdörrar, slagdörrar och
          </>
        }
        emphasis="fasta partier"
        subtext="Skjut undan glasväggen en sommarkväll, vik ihop den helt för fest, eller låt ett fast glasparti släppa in ljuset – du väljer hur öppet uterummet eller hemmet ska vara."
        card={{
          label: "Exempelbygge",
          title: "Vikbara glaspartier",
          location: "Dalarna",
        }}
        sectionIndex="/04"
      />
    </main>
  );
}
