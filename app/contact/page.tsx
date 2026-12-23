import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Container, PageHero } from "@/components/ui";
import { contacts, districts, warehouses, site, whatsappHref } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Call or WhatsApp LUXLAY in Kerala. Dhanish and Shameem. Warehouses in Manjeri, Kottakkal and Calicut.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Speak to us before you choose"
        accent="the system."
        lede="We will guide the adhesive and the waterproofing, and we will visit the site."
      />
      <section className="py-16">
        <Container className="grid gap-14 lg:grid-cols-2">
          <div>
            <ul className="space-y-8">
              {contacts.map((person) => (
                <li key={person.name} className="border-t border-line pt-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sand">{person.name}</p>
                  <a className="mt-2 block text-3xl font-semibold tracking-tight hover:text-sand" href={`tel:${person.tel}`}>
                    {person.phone}
                  </a>
                  <a
                    className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold hover:text-sand"
                    href={whatsappHref(`Hello ${person.name}, I would like to talk about a project.`, person.whatsapp)}
                  >
                    WhatsApp {person.name}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-8 border-t border-line pt-6">
              <a className="block hover:text-sand" href={`mailto:${site.email}`}>
                {site.email}
              </a>
              <a className="mt-2 block hover:text-sand" href={site.instagram}>
                Instagram {site.instagramHandle}
              </a>
            </div>
            <p className="mt-8 text-sm leading-relaxed text-muted">
              Warehouses in {warehouses.join(", ")}. Delivering across {districts.join(", ")} and the rest of Kerala.
            </p>
          </div>
          <EnquiryForm />
        </Container>
      </section>
    </>
  );
}
