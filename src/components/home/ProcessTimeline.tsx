import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";
import { processSteps } from "@/data/navigation";

export default function ProcessTimeline() {
  return (
    <section className="section bg-miglight">
      <div className="container-page">
        <SectionHeading
          eyebrow="How It Works"
          title="Four milestones from assessment to arrival"
          description="Each step is a confirmed, done-base milestone — you always know where your file stands."
        />

        <div className="relative grid grid-cols-1 gap-8 md:grid-cols-4 md:gap-6">
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-navy-50 md:block" />
          {processSteps.map((step, i) => (
            <Reveal key={step.number} delay={i * 0.1}>
              <div className="relative">
                <span className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-full bg-navy-600 font-display text-sm font-bold text-white">
                  {step.number}
                </span>
                <h3 className="mt-4 text-base font-bold text-migdark">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-migdark/65">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
