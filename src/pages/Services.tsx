import SEO from "@/components/seo/SEO";
import SectionHeading from "@/components/common/SectionHeading";
import VisaServiceCard from "@/components/home/VisaServiceCard";
import Reveal from "@/components/common/Reveal";
import EligibilityAssessment from "@/components/home/EligibilityAssessment";
import { services } from "@/data/services";

export default function Services() {
  return (
    <>
      <SEO
        title="Visa Services | Migrato Dream Jobs"
        description="Europe work visas, Schengen tourist visas, student visas, family visas, business & investor visas, and documentation & attestation."
        path="/services"
      />
      <section className="section container-page">
        <SectionHeading
          eyebrow="Visa Services"
          title="Every route to Europe, handled by one team"
          description="Choose the category that matches your goal — our case managers handle the rest."
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={(i % 3) * 0.08}>
              <VisaServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </section>
      <EligibilityAssessment />
    </>
  );
}
