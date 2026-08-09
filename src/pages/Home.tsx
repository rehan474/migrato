import SEO from "@/components/seo/SEO";
import StructuredData, { organizationSchema } from "@/components/seo/StructuredData";
import Hero from "@/components/home/Hero";
import StatsSection from "@/components/home/StatsSection";
import DoneBaseSection from "@/components/home/DoneBaseSection";
import VisaServices from "@/components/home/VisaServices";
import Destinations from "@/components/home/Destinations";
import ProcessTimeline from "@/components/home/ProcessTimeline";
import WhyMigrato from "@/components/home/WhyMigrato";
import JourneySection from "@/components/home/JourneySection";
import FAQ from "@/components/home/FAQ";
import EligibilityAssessment from "@/components/home/EligibilityAssessment";
import ContactSection from "@/components/home/ContactSection";

export default function Home() {
  return (
    <>
      <SEO
        title="Migrato Dream Jobs | Europe Work Visa & Schengen Visa Services from Saudi Arabia"
        description="Get expert assistance with European work visas, Schengen visas, student visas, family visas and immigration services from Saudi Arabia."
        path="/"
      />
      <StructuredData data={organizationSchema()} />
      <Hero />
      <StatsSection />
      <DoneBaseSection />
      <VisaServices />
      <Destinations />
      <ProcessTimeline />
      <WhyMigrato />
      <JourneySection />
      <FAQ />
      <EligibilityAssessment />
      <ContactSection />
    </>
  );
}
