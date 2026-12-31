import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BookButtons } from "@/components/Contact";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <p className="font-serif text-7xl font-semibold text-brand">404</p>
        <h1 className="mt-4 font-serif text-3xl font-semibold sm:text-4xl">This page could not be found</h1>
        <p className="mt-4 text-ink-soft">The link may be old or mistyped. You can go back to the home page, choose a service below, or book an appointment directly.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="rounded-full border border-ink/15 bg-card px-6 py-3 font-medium hover:border-brand hover:text-brand">
            Go to home page
          </Link>
          <BookButtons className="contents" />
        </div>
        <ul className="mt-12 flex flex-wrap justify-center gap-2">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className="block rounded-full border border-line bg-card px-4 py-2 text-sm hover:border-brand hover:text-brand">
                {s.name}
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  );
}
