import Link from "next/link";
import { BookButtons, FloatingContact, PhoneIcon, WhatsAppIcon } from "@/components/Contact";
import { contact, locations, profile } from "@/data/profile";
import { services } from "@/data/services";

const quickLinks = [
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/#expertise", label: "Expertise" },
  { href: "/#education", label: "Qualifications" },
  { href: "/#consult", label: "Consultation" },
  { href: "/#faq", label: "FAQ" },
];

function ClockIcon() {
  return (
    <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="mt-0.5 shrink-0 text-[#d9b06a]">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" className="mt-0.5 shrink-0 text-[#d9b06a]">
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0114 0C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 9h4v12H3V9zm7 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.5c0-1.3-.02-3-1.83-3-1.84 0-2.12 1.43-2.12 2.9V21h-4V9z" />
    </svg>
  );
}

function ColumnTitle({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white">
      <span aria-hidden className="h-px w-5 bg-[#d9b06a]" />
      {children}
    </p>
  );
}

export default function Footer() {
  const clinics = locations.filter((l) => l.fee);

  return (
    <>
      <footer className="relative overflow-hidden bg-ink text-white/65">
        {/* decorative glow + gold top rule */}
        <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[48rem] -translate-x-1/2 rounded-full bg-brand/40 blur-3xl" />
        <div aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand via-[#d9b06a] to-brand" />

        {/* Booking band */}
        <div className="relative mx-auto max-w-6xl px-4 pt-14 sm:px-6">
          <div className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur sm:p-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d9b06a]">Book an appointment</p>
              <p className="mt-2 font-serif text-2xl font-semibold text-white sm:text-3xl">
                Call or WhatsApp{" "}
                <a href={contact.tel} className="whitespace-nowrap text-[#f2c76e] hover:underline">
                  {contact.phoneDisplay}
                </a>
              </p>
              <p className="mt-1 text-sm">Clinic visits at Faisal Hospital, Lahore · Online video consultations every day</p>
            </div>
            <BookButtons onDark />
          </div>
        </div>

        {/* Main grid */}
        <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.5fr_0.8fr_1fr_1.2fr]">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <span aria-hidden className="grid size-11 place-items-center rounded-full bg-brand font-serif text-base font-semibold text-white ring-2 ring-[#d9b06a]/60">
                MK
              </span>
              <span className="font-serif text-xl font-semibold leading-tight text-white">{profile.name}</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed">
              Professor of Surgery at Allama Iqbal Medical College / Jinnah Hospital, Lahore, and former Principal of Narowal Medical College, with {profile.experienceYears}+ years of surgical experience.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {profile.qualifications.map((q) => (
                <li key={q} className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/80">
                  {q}
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Quick links">
            <ColumnTitle>Quick links</ColumnTitle>
            <ul className="mt-5 space-y-2.5 text-sm">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Surgical services">
            <ColumnTitle>Services</ColumnTitle>
            <ul className="mt-5 space-y-2.5 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="transition-colors hover:text-white">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <ColumnTitle>Clinic &amp; timings</ColumnTitle>
            <ul className="mt-5 space-y-5 text-sm">
              {clinics.map((c) => (
                <li key={c.name}>
                  <p className="font-medium text-white">{c.name}</p>
                  <p className="mt-1.5 flex gap-2"><PinIcon />{c.area}</p>
                  <p className="mt-1 flex gap-2"><ClockIcon />{c.timings}</p>
                </li>
              ))}
              <li className="flex flex-col gap-2 border-t border-white/10 pt-5">
                <a href={contact.tel} className="inline-flex items-center gap-2 font-medium text-white hover:text-[#f2c76e]">
                  <PhoneIcon size={16} /> {contact.phoneDisplay}
                </a>
                <a href={contact.whatsapp} target="_blank" rel="noopener" className="inline-flex items-center gap-2 font-medium text-[#4ee28a] hover:underline">
                  <WhatsAppIcon size={16} /> Message on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="relative border-t border-white/10">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 pb-24 pt-6 text-xs sm:px-6 sm:pb-28 md:flex-row md:items-center md:justify-between">
            <p>
              © {new Date().getFullYear()} {profile.name}. Information on this site is general guidance and does not replace a medical consultation.
            </p>
            <div className="flex items-center gap-3">
              <a href={profile.links.linkedin} target="_blank" rel="noopener me" aria-label="LinkedIn profile" className="grid size-9 place-items-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-white hover:text-white">
                <LinkedInIcon />
              </a>
              <a href={profile.links.marham} target="_blank" rel="noopener" className="rounded-full border border-white/15 px-4 py-2 font-medium text-white/80 transition-colors hover:border-white hover:text-white">
                Reviews on Marham
              </a>
            </div>
          </div>
        </div>
      </footer>
      <FloatingContact />
    </>
  );
}
