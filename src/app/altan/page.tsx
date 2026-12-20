import ProductHero from "@/components/ProductHero";

export default function AltanPage() {
  return (
    <main className="flex min-h-screen flex-col bg-[#f4f3ef]">
      <ProductHero
        image="/images/hero-altan.webp"
        alt="Altan i trä med utemöbler i kvällsljus"
        eyebrow="Produkter"
        headline={
          <>
            Altan i trä eller komposit,
            <br />
            anpassad för ditt
          </>
        }
        emphasis="hem"
        subtext="Varm trätrall under bara fötter en morgon, eller slitstark komposit som klarar år efter år utan underhåll – altanen byggs efter känslan ni vill ha."
        card={{
          label: "Exempelbygge",
          title: "Altan i trä",
          location: "Gävleborg",
        }}
        sectionIndex="/03"
      />
    </main>
  );
}
