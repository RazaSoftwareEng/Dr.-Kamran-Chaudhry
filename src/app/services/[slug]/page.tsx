import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BookButtons } from "@/components/Contact";
import { contact, profile, site } from "@/data/profile";
import { getService, services } from "@/data/services";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  const path = `/services/${s.slug}`;
  return {
    title: { absolute: s.metaTitle },
    description: s.metaDescription,
    keywords: s.keywords,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      title: s.metaTitle,
      description: s.metaDescription,
      siteName: profile.name,
      locale: site.locale,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: profile.name }],
    },
    twitter: { card: "summary_large_image", title: s.metaTitle, description: s.metaDescription, images: ["/opengraph-image"] },
  };
}

function Check() {
  return (
    <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="mt-1 shrink-0 text-brand">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const url = `${site.url}/services/${s.slug}`;
  const others = services.filter((o) => o.slug !== s.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": `${url}#webpage`,
        url,
        name: s.metaTitle,
        description: s.metaDescription,
        inLanguage: "en",
        isPartOf: { "@id": `${site.url}/#website` },
        about: s.procedures.map((p) => ({ "@type": "MedicalProcedure", name: p })),
        mentions: s.conditions.map((c) => ({ "@type": "MedicalCondition", name: c })),
        reviewedBy: { "@id": `${site.url}/#physician` },
        author: { "@id": `${site.url}/#physician` },
        audience: { "@type": "PeopleAudience", geographicArea: { "@type": "City", name: "Lahore" } },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/#expertise` },
          { "@type": "ListItem", position: 3, name: s.name, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: s.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />

      <main>
        {/* Hero */}
        <section className="border-b border-line">
          <div className="mx-auto max-w-6xl px-4 pb-14 pt-8 sm:px-6 md:pb-20">
            <nav aria-label="Breadcrumb" className="text-sm text-ink-soft">
              <ol className="flex flex-wrap items-center gap-1.5">
                <li><Link href="/" className="hover:text-brand">Home</Link></li>
                <li aria-hidden>/</li>
                <li><Link href="/#expertise" className="hover:text-brand">Services</Link></li>
                <li aria-hidden>/</li>
                <li aria-current="page" className="text-ink">{s.name}</li>
              </ol>
            </nav>

            <p className="mt-10 text-xs font-semibold uppercase tracking-[0.18em] text-gold">Surgical service · Lahore</p>
            <h1 className="mt-3 max-w-3xl font-serif text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              {s.name} in Lahore
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">
              {s.description} By {profile.name}, Professor of Surgery with {profile.experienceYears}+ years of experience.
            </p>
            <BookButtons className="mt-8 flex flex-wrap gap-3" />
            <p className="mt-4 text-sm text-ink-soft">
              Book by call or WhatsApp:{" "}
              <a href={contact.tel} className="whitespace-nowrap font-semibold text-ink hover:text-brand">{contact.phoneDisplay}</a>
            </p>
          </div>
        </section>

        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 md:py-20 lg:grid-cols-[1fr_320px]">
          {/* Content */}
          <article className="min-w-0">
            <h2 className="font-serif text-3xl font-semibold">About {s.name.toLowerCase()}</h2>
            <div className="mt-5 space-y-4 text-[17px] leading-relaxed text-ink-soft">
              {s.overview.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2">
              <section className="rounded-2xl border border-line bg-card p-6">
                <h2 className="font-serif text-xl font-semibold">Procedures performed</h2>
                <ul className="mt-4 space-y-2.5 text-ink">
                  {s.procedures.map((p) => <li key={p} className="flex gap-2"><Check />{p}</li>)}
                </ul>
              </section>
              <section className="rounded-2xl border border-line bg-card p-6">
                <h2 className="font-serif text-xl font-semibold">Conditions treated</h2>
                <ul className="mt-4 space-y-2.5 text-ink">
                  {s.conditions.map((c) => <li key={c} className="flex gap-2"><Check />{c}</li>)}
                </ul>
              </section>
            </div>

            <section className="mt-12">
              <h2 className="font-serif text-2xl font-semibold">When to see a surgeon</h2>
              <ul className="mt-4 space-y-2.5 text-ink-soft">
                {s.whenToSee.map((w) => <li key={w} className="flex gap-2"><Check />{w}</li>)}
              </ul>
            </section>

            <section className="mt-12 rounded-2xl bg-brand-tint p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-semibold">Recovery</h2>
              <p className="mt-3 leading-relaxed text-ink-soft">{s.recovery}</p>
            </section>

            <section className="mt-12">
              <h2 className="font-serif text-2xl font-semibold">Frequently asked questions</h2>
              <div className="mt-6 divide-y divide-line border-y border-line">
                {s.faqs.map((f) => (
                  <details key={f.q} className="group py-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-lg font-semibold">
                      {f.q}
                      <span aria-hidden className="text-2xl text-brand transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-3 leading-relaxed text-ink-soft">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          </article>

          {/* Sidebar */}
          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="overflow-hidden rounded-2xl border border-line bg-card">
              <div className="relative aspect-[4/3]">
                <Image src={profile.photo} alt={profile.name} fill sizes="320px" className="object-cover object-[50%_25%]" />
              </div>
              <div className="p-5">
                <p className="font-serif text-lg font-semibold">{profile.name}</p>
                <p className="mt-1 text-sm text-ink-soft">{profile.qualifications.join(" · ")}</p>
                <p className="mt-3 text-sm text-ink">Professor of Surgery, Allama Iqbal Medical College / Jinnah Hospital, Lahore</p>
                <p className="mt-1 text-sm text-ink">Former Principal, Narowal Medical College</p>
                <Link href="/#about" className="mt-4 inline-block text-sm font-semibold text-brand hover:underline">About the surgeon →</Link>
              </div>
            </div>

            <div className="rounded-2xl bg-brand p-5 text-white">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#f2c76e]">Book an appointment</p>
              <a href={contact.tel} className="mt-2 block whitespace-nowrap font-serif text-2xl font-semibold hover:underline">{contact.phoneDisplay}</a>
              <p className="mt-1 text-sm text-white/80">Faisal Hospital, Faisal Town, Lahore · or video consultation</p>
              <BookButtons onDark className="mt-4 flex flex-wrap gap-2" />
            </div>

            <nav aria-label="Other services" className="rounded-2xl border border-line bg-card p-5">
              <p className="font-serif text-lg font-semibold">Other services</p>
              <ul className="mt-3 space-y-2 text-sm">
                {others.map((o) => (
                  <li key={o.slug}>
                    <Link href={`/services/${o.slug}`} className="text-ink-soft hover:text-brand">{o.name} in Lahore</Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>
      </main>

      <Footer />
    </>
  );
}
