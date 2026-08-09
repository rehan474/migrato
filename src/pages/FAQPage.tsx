import SEO from "@/components/seo/SEO";
import StructuredData, { faqSchema } from "@/components/seo/StructuredData";
import FAQ from "@/components/home/FAQ";
import EligibilityAssessment from "@/components/home/EligibilityAssessment";
import { faqItems } from "@/data/faq";

export default function FAQPage() {
  return (
    <>
      <SEO
        title="FAQ | Migrato Dream Jobs"
        description="Answers to common questions about Europe work visas, Schengen visas, timelines and fees."
        path="/faq"
      />
      <StructuredData data={faqSchema(faqItems)} />
      <FAQ />
      <EligibilityAssessment />
    </>
  );
}
