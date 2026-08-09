import { useRef } from "react";
import Reveal from "@/components/common/Reveal";
import SectionHeading from "@/components/common/SectionHeading";
import { journeySteps } from "@/data/navigation";
import { motion, useInView } from "framer-motion";

export default function JourneySection() {
  const lineRef = useRef<HTMLDivElement>(null);
  const inView = useInView(lineRef, { once: false, margin: "0px 0px -80px 0px", amount: 0.2 });

  return (
    <section className="section bg-navy-900 text-white overflow-hidden">
      <div className="container-page">
        <SectionHeading
          eyebrow="Your Journey"
          title="From Riyadh to your new city in Europe"
          light
        />
        <div className="relative mx-auto max-w-xl">
          <motion.div
            ref={lineRef}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: inView ? 1 : 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            style={{ originY: 0 }}
            className="absolute left-[15px] top-2 bottom-2 w-0.5 bg-green-600"
          />
          <ul className="space-y-8">
            {journeySteps.map((step, i) => (
              <Reveal key={step} delay={i * 0.08} direction="left">
                <li className="relative flex items-center gap-5 pl-0">
                  <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-600 text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="font-display text-lg font-semibold">{step}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
