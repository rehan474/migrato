interface StructuredDataProps {
  data: Record<string, unknown>;
}

/** Injects a JSON-LD <script> block for structured data (Organization, FAQPage, etc). */
export default function StructuredData({ data }: StructuredDataProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Migrato Dream Jobs",
    slogan: "Your route, our expertise.",
    email: "info@migratoglobals.com",
    telephone: "+966553961233",
    address: [
      {
        "@type": "PostalAddress",
        streetAddress: "Olaya Street",
        addressLocality: "Riyadh",
        addressCountry: "SA",
      },
      {
        "@type": "PostalAddress",
        streetAddress: "Panerių g. 51",
        postalCode: "03202",
        addressLocality: "Vilnius",
        addressCountry: "LT",
      },
    ],
  };
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
