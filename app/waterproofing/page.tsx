import type { Metadata } from "next";
import { CtaBand, Container, Eyebrow, PageHero } from "@/components/ui";
import { waterproofAreas, waterproofSteps } from "@/lib/content";

export const metadata: Metadata = {
  title: "Waterproofing",
  description:
    "Waterproofing chemicals and application for terraces, bathrooms, tanks and basements across Kerala, starting with a site diagnosis.",
};

export default function WaterproofingPage() {
  return (
    <>
      <PageHero
        eyebrow="What we do"
        title="Waterproofing that starts with"
        accent="diagnosis."
        lede="The right system depends on the source of ingress, the substrate, structural movement, drainage and exposure. LUXLAY selects it, then stays with the application."
      />
      <section className="py-20">
        <Container>
          <Eyebrow>Where we protect</Eyebrow>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {waterproofAreas.map((area, index) => (
              <article key={area.title} className="border-t border-line pt-5">
                <p className="text-xs font-semibold text-sand">{String(index + 1).padStart(2, "0")}</p>
                <h2 className="mt-3 text-2xl font-semibold">{area.title}</h2>
                <p className="mt-3 leading-relaxed text-muted">{area.body}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section className="border-t border-line py-20">
        <Container>
          <Eyebrow>Our method</Eyebrow>
          <ol className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {waterproofSteps.map((step, index) => (
              <li key={step.title}>
                <p className="text-xs font-semibold tracking-[0.16em] text-sand">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-3 text-xl font-semibold">{step.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>
      <section id="services" className="scroll-mt-28 border-t border-line py-20">
        <Container className="max-w-3xl">
          <Eyebrow>Waterproofing services</Eyebrow>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em]">
            Product, inspection and application.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            LUXLAY selects the product, inspects the site, and arranges application by expert applicators we work with. The work covers terraces, bathrooms, sunken slabs, tanks, basements and related leakage.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            Systems are drawn from the brands we carry — Livora, Kerakoll, Emwite and, where the specification calls for it, Sika — and chosen for the structure, the exposure and the budget.
          </p>
        </Container>
      </section>
      <CtaBand
        title="Describe the leak, or the wet area."
        body="We will look at the source before naming a coating."
      />
    </>
  );
}
