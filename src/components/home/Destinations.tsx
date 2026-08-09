import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";
import EuropeMap from "./EuropeMap";
import DestinationCard from "./DestinationCard";
import { destinations } from "@/data/destinations";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export default function Destinations() {
  const isDesktop = useMediaQuery("(min-width: 768px)");

  return (
    <section className="section bg-white">
      <div className="container-page">
        <SectionHeading
          eyebrow="Destinations"
          title="12 European destinations, one point of contact"
          description="Explore where your route could lead — coverage spans the wider Schengen area."
        />
        <Reveal>
          {isDesktop ? (
            <EuropeMap />
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {destinations.map((d) => (
                <DestinationCard key={d.code} destination={d} />
              ))}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
