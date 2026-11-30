import type { Metadata } from "next";
import { CtaBand, Container, Eyebrow, PageHero, ProductGrid } from "@/components/ui";
import { epoxyFeatures, epoxyUses, kerakollProducts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Epoxy and grout",
  description:
    "Tile epoxy and epoxy grout for bathrooms, kitchens, pools and hospitals, supplied by LUXLAY from Kerakoll, Livora and Emwite.",
};

const shown = kerakollProducts.filter((product) =>
  ["Fugalite Color", "Fuga-Shock", "Superflex"].includes(product.name),
);

export default function EpoxyPage() {
  return (
    <>
      <PageHero
        eyebrow="Joint finishing"
        title="Epoxy and grout"
        accent="built to last."
        lede="Specialised tile epoxy and epoxy grout for residential, commercial and high-performance installations, where stain resistance, durability, hygiene and joint finish matter most."
      />
      <section className="py-20">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>What it gives you</Eyebrow>
            <ul className="mt-6 space-y-3">
              {epoxyFeatures.map((feature, index) => (
                <li key={feature} className="flex min-h-12 items-center gap-4 border-b border-line">
                  <span className="text-xs font-semibold text-sand">{String(index + 1).padStart(2, "0")}</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Eyebrow>Where it is used</Eyebrow>
            <ul className="mt-6 flex flex-wrap gap-2">
              {epoxyUses.map((use) => (
                <li key={use} className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm">
                  {use}
                </li>
              ))}
            </ul>
            <p className="mt-8 leading-relaxed text-muted">
              We select the grout from four things: tile type, joint requirements, exposure, and the project specification. Kerakoll, Livora and Emwite are the brands. Epoxy has been supplied for hospitals in Kottakkal and Pandikkad.
            </p>
          </div>
        </Container>
      </section>
      <section className="border-t border-line py-20">
        <Container>
          <Eyebrow>From the Kerakoll range</Eyebrow>
          <h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-[-0.03em]">
            Grout, cleaner, and a reactive adhesive.
          </h2>
          <div className="mt-12">
            <ProductGrid products={shown} />
          </div>
        </Container>
      </section>
      <CtaBand
        title="Send the joint width and the area."
        body="We will say whether a cementitious grout is enough, or the joint should be epoxy."
      />
    </>
  );
}
