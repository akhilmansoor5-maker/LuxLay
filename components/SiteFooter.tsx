import Link from "next/link";
import { brandLinks, contacts, districts, warehouses, site, systems, whatsappHref } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="border-t border-line pb-28 pt-16">
      <div className="mx-auto grid max-w-[1180px] gap-12 px-5 sm:px-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <img src="/brand/luxlay-wordmark.png" alt="LUXLAY" className="h-8 w-auto" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
            Tile adhesives, waterproofing and construction chemicals, with the technical guidance to use them right.
          </p>
          <p className="mt-4 text-sm text-muted">
            Warehouses in {warehouses.join(", ")}. Delivering across Kerala.
          </p>
        </div>
        <div className="md:col-span-3">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sand">Systems</p>
          <ul className="mt-4 space-y-2">
            {systems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm hover:text-sand">
                  {item.label}
                </Link>
              </li>
            ))}
            {brandLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm hover:text-sand">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-4">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sand">Talk to us</p>
          <ul className="mt-4 space-y-3">
            {contacts.map((person) => (
              <li key={person.name}>
                <p className="text-sm font-semibold">{person.name}</p>
                <a className="text-sm hover:text-sand" href={`tel:${person.tel}`}>
                  {person.phone}
                </a>
                <span className="text-muted"> · </span>
                <a
                  className="text-sm hover:text-sand"
                  href={whatsappHref(`Hello ${person.name}, I would like to talk about a project.`, person.whatsapp)}
                >
                  WhatsApp
                </a>
              </li>
            ))}
          </ul>
          <a className="mt-4 block text-sm hover:text-sand" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <a className="mt-2 block text-sm hover:text-sand" href={site.instagram}>
            {site.instagramHandle}
          </a>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-[1180px] flex-col gap-3 border-t border-line px-5 pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>© {new Date().getFullYear()} LUXLAY</p>
        <p>{districts.join(" · ")} and more</p>
      </div>
    </footer>
  );
}
