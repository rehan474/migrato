import SEO from "@/components/seo/SEO";
import SectionHeading from "@/components/common/SectionHeading";
import DestinationCard from "@/components/home/DestinationCard";
import EuropeMap from "@/components/home/EuropeMap";
import CountryCompareTool from "@/components/home/CountryCompareTool";
import Reveal from "@/components/common/Reveal";
import EligibilityAssessment from "@/components/home/EligibilityAssessment";
import { destinations } from "@/data/destinations";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export default function DestinationsPage() {
  const isDesktop = useMediaQuery("(min-width: 768px)");

  return (
    <>
      <SEO
        title="European Destinations | Migrato Dream Jobs"
        description="Explore work permit and visa routes across Germany, Poland, Netherlands, Portugal, Italy, Spain, France, Sweden, Czechia, Austria, Hungary and Lithuania."
        path="/destinations"
      />
      <section className="section container-page">
        <SectionHeading
          eyebrow="Destinations"
          title="12 European destinations, one point of contact"
          description="Coverage spans the wider Schengen area — explore where your route could lead."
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
      </section>

      <section className="section bg-miglight">
        <div className="container-page">
          <SectionHeading
            eyebrow="Compare"
            title="Shortlist and compare your routes"
            description="Add a few destinations to see what's included in each application, side by side."
          />
          <CountryCompareTool />
        </div>
      </section>

      <EligibilityAssessment />
    </>
  );
}
