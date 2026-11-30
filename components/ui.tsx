import Link from "next/link";
import type { ReactNode } from "react";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1180px] px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sand">
      {children}
    </p>
  );
}

export function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" className="shrink-0">
      <path
        d="M3 8h10M9 4l4 4-4 4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PageHero({
  eyebrow,
  title,
  accent,
  lede,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  lede: string;
}) {
  return (
    <header className="border-b border-line pt-32 pb-14 sm:pt-36 sm:pb-16">
      <Container>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-[-0.04em] text-paper sm:text-6xl sm:leading-[0.95]">
          {title}{" "}
          {accent ? <span className="text-sand">{accent}</span> : null}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{lede}</p>
      </Container>
    </header>
  );
}

export function CtaBand({
  title,
  body,
}: {
  title: string;
  body: string;
}) {
  return (
    <section className="border-t border-line py-20">
      <Container className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-xl">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">{title}</h2>
          <p className="mt-4 text-muted">{body}</p>
        </div>
        <Link
          href="/contact#enquiry"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-sand px-6 text-sm font-semibold text-ink transition-colors hover:bg-paper"
        >
          Speak to us
          <Arrow />
        </Link>
      </Container>
    </section>
  );
}

export function ProductGrid({
  products,
}: {
  products: ReadonlyArray<{
    name: string;
    kind: string;
    grade: string;
    pack: string;
    image: string;
    alt: string;
    summary: string;
  }>;
}) {
  return (
    <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2">
      {products.map((product) => (
        <li key={product.name}>
          <div className="bg-[#e7e5e0]">
            <img
              src={product.image}
              alt={product.alt}
              className="aspect-[5/4] w-full object-contain p-4"
            />
          </div>
          <div className="mt-5 flex items-start justify-between gap-4">
            <h3 className="text-2xl font-semibold tracking-tight">{product.name}</h3>
            <span className="shrink-0 pt-1 text-xs font-semibold uppercase tracking-[0.14em] text-sand">
              {product.grade}
            </span>
          </div>
          <p className="mt-1 text-sm text-muted">
            {product.kind} · {product.pack}
          </p>
          <p className="mt-3 leading-relaxed text-paper">{product.summary}</p>
        </li>
      ))}
    </ul>
  );
}
