import type { Metadata } from "next";
import Link from "next/link";
import { GradeBoard } from "@/components/GradeBoard";
import { CtaBand, Container, Eyebrow, PageHero } from "@/components/ui";
import { brandLinks, chooseFactors, coverage } from "@/lib/content";

export const metadata: Metadata = {
  title: "Tile adhesives",
  description:
    "Tile adhesives for ceramic, vitrified, stone and large-format slabs, specified by grade and supplied from Manjeri, Kottakkal and Calicut.",
};

export default function AdhesivesPage() {
  return (
    <>
      <PageHero
        eyebrow="What we do"
        title="Tile adhesives for every"
        accent="format."
        lede="From a small ceramic tile to a large-format marble slab, LUXLAY matches the grade to the tile, the substrate, the area and the budget."
      />
      <section className="py-20">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <Eyebrow>What we cover</Eyebrow>
            <dl className="mt-6 space-y-5">
              {coverage.map((item) => (
                <div key={item.label} className="border-t border-line pt-4">
                  <dt className="text-sm font-semibold">{item.label}</dt>
                  <dd className="mt-1 text-muted">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <Eyebrow>How a grade is chosen</Eyebrow>
            <ul className="mt-6 grid grid-cols-2 gap-3">
              {chooseFactors.map((factor, index) => (
                <li key={factor} className="border border-line p-5">
                  <span className="text-xs font-semibold text-sand">{String(index + 1).padStart(2, "0")}</span>
                  <p className="mt-3 text-xl font-semibold">{factor}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-muted">
              For large slabs and large-format tiles we recommend C2 grade with S1 characteristic. Kerakoll, Emwite and Livora each have a place in that decision.
            </p>
          </div>
        </Container>
      </section>
      <section className="border-t border-line py-20">
        <Container>
          <Eyebrow>Grades</Eyebrow>
          <h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-[-0.03em]">
            Every grade of tile adhesive.
          </h2>
          <div className="mt-10">
            <GradeBoard />
          </div>
        </Container>
      </section>
      <section className="border-t border-line py-20">
        <Container>
          <Eyebrow>Where it comes from</Eyebrow>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {brandLinks
              .filter((brand) => brand.label !== "Sika")
              .map((brand) => (
                <li key={brand.href}>
                  <Link href={brand.href} className="block h-full border border-line p-6 hover:border-sand">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sand">{brand.role}</p>
                    <p className="mt-6 text-2xl font-semibold">{brand.label}</p>
                  </Link>
                </li>
              ))}
          </ul>
        </Container>
      </section>
      <section id="chemicals" className="scroll-mt-28 border-t border-line py-20">
        <Container className="max-w-3xl">
          <Eyebrow>Construction chemicals</Eyebrow>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em]">
            The rest of the site, from the same supplier.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Primers, screed binders, repair materials and the chemicals that sit beside the adhesive are supplied with the tile and waterproofing package. One accountable source covers the surface, instead of a different vendor for every bag.
          </p>
        </Container>
      </section>
      <CtaBand
        title="Tell us the tile and the area."
        body="We will name the grade before the material reaches site."
      />
    </>
  );
}
