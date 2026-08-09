import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/common/Button";
import MagneticButton from "@/components/common/MagneticButton";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import { destinations } from "@/data/destinations";

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const markers = destinations.slice(0, 6);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-navy-50 via-white to-white pt-6 pb-16 md:pt-10 md:pb-24">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2">
        <motion.div variants={stagger} initial="hidden" animate="show">
          <motion.span variants={item} className="eyebrow">
            Saudi-based · Done-base immigration
          </motion.span>
          <motion.h1 variants={item} className="mt-4 text-4xl leading-tight md:text-5xl lg:text-[3.25rem]">
            Europe Work Visa &amp; Schengen Visa Services from{" "}
            <span className="text-green-700">Saudi Arabia</span>
          </motion.h1>
          <motion.p variants={item} className="mt-5 max-w-xl text-base text-migdark/70 md:text-lg">
            Migrato Dream Jobs handles work permits, employment contracts, appointments and
            documentation for all Schengen and European countries — end to end, with a
            transparent fee and a dedicated case manager.
          </motion.p>
          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-4">
            <MagneticButton>
              <Button as="a" href="/#eligibility" size="lg">
                Check Your Eligibility Free
                <ArrowRight className="h-4 w-4" />
              </Button>
            </MagneticButton>
            <Button as="a" href="/services" variant="secondary" size="lg">
              Explore Visa Services
            </Button>
          </motion.div>
          <motion.div variants={item} className="mt-6">
            <WhatsAppButton />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto aspect-square w-full max-w-md"
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-green-50 to-navy-50" />
          <svg viewBox="0 0 400 400" className="relative h-full w-full" aria-hidden="true">
            <g stroke="var(--migrato-green)" strokeWidth="1.5" fill="none" opacity="0.55">
              <path
                d="M60,320 C120,260 160,200 200,180 C240,160 280,120 340,80"
                strokeDasharray="1000"
                className="animate-route-draw"
              />
            </g>
            {markers.map((m, i) => (
              <g key={m.code} transform={`translate(${60 + i * 48}, ${300 - i * 40})`}>
                <circle r="6" fill="var(--migrato-navy)" className="animate-float" style={{ animationDelay: `${i * 0.3}s` }} />
                <text x="10" y="4" fontSize="11" fontWeight="600" fill="#0A2A19">
                  {m.country}
                </text>
              </g>
            ))}
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
