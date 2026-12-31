import type { Metadata, Viewport } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { profile, site } from "@/data/profile";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const serif = Source_Serif_4({
  variable: "--font-serif-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const title = `${profile.name} | General & Laparoscopic Surgeon in Lahore`;
const description = `${profile.name} (${profile.qualifications.join(", ")}) is Professor of Surgery at Allama Iqbal Medical College / Jinnah Hospital, Lahore, and former Principal of Narowal Medical College, with ${profile.experienceYears}+ years of experience in laparoscopic, breast, thyroid and general surgery. Book by call or WhatsApp: +92 300 4423333.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${profile.shortName}` },
  description,
  applicationName: profile.name,
  authors: [{ name: profile.name }],
  keywords: [
    "Prof Dr Ch Mohammad Kamran",
    "Dr Kamran Chaudhry",
    "Dr Kamran Ch surgeon",
    "general surgeon Lahore",
    "laparoscopic surgeon Lahore",
    "best general surgeon in Lahore",
    "breast surgeon Lahore",
    "thyroid surgeon Lahore",
    "gallbladder surgery Lahore",
    "hernia surgery Lahore",
    "Jinnah Hospital Lahore surgeon",
    "Principal Narowal Medical College",
    "Ex Principal Narowal Medical College Dr Kamran",
    "Faisal Hospital Lahore surgeon",
    "Professor of Surgery Allama Iqbal Medical College",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    locale: site.locale,
    url: "/",
    siteName: profile.name,
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  category: "health",
  // Paste the code from Google Search Console / Bing Webmaster Tools into .env.local.
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = {
  themeColor: "#0b5e5a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${serif.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
