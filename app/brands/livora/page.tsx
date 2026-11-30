import type { Metadata } from "next";
import { CtaBand, Container, Eyebrow, PageHero } from "@/components/ui";
import { livoraGrades, livoraLines } from "@/lib/content";

export const metadata: Metadata = {
  title: "Livora Chemicals",
  description:
    "Livora is LUXLAY’s own construction-chemicals brand: tile adhesives, waterproofing, epoxy and stone systems specified by grade.",
};

export default function LivoraPage() {
  return (
    <>
      <PageHero
        eyebrow="Our brand"
        title="Livora Chemicals."
        accent="Specified by LUXLAY."
        lede="Livora is LUXLAY’s own brand. It is built for the way tiles are laid now: dense vitrified tiles, large-format porcelain and natural stone, where a plain cement bed is no longer enough."
      />
      <section className="py-20">
        <Container>
          <Eyebrow>Adhesive grades</Eyebrow>
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {livoraGrades.map((grade) => (
              <article key={grade.name} className="border border-line p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sand">{grade.grade}</p>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight">{grade.name}</h2>
                <p className="mt-3 leading-relaxed text-muted">{grade.body}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section className="border-t border-line py-20">
        <Container>
          <Eyebrow>The wider range</Eyebrow>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {livoraLines.map((line) => (
              <article key={line.title} className="border-t border-line pt-5">
                <h2 className="text-2xl font-semibold">{line.title}</h2>
                <p className="mt-3 text-muted">{line.body}</p>
              </article>
            ))}
          </div>
          <p className="mt-10 max-w-3xl text-muted">
            Livora sits beside Kerakoll and Emwite. We still name the product that fits the project, including when that product is from another brand we carry.
          </p>
        </Container>
      </section>
      <CtaBand
        title="Ask which Livora grade belongs on this site."
        body="Tell us the tile, the size and whether the area is wet."
      />
    </>
  );
}
