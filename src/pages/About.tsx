import SEO from "@/components/seo/SEO";
import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";
import WhyMigrato from "@/components/home/WhyMigrato";
import EligibilityAssessment from "@/components/home/EligibilityAssessment";
import { doneBase } from "@/data/navigation";

export default function About() {
  return (
    <>
      <SEO
        title="About Us | Migrato Dream Jobs"
        description="Migrato Dream Jobs is a Saudi-based immigration consultancy delivering work permits and visa services across Schengen and European countries."
        path="/about"
      />
      <section className="section container-page">
        <SectionHeading
          eyebrow="About Migrato"
          title="Your route, our expertise."
          align="left"
          description="A Saudi-based immigration consultancy built around one idea: an immigration journey should be transparent, done-base and led by a real case manager — not a black box."
        />
        <Reveal>
          <div className="max-w-2xl space-y-4 text-migdark/70">
            <p>
              Migrato Dream Jobs handles work permits, employment contracts, appointments and
              documentation for all Schengen and European countries — end to end, with a
              transparent fee and a dedicated case manager.
            </p>
            <p>{doneBase.description}</p>
          </div>
        </Reveal>
      </section>
      <WhyMigrato />
      <EligibilityAssessment />
    </>
  );
}
