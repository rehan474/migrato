import { ShieldCheck, DollarSign, Gauge, MessagesSquare } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";
import { whyMigrato } from "@/data/navigation";

const icons = [ShieldCheck, DollarSign, Gauge, MessagesSquare];

export default function WhyMigrato() {
  return (
    <section className="section bg-white">
      <div className="container-page">
        <SectionHeading
          eyebrow="Why Migrato"
          title="Built for trust, not just paperwork"
          description="A licensed, transparent alternative to unregulated agents and unclear timelines."
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyMigrato.map((feature, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={feature.title} delay={i * 0.08}>
                <div className="rounded-2xl border border-navy-50 p-6 h-full">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-700">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-migdark">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-migdark/65">{feature.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
