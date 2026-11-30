import Link from "next/link";
import { Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-40">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sand">404</p>
      <h1 className="mt-4 text-5xl font-semibold tracking-tight">This page is not on the site.</h1>
      <Link href="/" className="mt-8 inline-flex min-h-11 items-center text-sand">
        Back to LUXLAY
      </Link>
    </Container>
  );
}
