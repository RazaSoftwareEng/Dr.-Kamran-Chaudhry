import { contact, education, faqs, locations, profile, site, specialties } from "@/data/profile";

/** Structured data so search engines understand who the doctor is and where he practises. */
export default function JsonLd() {
  const physicianId = `${site.url}/#physician`;

  const graph = [
    {
      "@type": ["Physician", "Person"],
      "@id": physicianId,
      name: profile.name,
      alternateName: profile.alsoKnownAs,
      url: site.url,
      telephone: contact.phoneE164,
      image: `${site.url}${profile.shareImage}`,
      description: profile.summary[0],
      jobTitle: "Professor of Surgery",
      honorificPrefix: "Prof. Dr.",
      honorificSuffix: profile.qualifications.join(", "),
      medicalSpecialty: ["https://schema.org/Surgical", "General Surgery"],
      knowsAbout: specialties.map((s) => s.name),
      worksFor: { "@type": "Hospital", name: "Jinnah Hospital", address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" } },
      affiliation: [
        { "@type": "CollegeOrUniversity", name: "Allama Iqbal Medical College", address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" } },
        { "@type": "CollegeOrUniversity", name: "Narowal Medical College", address: { "@type": "PostalAddress", addressLocality: "Narowal", addressCountry: "PK" } },
      ],
      hasOccupation: [
        { "@type": "Occupation", name: "Professor of Surgery", description: "Allama Iqbal Medical College / Jinnah Hospital, Lahore" },
        { "@type": "Occupation", name: "Principal (former)", description: "Narowal Medical College" },
      ],
      alumniOf: education.map((e) => ({ "@type": "EducationalOrganization", name: e.institution })),
      hasCredential: education.map((e) => ({
        "@type": "EducationalOccupationalCredential",
        name: e.degree,
        recognizedBy: { "@type": "Organization", name: e.institution },
      })),
      address: { "@type": "PostalAddress", addressLocality: "Lahore", addressRegion: "Punjab", addressCountry: "PK" },
      areaServed: { "@type": "City", name: "Lahore" },
      availableService: specialties.map((s) => ({
        "@type": "MedicalProcedure",
        name: `${s.name} in Lahore`,
        url: `${site.url}/services/${s.slug}`,
        description: s.description,
      })),
      priceRange: "Rs. 2,000 – Rs. 2,500",
      currenciesAccepted: "PKR",
      isAcceptingNewPatients: true,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "appointments",
        telephone: contact.phoneE164,
        availableLanguage: ["English", "Urdu", "Punjabi"],
        areaServed: "PK",
      },
      // Faisal Hospital clinic and daily video consultations, 9–11 PM.
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "21:00",
          closes: "23:00",
        },
      ],
      hospitalAffiliation: locations
        .filter((l) => l.type.startsWith("In-clinic"))
        .map((l) => ({
          "@type": "Hospital",
          name: l.name,
          address: { "@type": "PostalAddress", addressLocality: l.area.replace(", Lahore", "") === l.area ? "Lahore" : l.area, addressRegion: "Punjab", addressCountry: "PK" },
        })),
      sameAs: Object.values(profile.links),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: profile.name,
      about: { "@id": physicianId },
      inLanguage: "en",
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }) }}
    />
  );
}
