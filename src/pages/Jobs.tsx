import SEO from "@/components/seo/SEO";
import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";
import { Button } from "@/components/common/Button";
import { services } from "@/data/services";

export default function Jobs() {
  return (
    <>
      <SEO
        title="Jobs & Employer Routes | Migrato Dream Jobs"
        description="Verified employer-sponsored job routes to Europe, matched to your qualifications through Migrato Dream Jobs."
        path="/jobs"
      />
      <section className="section container-page">
        <SectionHeading
          eyebrow="Jobs"
          title="Employer-backed roles across Europe"
          align="left"
          description="Migrato works only with verified EU employers — every role is tied to a genuine, employer-backed work permit application, matched through our Europe Work Visa & Work Permit service."
        />
        <Reveal>
          <div className="max-w-2xl rounded-2xl border border-navy-50 bg-miglight p-6">
            <p className="text-sm leading-relaxed text-migdark/70">
              We don't publish an open job board — instead, your case manager matches your
              qualifications and experience against current employer demand identified during
              your free eligibility assessment for{" "}
              <span className="font-semibold text-migdark">
                {services[0].title}
              </span>
              .
            </p>
            <div className="mt-6">
              <Button as="a" href="/#eligibility">
                Start Your Eligibility Assessment
              </Button>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
