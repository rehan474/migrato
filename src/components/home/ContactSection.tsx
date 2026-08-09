import { Phone, Mail, MapPin } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import { companyInfo } from "@/data/navigation";

export default function ContactSection() {
  return (
    <section className="section bg-white">
      <div className="container-page">
        <SectionHeading eyebrow="Contact" title="Talk to a case manager" align="left" />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <Reveal>
            <div className="rounded-2xl border border-navy-50 p-6">
              <Phone className="h-5 w-5 text-green-700" />
              <p className="mt-3 text-sm font-semibold text-migdark/60">Call or WhatsApp</p>
              <a href={`tel:${companyInfo.phone.replace(/\s/g, "")}`} className="mt-1 block font-bold text-migdark">
                {companyInfo.phone}
              </a>
              <div className="mt-4">
                <WhatsAppButton />
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="rounded-2xl border border-navy-50 p-6">
              <Mail className="h-5 w-5 text-green-700" />
              <p className="mt-3 text-sm font-semibold text-migdark/60">Email</p>
              <a href={`mailto:${companyInfo.email}`} className="mt-1 block font-bold text-migdark">
                {companyInfo.email}
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="rounded-2xl border border-navy-50 p-6">
              <MapPin className="h-5 w-5 text-green-700" />
              {companyInfo.offices.map((office) => (
                <div key={office.label} className="mt-3">
                  <p className="text-sm font-semibold text-migdark/60">{office.label}</p>
                  <p className="font-bold text-migdark">{office.address}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
