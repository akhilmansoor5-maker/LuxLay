import type { Metadata } from "next";
import { ProjectLedger } from "@/components/ProjectLedger";
import { CtaBand, Container, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Homes, apartments, hotels, institutions and specialist stone work supplied by LUXLAY across Kerala.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Selected work"
        title="Capability that scales,"
        accent="from homes to 50,000+ sq ft."
        lede="From a 1,000 sq ft home to a commercial centre, the method is the same: the right system, chosen early and supported on site."
      />
      <section className="py-16">
        <Container>
          <ProjectLedger />
        </Container>
      </section>
      <CtaBand
        title="Planning the next one?"
        body="Speak to us before the adhesive or the waterproofing is chosen."
      />
    </>
  );
}
