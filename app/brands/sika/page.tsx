import type { Metadata } from "next";
import { CtaBand, Container, Eyebrow, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Sika",
  description:
    "LUXLAY is a dealer for Sika, supplying flooring and construction-chemical systems for industrial and decorative floors in Kerala.",
};

const floors = [
  {
    title: "Industrial floors",
    body: "Seamless systems for manufacturing, warehouses and other floors that take load, chemicals and constant traffic.",
  },
  {
    title: "Decorative floors",
    body: "Floors for commercial, institutional and residential buildings, where the finish is part of the room.",
  },
  {
    title: "A system, not a single coat",
    body: "Sika flooring is built in layers. LUXLAY helps match the build-up to the use of the room, then supplies the products as a dealer.",
  },
  {
    title: "Support on the job",
    body: "The useful part is the specification before application, and someone to call while the floor is going down.",
  },
];

export default function SikaPage() {
  return (
    <>
      <PageHero
        eyebrow="Dealer"
        title="Sika flooring"
        accent="and construction systems."
        lede="LUXLAY deals in Sika and uses Sika products on projects. The relationship is a dealership. We supply the system that fits the floor, and we say so plainly."
      />
      <section className="py-20">
        <Container>
          <Eyebrow>Flooring</Eyebrow>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {floors.map((floor) => (
              <article key={floor.title} className="border-t border-line pt-5">
                <h2 className="text-2xl font-semibold">{floor.title}</h2>
                <p className="mt-3 leading-relaxed text-muted">{floor.body}</p>
              </article>
            ))}
          </div>
          <p className="mt-12 max-w-3xl leading-relaxed text-muted">
            Sika’s flooring technologies include epoxy, polyurethane and cementitious systems, for both industrial and decorative work. Tell us the room and the duty. We will confirm which Sika system we can supply for it.
          </p>
        </Container>
      </section>
      <CtaBand
        title="Describe the floor."
        body="Use, area and whether it is new or a refurbishment. We will come back with the Sika system that fits."
      />
    </>
  );
}
