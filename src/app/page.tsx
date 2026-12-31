import Image from "next/image";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import { BookButtons, FloatingContact, PhoneIcon, WhatsAppIcon } from "@/components/Contact";
import { career, contact, conditions, education, faqs, locations, profile, specialties } from "@/data/profile";

function SectionHeading({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">{eyebrow}</p>
      <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-ink sm:text-4xl">{title}</h2>
      {intro && <p className="mt-4 text-base leading-relaxed text-ink-soft">{intro}</p>}
    </div>
  );
}

function Check() {
  return (
    <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0 text-brand">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <JsonLd />
      <Header />

      <main id="top">
        {/* ---------- Hero ---------- */}
        <section className="relative overflow-hidden">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 md:grid-cols-[1.15fr_0.85fr] md:pb-24 md:pt-20">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand-tint px-3 py-1 text-xs font-medium text-brand">
                <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l7 3v6c0 5-3.4 9.3-7 11-3.6-1.7-7-6-7-11V5l7-3zm-1.2 13.6l5.7-5.7-1.4-1.4-4.3 4.3-2-2-1.4 1.4 3.4 3.4z" /></svg>
                PMDC Verified · {profile.experienceYears}+ years of experience
              </p>
              <h1 className="mt-5 font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-6xl">
                {profile.name}
              </h1>
              <p className="mt-4 text-lg font-medium text-brand">{profile.title}</p>
              <p className="mt-2 text-sm text-ink-soft">{profile.qualifications.join("  ·  ")}</p>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">{profile.tagline}</p>
              <p className="mt-6 text-sm text-ink-soft">
                Book an appointment by call or WhatsApp:{" "}
                <a href={contact.tel} className="whitespace-nowrap font-semibold text-ink hover:text-brand">{contact.phoneDisplay}</a>
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <BookButtons className="contents" />
                <a href="#expertise" className="rounded-full border border-ink/15 bg-card px-6 py-3 font-medium text-ink transition-colors hover:border-brand hover:text-brand">
                  Areas of expertise
                </a>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-sm">
              <div aria-hidden className="absolute -inset-3 -z-10 rotate-3 rounded-[2rem] bg-brand-tint" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-brand-dark shadow-xl ring-1 ring-ink/5">
                <Image
                  src={profile.photo}
                  alt={`${profile.name}, General & Laparoscopic Surgeon in Lahore`}
                  fill
                  priority
                  sizes="(min-width: 768px) 384px, 90vw"
                  quality={90}
                  className="object-cover object-[50%_30%]"
                />
              </div>
              <div className="absolute -bottom-5 left-4 right-4 rounded-2xl border border-line bg-card/95 px-4 py-3 shadow-lg backdrop-blur sm:left-6 sm:right-auto">
                <p className="text-xs text-ink-soft">Professor of Surgery</p>
                <p className="font-serif text-base font-semibold">Allama Iqbal Medical College</p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="border-y border-line bg-card">
            <dl className="mx-auto grid max-w-6xl grid-cols-2 divide-line px-4 sm:px-6 md:grid-cols-4 md:divide-x">
              {profile.stats.map((s) => (
                <div key={s.label} className="flex flex-col px-2 py-6 text-center md:py-8">
                  <dt className="order-2 mt-1 text-xs text-ink-soft sm:text-sm">{s.label}</dt>
                  <dd className="font-serif text-3xl font-semibold text-brand">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ---------- About ---------- */}
        <section id="about" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
          <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr]">
            <SectionHeading eyebrow="About" title="A surgeon, teacher and department head" />
            <div className="space-y-5 text-[17px] leading-relaxed text-ink-soft">
              {profile.summary.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Experience ---------- */}
        <section id="experience" className="bg-ink text-white">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d9b06a]">Professional experience</p>
              <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight sm:text-4xl">
                From Registrar to Professor and Principal
              </h2>
              <p className="mt-4 leading-relaxed text-white/70">
                Decades at Allama Iqbal Medical College / Jinnah Hospital, one of Lahore&apos;s largest public teaching hospitals, and leadership as Principal of Narowal Medical College, combining surgery with training the next generation of doctors.
              </p>
            </div>

            <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
              {career.map((c, i) => (
                <li key={c.role} className="bg-ink p-6 sm:p-7">
                  <span className="font-serif text-sm text-[#d9b06a]">{String(career.length - i).padStart(2, "0")}</span>
                  <h3 className="mt-3 font-serif text-xl font-semibold">{c.role}</h3>
                  <p className="mt-1 text-sm text-white/60">{c.org}</p>
                  <p className="mt-4 text-sm leading-relaxed text-white/75">{c.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- Expertise ---------- */}
        <section id="expertise" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
          <SectionHeading
            eyebrow="Areas of expertise"
            title="Surgical services"
            intro="Elective and emergency surgery using open and minimally invasive (laparoscopic) techniques, chosen to suit each patient."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {specialties.map((s) => (
              <article key={s.name} className="flex flex-col rounded-2xl border border-line bg-card p-6 transition-shadow hover:shadow-md">
                <h3 className="font-serif text-xl font-semibold text-ink">{s.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.description}</p>
                <ul className="mt-5 space-y-2 border-t border-line pt-5 text-sm text-ink">
                  {s.procedures.map((p) => (
                    <li key={p} className="flex gap-2">
                      <Check />
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-16 rounded-2xl bg-brand-tint p-6 sm:p-8">
            <h3 className="font-serif text-2xl font-semibold text-ink">Conditions treated</h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {conditions.map((c) => (
                <li key={c} className="rounded-full border border-brand/15 bg-card px-3.5 py-1.5 text-sm text-ink">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Education ---------- */}
        <section id="education" className="border-y border-line bg-card">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
            <SectionHeading eyebrow="Education & credentials" title="Qualifications" />
            <ul className="mt-12 grid gap-5 sm:grid-cols-2">
              {education.map((e) => (
                <li key={e.degree} className="flex gap-5 rounded-2xl border border-line bg-paper p-6">
                  <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand text-white">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="M2 9l10-5 10 5-10 5L2 9z" /><path d="M6 11v5c2 2 10 2 12 0v-5" /></svg>
                  </span>
                  <div>
                    <h3 className="font-serif text-xl font-semibold">{e.degree}</h3>
                    <p className="mt-1 text-ink">{e.institution}</p>
                    <p className="mt-1 text-sm text-ink-soft">
                      {e.note} · {e.place}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Consult ---------- */}
        <section id="consult" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
          <SectionHeading
            eyebrow="Consultation"
            title="Where to see Prof. Kamran"
            intro="Choose an in-clinic visit in Lahore or an online video consultation. Please bring previous reports, scans and prescriptions."
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {locations.map((l) => (
              <article key={l.name} className="flex flex-col rounded-2xl border border-line bg-card p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-gold">{l.type}</p>
                <h3 className="mt-2 font-serif text-2xl font-semibold">{l.name}</h3>
                <p className="mt-1 text-sm text-ink-soft">{l.area}</p>
                <dl className="mt-5 space-y-2 border-t border-line pt-5 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-ink-soft">Timings</dt>
                    <dd className="text-right font-medium">{l.timings}</dd>
                  </div>
                  {l.fee && (
                    <div className="flex justify-between gap-4">
                      <dt className="text-ink-soft">Fee</dt>
                      <dd className="font-medium">{l.fee}</dd>
                    </div>
                  )}
                </dl>
                <div className="mt-auto flex gap-4 pt-6 text-sm font-semibold">
                  <a href={contact.tel} className="inline-flex items-center gap-1.5 text-brand hover:underline">
                    <PhoneIcon size={15} /> Call to book
                  </a>
                  <a href={contact.whatsapp} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 text-[#128C4A] hover:underline">
                    <WhatsAppIcon size={15} /> WhatsApp
                  </a>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-6 text-xs text-ink-soft">Fees and timings may change. Please confirm when booking.</p>

          <div id="book" className="mt-12 flex flex-col gap-6 rounded-3xl bg-brand p-8 text-white sm:p-10 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#f2c76e]">Book an appointment</p>
              <p className="mt-3 font-serif text-3xl font-semibold sm:text-4xl">
                <a href={contact.tel} className="whitespace-nowrap hover:underline">{contact.phoneDisplay}</a>
              </p>
              <p className="mt-2 text-white/80">Call or send a WhatsApp message to book a clinic visit or a video consultation.</p>
            </div>
            <BookButtons onDark />
          </div>
        </section>

        {/* ---------- Patient trust ---------- */}
        <section className="bg-brand text-white">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-[1fr_auto]">
            <div>
              <div className="flex items-center gap-1 text-[#f2c76e]" aria-label="Rated 4.9 out of 5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} aria-hidden width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8L12 2.5z" /></svg>
                ))}
              </div>
              <p className="mt-4 font-serif text-3xl font-semibold sm:text-4xl">Rated 4.9 by patients</p>
              <p className="mt-2 text-white/80">Patients on Marham.pk report a 95% satisfaction score, short waiting times and a caring clinic environment.</p>
            </div>
            <a href={`${profile.links.marham}/reviews`} target="_blank" rel="noopener" className="justify-self-start rounded-full bg-white px-6 py-3 font-medium text-brand transition-colors hover:bg-brand-tint md:justify-self-end">
              Read patient reviews
            </a>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section id="faq" className="mx-auto max-w-3xl px-4 py-20 sm:px-6 md:py-28">
          <SectionHeading eyebrow="FAQ" title="Common questions" />
          <div className="mt-10 divide-y divide-line border-y border-line">
            {faqs.map((f) => (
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
      </main>

      {/* ---------- Footer ---------- */}
      <footer className="bg-ink text-white/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-serif text-xl font-semibold text-white">{profile.name}</p>
            <p className="mt-1 text-sm">{profile.qualifications.join(" · ")}</p>
            <p className="mt-1 text-sm">Professor of Surgery · Allama Iqbal Medical College / Jinnah Hospital, Lahore</p>
            <p className="mt-1 text-sm">Former Principal · Narowal Medical College</p>
            <p className="mt-3 text-sm">
              Appointments (call / WhatsApp):{" "}
              <a href={contact.tel} className="whitespace-nowrap font-semibold text-white hover:underline">{contact.phoneDisplay}</a>
            </p>
          </div>
          <nav aria-label="Profiles" className="flex flex-wrap gap-5 text-sm">
            <a href={profile.links.linkedin} target="_blank" rel="noopener me" className="hover:text-white">LinkedIn</a>
            <a href={profile.links.marham} target="_blank" rel="noopener" className="hover:text-white">Marham</a>
          </nav>
        </div>
        <div className="border-t border-white/10">
          <p className="mx-auto max-w-6xl px-4 pb-24 pt-5 text-xs sm:px-6 sm:pb-28">
            © {new Date().getFullYear()} {profile.name}. Information on this site is for general guidance and does not replace a medical consultation.
          </p>
        </div>
      </footer>

      <FloatingContact />
    </>
  );
}
