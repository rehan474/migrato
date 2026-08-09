import SEO from "@/components/seo/SEO";
import ProcessTimeline from "@/components/home/ProcessTimeline";
import DoneBaseSection from "@/components/home/DoneBaseSection";
import EligibilityAssessment from "@/components/home/EligibilityAssessment";

export default function Process() {
  return (
    <>
      <SEO
        title="How It Works | Migrato Dream Jobs"
        description="Our four-step, done-base process: free eligibility assessment, job offer & work permit, documentation & appointment, visa stamped & relocation."
        path="/process"
      />
      <ProcessTimeline />
      <DoneBaseSection />
      <EligibilityAssessment />
    </>
  );
}
