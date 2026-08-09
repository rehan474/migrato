import Reveal from "@/components/common/Reveal";
import AnimatedCounter from "@/components/common/AnimatedCounter";
import { stats } from "@/data/navigation";

export default function StatsSection() {
  return (
    <section className="border-y border-navy-50 bg-white py-12">
      <div className="container-page grid grid-cols-1 gap-8 sm:grid-cols-3">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.08}>
            <div className="text-center">
              <p className="font-display text-4xl font-extrabold text-navy-600 md:text-5xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-sm font-medium text-migdark/60">{stat.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
