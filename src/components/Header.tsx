"use client";

import Link from "next/link";
import { useState } from "react";
import { contact, profile } from "@/data/profile";
import { PhoneIcon } from "@/components/Contact";

const nav = [
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/#expertise", label: "Expertise" },
  { href: "/#education", label: "Education" },
  { href: "/#consult", label: "Consult" },
  { href: "/#faq", label: "FAQ" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span
            aria-hidden
            className="grid size-9 place-items-center rounded-full bg-brand font-serif text-sm font-semibold text-white"
          >
            MK
          </span>
          <span className="leading-tight">
            <span className="block font-serif text-[15px] font-semibold">{profile.shortName}</span>
            <span className="block text-xs text-ink-soft">General &amp; Laparoscopic Surgeon</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 text-sm text-ink-soft lg:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="transition-colors hover:text-brand">
              {n.label}
            </Link>
          ))}
          <a
            href={contact.tel}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-brand px-4 py-2 font-medium text-white transition-colors hover:bg-brand-dark"
          >
            <PhoneIcon size={15} />
            {contact.phoneDisplay}
          </a>
        </nav>

        <button
          type="button"
          className="grid size-10 place-items-center rounded-md text-ink lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line bg-paper px-4 pb-4 lg:hidden">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="block border-b border-line/70 py-3 text-ink-soft"
            >
              {n.label}
            </Link>
          ))}
          <a
            href={contact.tel}
            className="mt-4 block rounded-full bg-brand px-4 py-3 text-center font-medium text-white"
          >
            Call to book: {contact.phoneDisplay}
          </a>
        </nav>
      )}
    </header>
  );
}
