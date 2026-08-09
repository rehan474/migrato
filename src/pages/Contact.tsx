import SEO from "@/components/seo/SEO";
import SectionHeading from "@/components/common/SectionHeading";
import ContactSection from "@/components/home/ContactSection";
import EligibilityAssessment from "@/components/home/EligibilityAssessment";

export default function Contact() {
  return (
    <>
      <SEO
        title="Contact Us | Migrato Dream Jobs"
        description="Reach Migrato Dream Jobs by phone, WhatsApp or email, or visit our Riyadh or Vilnius offices."
        path="/contact"
      />
      <section className="section container-page pb-0">
        <SectionHeading
          eyebrow="Get In Touch"
          title="We're here to help you plan your route"
          align="left"
        />
      </section>
      <ContactSection />
      <EligibilityAssessment />
    </>
  );
}
