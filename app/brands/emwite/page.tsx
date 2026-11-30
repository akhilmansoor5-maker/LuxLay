import type { Metadata } from "next";
import { CtaBand, Container, Eyebrow, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Emwite",
  description:
    "LUXLAY is an authorised distributor of Emwite tile adhesives for floors, walls, interiors and exteriors across Kerala.",
};

const uses = [
  { title: "Floors and walls", body: "Ceramic, vitrified and natural stone, inside and outside." },
  { title: "Wet rooms", body: "Bathrooms, kitchens and other areas where the bed has to tolerate moisture." },
  { title: "Everyday projects", body: "Homes, offices and institutional work that needs a dependable cementitious adhesive." },
  { title: "Vertical fixing", body: "Slip-resistant grades for wall tiles, so the tile stays where it was set." },
];

export default function EmwitePage() {
  return (
    <>
      <PageHero
        eyebrow="Authorised distributor"
        title="Emwite,"
        accent="quality Indian adhesives."
        lede="Emwite is the Indian tile-adhesive line we carry for projects that need a strong, workable cementitious bed. It sits next to Kerakoll and Livora, and we choose it when the specification and the budget point there."
      />
      <section className="py-20">
        <Container>
          <Eyebrow>Where Emwite is used</Eyebrow>
          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            {uses.map((use, index) => (
              <article key={use.title} className="border-t border-line pt-5">
                <p className="text-xs font-semibold text-sand">{String(index + 1).padStart(2, "0")}</p>
                <h2 className="mt-3 text-2xl font-semibold">{use.title}</h2>
                <p className="mt-2 text-muted">{use.body}</p>
              </article>
            ))}
          </div>
          <p className="mt-12 max-w-3xl leading-relaxed text-muted">
            Emwite adhesives are polymer-modified for bond, workability and open time. LUXLAY still checks tile type, tile size, wet or dry area and budget before naming Emwite, Livora or Kerakoll.
          </p>
        </Container>
      </section>
      <CtaBand
        title="Ask whether this site should be Emwite."
        body="If a premium imported grade is more than the work needs, we will say so."
      />
    </>
  );
}
