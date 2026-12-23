import type { Metadata } from "next";
import { CtaBand, Container, Eyebrow, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Marble and stone",
  description:
    "Adhesive specification and site guidance for Italian and imported marble, including large slabs that need C2 grade with S1.",
};

const points = [
  {
    title: "Selected for the stone",
    body: "The adhesive is recommended for the marble, the slab size and the area. Large slabs are specified as C2 grade with S1 characteristic.",
  },
  {
    title: "Guided on site",
    body: "We visit the site so the laying team can settle questions before they become stains, hollow spots or a failed bond.",
  },
  {
    title: "Ready in three warehouses",
    body: "Stock in Manjeri, Kottakkal and Calicut, delivered when the slab is ready to go down.",
  },
];

export default function MarblePage() {
  return (
    <>
      <PageHero
        eyebrow="Our specialism"
        title="Italian and imported"
        accent="marble."
        lede="Premium stone leaves little room for error. LUXLAY recommends the adhesive by stone type, slab size and area, and stands with the team that lays it."
      />
      <section className="py-20">
        <Container className="grid gap-10 md:grid-cols-3">
          {points.map((point, index) => (
            <article key={point.title}>
              <p className="text-xs font-semibold text-sand">{String(index + 1).padStart(2, "0")}</p>
              <h2 className="mt-3 text-2xl font-semibold">{point.title}</h2>
              <p className="mt-3 leading-relaxed text-muted">{point.body}</p>
            </article>
          ))}
        </Container>
      </section>
      <section className="border-t border-line py-20">
        <Container>
          <Eyebrow>Work already laid</Eyebrow>
          <ul className="mt-8 border-t border-line">
            <li className="grid gap-2 border-b border-line py-6 md:grid-cols-3">
              <h2 className="text-xl font-semibold">Four-star hotel</h2>
              <p>Near Calicut Airport</p>
              <p className="text-muted">Italian marble flooring · 30,000+ sq ft</p>
            </li>
            <li className="grid gap-2 border-b border-line py-6 md:grid-cols-3">
              <h2 className="text-xl font-semibold">Luxury apartment</h2>
              <p>Kochi</p>
              <p className="text-muted">Italian marble flooring</p>
            </li>
          </ul>
          <p className="mt-8 max-w-2xl text-muted">
            The same care covers natural stone, engineered stone and large vitrified slabs. Livora’s stone line and Kerakoll gel adhesives are both part of the specification, chosen for the stone in front of us.
          </p>
        </Container>
      </section>
      <CtaBand
        title="Tell us the stone and the slab size."
        body="We will name the adhesive, and come to site when the laying starts."
      />
    </>
  );
}
