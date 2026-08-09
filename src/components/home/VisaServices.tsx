import SectionHeading from "@/components/common/SectionHeading";
import VisaServiceCard from "./VisaServiceCard";
import Reveal from "@/components/common/Reveal";
import { services } from "@/data/services";

export default function VisaServices() {
  return (
    <section className="section bg-miglight">
      <div className="container-page">
        <SectionHeading
          eyebrow="Visa Services"
          title="Every route to Europe, handled by one team"
          description="From work permits to family reunification — six core services, one dedicated case manager."
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={(i % 3) * 0.08}>
              <VisaServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
