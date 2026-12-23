import Link from "next/link";
import { EnquiryForm } from "@/components/EnquiryForm";
import { GradeBoard } from "@/components/GradeBoard";
import { ProjectLedger } from "@/components/ProjectLedger";
import { Arrow, Container, Eyebrow } from "@/components/ui";
import {
  audience,
  brandLinks,
  contacts,
  districts,
  epoxyFeatures,
  epoxyUses,
  warehouses,
  marquee,
  method,
  principles,
  services,
  site,
  waterproofAreas,
  whatsappHref,
} from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <section className="relative min-h-[100svh] pt-28">
        <Container className="grid items-end gap-12 pb-12 lg:min-h-[100svh] lg:grid-cols-12 lg:pb-16">
          <div className="lg:col-span-7">
            <Eyebrow>Manjeri · Kottakkal · Calicut</Eyebrow>
            <h1 className="mt-6 text-[14vw] font-semibold leading-[0.86] tracking-[-0.045em] text-paper sm:text-7xl lg:text-[6.4rem]">
              Where fine
              <br />
              surfaces
              <br />
              <span className="text-sand">begin.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              Tile adhesives, waterproofing and construction chemicals, with the technical guidance to use them right.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact#enquiry"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-sand px-6 text-sm font-semibold text-ink hover:bg-paper"
              >
                Speak to us
                <Arrow />
              </Link>
              <Link
                href="/#range"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line px-6 text-sm font-semibold hover:border-sand"
              >
                See the grades
                <Arrow />
              </Link>
            </div>
          </div>
          <figure className="lg:col-span-5">
            <div className="bg-[#e7e5e0]">
              <img
                src="/products/h40.jpg"
                alt="Kerakoll H40 Gel adhesive in white and grey, supplied by LUXLAY"
                className="aspect-[5/4] w-full object-contain p-4"
              />
            </div>
            <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-sm">
              <span>Kerakoll H40 Gel</span>
              <span className="text-muted">Large-format stone and tile</span>
            </figcaption>
          </figure>
        </Container>
        <Container>
          <dl className="grid grid-cols-2 gap-6 border-t border-line py-8 sm:grid-cols-4">
            <div>
              <dt className="text-3xl font-semibold tracking-tight">3</dt>
              <dd className="mt-1 text-sm text-muted">Warehouses, in {warehouses.join(", ")}</dd>
            </div>
            <div>
              <dt className="text-3xl font-semibold tracking-tight">700+</dt>
              <dd className="mt-1 text-sm text-muted">Customers supplied</dd>
            </div>
            <div>
              <dt className="text-3xl font-semibold tracking-tight">50,000+</dt>
              <dd className="mt-1 text-sm text-muted">Sq ft in our largest projects</dd>
            </div>
            <div>
              <dt className="text-3xl font-semibold tracking-tight">Kerala</dt>
              <dd className="mt-1 text-sm text-muted">Delivery across the state</dd>
            </div>
          </dl>
        </Container>
      </section>

      <div className="overflow-hidden border-y border-line">
        <div className="marquee-track flex w-max items-center gap-10 py-4">
          {[...marquee, ...marquee].map((item, index) => (
            <span key={`${item}-${index}`} className="text-sm font-semibold uppercase tracking-[0.18em] text-muted">
              {item}
              <span className="ml-10 text-sand" aria-hidden="true">
                /
              </span>
            </span>
          ))}
        </div>
      </div>

      <section id="who" className="scroll-mt-24 py-24">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow>01 — Who we are</Eyebrow>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-6xl sm:leading-[0.95]">
              A technical partner for premium construction.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pt-10">
            <p className="text-lg leading-relaxed">
              LUXLAY supplies tile adhesives, waterproofing chemicals and construction chemicals, and provides waterproofing services.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              In nearly five years, the approach has not changed. It begins before the first tile is laid: understand the project, match the right system, and stand behind that choice on site.
            </p>
          </div>
        </Container>
        <Container className="mt-16 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((item, index) => (
            <article key={item.title} className="bg-ink p-6">
              <p className="text-xs font-semibold tracking-[0.16em] text-sand">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-4 text-xl font-semibold tracking-tight">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
            </article>
          ))}
        </Container>
        <Container className="mt-12">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sand">Whom we serve</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {audience.map((person, index) => (
              <li key={person} className="flex min-h-12 items-center gap-4 border-b border-line">
                <span className="text-xs font-semibold text-sand">{String(index + 1).padStart(2, "0")}</span>
                <span className="font-semibold tracking-tight">{person}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-2xl text-muted">
            The focus is premium residential and large projects. Every customer receives the same technical care.
          </p>
        </Container>
      </section>

      <section id="services" className="scroll-mt-24 border-t border-line py-24">
        <Container>
          <Eyebrow>02 — What we do</Eyebrow>
          <h2 className="mt-4 max-w-3xl text-4xl font-semibold tracking-[-0.04em] sm:text-6xl sm:leading-[0.95]">
            Everything a surface needs, from one accountable source.
          </h2>
          <div className="mt-12 border-t border-line">
            {services.map((service) => (
              <article key={service.num} className="grid gap-4 border-b border-line py-8 md:grid-cols-12">
                <p className="text-sm font-semibold text-sand md:col-span-1">{service.num}</p>
                <h3 className="text-2xl font-semibold tracking-tight md:col-span-4">{service.title}</h3>
                <div className="md:col-span-7">
                  <p className="leading-relaxed text-muted">{service.body}</p>
                  <Link href={service.href} className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:text-sand">
                    Read this system
                    <Arrow />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section id="brands" className="scroll-mt-24 border-t border-line py-24">
        <Container>
          <Eyebrow>03 — Brands</Eyebrow>
          <h2 className="mt-4 max-w-3xl text-4xl font-semibold tracking-[-0.04em] sm:text-6xl sm:leading-[0.95]">
            From international premium systems to quality Indian value.
          </h2>
          <p className="mt-6 max-w-2xl text-lg text-muted">
            We recommend by need. The brand we name is the one that fits the project.
          </p>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2">
            {brandLinks.map((brand) => (
              <li key={brand.href}>
                <Link
                  href={brand.href}
                  className="flex min-h-36 flex-col justify-between border border-line p-6 transition-colors hover:border-sand"
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-sand">{brand.role}</span>
                  <span className="mt-8 flex items-center justify-between text-3xl font-semibold tracking-tight">
                    {brand.label}
                    <Arrow />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="range" className="scroll-mt-24 border-t border-line py-24">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>04 — Technical range</Eyebrow>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
              A complete range for tile and stone.
            </h2>
            <p className="mt-4 text-muted">
              From a small ceramic tile to a large-format marble slab, we specify the adhesive or chemical, and we keep the grades that sites ask for.
            </p>
            <Link href="/adhesives" className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:text-sand">
              Tile adhesives
              <Arrow />
            </Link>
          </div>
          <div className="lg:col-span-8">
            <GradeBoard />
          </div>
        </Container>
      </section>

      <section className="border-t border-line py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>Epoxy and grout</Eyebrow>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
              Premium joint finishing, built to last.
            </h2>
            <p className="mt-4 text-muted">
              Specialised tile epoxy and epoxy grout for residential, commercial and high-performance work, where stain resistance, durability, hygiene and joint finish matter most.
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {epoxyFeatures.map((feature) => (
                <li key={feature} className="border-t border-line pt-3 text-sm">
                  {feature}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted">{epoxyUses.join(" · ")}</p>
            <p className="mt-3 text-sm text-muted">Supplied for hospitals in Kottakkal and Pandikkad. Brands: Kerakoll, Livora, Emwite.</p>
            <Link href="/epoxy" className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:text-sand">
              Epoxy and grout
              <Arrow />
            </Link>
          </div>
          <div className="bg-[#e7e5e0]">
            <img
              src="/products/fugalite.jpg"
              alt="Kerakoll Fugalite Color epoxy grout in two shades"
              className="aspect-[5/4] w-full object-contain p-6"
            />
          </div>
        </Container>
      </section>

      <section className="border-t border-line py-24">
        <Container>
          <Eyebrow>Marble and stone</Eyebrow>
          <h2 className="mt-4 max-w-3xl text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
            Specialist support for Italian and imported marble.
          </h2>
          <p className="mt-4 max-w-2xl text-muted">
            Premium stone leaves little room for error. We recommend the adhesive by stone type, slab size and area, and we visit the site to guide the team laying it.
          </p>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <article>
              <h3 className="text-xl font-semibold">Selected for the stone</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Adhesive recommended for the marble, the slab size and the area. For large slabs, C2 grade with S1 characteristic.
              </p>
            </article>
            <article>
              <h3 className="text-xl font-semibold">Guided on site</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Personal site visits, so questions are settled with the laying team before they become problems.
              </p>
            </article>
            <article>
              <h3 className="text-xl font-semibold">Ready when you are</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Stock held in three warehouses, ready when the site needs it.
              </p>
            </article>
          </div>
          <p className="mt-10 max-w-3xl text-muted">
            Projects with Italian marble flooring include a four-star hotel near Calicut Airport and a luxury apartment in Kochi.
          </p>
          <Link href="/marble" className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:text-sand">
            Marble and stone
            <Arrow />
          </Link>
        </Container>
      </section>

      <section className="border-t border-line py-24">
        <Container>
          <Eyebrow>05 — Waterproofing</Eyebrow>
          <h2 className="mt-4 max-w-3xl text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
            Waterproofing that starts with diagnosis.
          </h2>
          <p className="mt-4 max-w-2xl text-muted">
            Water leakage is more than a surface problem. The right system depends on the source of ingress, the substrate, structural movement, drainage and exposure.
          </p>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {waterproofAreas.map((area) => (
              <article key={area.title} className="border-t border-line pt-5">
                <h3 className="text-xl font-semibold">{area.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{area.body}</p>
              </article>
            ))}
          </div>
          <Link href="/waterproofing" className="mt-10 inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:text-sand">
            Waterproofing method
            <Arrow />
          </Link>
        </Container>
      </section>

      <section id="projects" className="scroll-mt-24 border-t border-line py-24">
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow>06 — Projects</Eyebrow>
              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">
                From homes to 50,000+ sq ft sites.
              </h2>
            </div>
            <p className="max-w-sm text-sm text-muted">
              The method stays the same: the right system, chosen early and supported on site.
            </p>
          </div>
          <div className="mt-12">
            <ProjectLedger />
          </div>
        </Container>
      </section>

      <section className="border-t border-line py-24">
        <Container>
          <Eyebrow>07 — How we work</Eyebrow>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">
            From the first question to the final tile.
          </h2>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {method.map((step, index) => (
              <li key={step.title}>
                <p className="text-xs font-semibold tracking-[0.16em] text-sand">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 text-2xl font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section id="contact" className="scroll-mt-24 border-t border-line py-24">
        <Container className="grid gap-14 lg:grid-cols-2">
          <div>
            <Eyebrow>08 — Contact</Eyebrow>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
              Speak to us before you choose the adhesive.
            </h2>
            <p className="mt-4 text-muted">We will guide you, and visit your site.</p>
            <ul className="mt-8 space-y-5">
              {contacts.map((person) => (
                <li key={person.name}>
                  <p className="text-sm font-semibold uppercase tracking-[0.14em] text-sand">{person.name}</p>
                  <a className="mt-1 block text-2xl font-semibold tracking-tight hover:text-sand" href={`tel:${person.tel}`}>
                    {person.phone}
                  </a>
                  <a className="text-sm hover:text-sand" href={whatsappHref(`Hello ${person.name}, I would like to talk about a project.`, person.whatsapp)}>
                    WhatsApp
                  </a>
                </li>
              ))}
            </ul>
            <a className="mt-6 block hover:text-sand" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <a className="mt-2 block hover:text-sand" href={site.instagram}>
              {site.instagramHandle}
            </a>
            <p className="mt-8 text-sm text-muted">
              Supplied across {districts.join(", ")} and more.
            </p>
          </div>
          <EnquiryForm />
        </Container>
      </section>
    </>
  );
}
