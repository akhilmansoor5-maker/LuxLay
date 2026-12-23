import type { Metadata } from "next";
import { CtaBand, Container, PageHero, ProductGrid } from "@/components/ui";
import { kerakollProducts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Kerakoll",
  description:
    "LUXLAY is an authorised distributor of Kerakoll tile adhesives, gel adhesives, epoxy grout and screed binders in Kerala.",
};

export default function KerakollPage() {
  return (
    <>
      <PageHero
        eyebrow="Authorised distributor"
        title="Kerakoll,"
        accent="the premium system."
        lede="Kerakoll is the international range we specify when the tile, the stone or the exposure asks for a higher-performance adhesive, grout or screed binder."
      />
      <section className="py-16">
        <Container>
          <div className="mb-10 flex flex-col gap-6 border border-line p-6 sm:flex-row sm:items-center">
            <img src="/brand/kerakoll.png" alt="Kerakoll, The GreenBuilding Company" className="h-16 w-auto bg-black px-3" />
            <p className="max-w-2xl text-muted">
              These are products we supply and can show. The Kerakoll range is wider. Most grades are in stock at our warehouses, and any grade can be ordered.
            </p>
          </div>
          <ProductGrid products={kerakollProducts} />
        </Container>
      </section>
      <CtaBand
        title="Need a Kerakoll grade for a slab or a pool?"
        body="Send the format and the area. We will confirm the class and the stock."
      />
    </>
  );
}
