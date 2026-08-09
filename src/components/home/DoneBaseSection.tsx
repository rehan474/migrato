import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Reveal from "@/components/common/Reveal";
import { doneBase } from "@/data/navigation";

// One shared container observer drives every child via variants — far more
// reliable than giving each icon/line/label its own whileInView trigger,
// which is what caused the tick marks and connector lines to miss.
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.18, delayChildren: 0.05 } },
};

const badgeVariants = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { type: "spring" as const, stiffness: 260, damping: 16 },
  },
};

const checkPathVariants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: { duration: 0.45, ease: "easeOut" as const, delay: 0.15 },
  },
};

const labelVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, delay: 0.15 } },
};

const lineVariants = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 0.5, ease: "easeOut" as const, delay: 0.3 } },
};

export default function DoneBaseSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false, margin: "0px 0px -80px 0px", amount: 0.3 });

  return (
    <section className="section bg-navy-900 text-white">
      <div className="container-page">
        <Reveal>
          <span className="eyebrow text-green-600">No Advance Payment</span>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-3 max-w-2xl text-3xl text-white md:text-4xl">{doneBase.heading}</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-4 max-w-2xl text-white/70">{doneBase.description}</p>
        </Reveal>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mt-14 grid grid-cols-2 gap-y-10 gap-x-6 md:grid-cols-4"
        >
          {doneBase.milestones.map((milestone, i) => (
            <div key={milestone} className="relative">
              <motion.div
                variants={badgeVariants}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-green-600/15 text-green-600"
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
                  <motion.circle
                    cx="12"
                    cy="12"
                    r="9.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    variants={checkPathVariants}
                  />
                  <motion.path
                    d="M7.5 12.5l3 3 6-6.5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    variants={checkPathVariants}
                  />
                </svg>
              </motion.div>

              <motion.p variants={labelVariants} className="mt-4 font-display text-lg font-bold">
                {milestone}
              </motion.p>

              {i < doneBase.milestones.length - 1 && (
                <motion.div
                  variants={lineVariants}
                  style={{ originX: 0 }}
                  className="absolute right-[-1.5rem] top-6 hidden h-px w-12 bg-green-600/40 md:block"
                />
              )}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
