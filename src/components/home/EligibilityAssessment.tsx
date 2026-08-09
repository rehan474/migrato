import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";
import EligibilityForm from "@/components/forms/EligibilityForm";

export default function EligibilityAssessment() {
  return (
    <section id="eligibility" className="section bg-miglight scroll-mt-24">
      <div className="container-page max-w-2xl">
        <SectionHeading
          eyebrow="Free Eligibility Assessment"
          title="Find out which European route fits you"
          description="Two minutes to complete — no cost, no obligation."
        />
        <Reveal delay={0.1}>
          <div className="rounded-2xl border border-navy-50 bg-white p-6 shadow-card md:p-8">
            <EligibilityForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
