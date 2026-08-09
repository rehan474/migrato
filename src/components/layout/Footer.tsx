import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";
import { companyInfo } from "@/data/navigation";
import { services } from "@/data/services";
import logoImg from "@/assets/logos/migrato-logo-dark-bg.png";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-900 text-white">
      <div className="container-page grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" aria-label="Migrato Dream Jobs home">
            <img src={logoImg} alt="Migrato Dream Jobs — Your route, our expertise." className="h-16 w-auto" />
          </Link>
          <p className="mt-4 max-w-xs text-sm text-white/60">
            Saudi-based immigration consultancy delivering work permits and all visa categories
            across Schengen and European countries.
          </p>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wide text-white/90">
            Visa Services
          </h4>
          <ul className="space-y-2 text-sm text-white/60">
            {services.map((s) => (
              <li key={s.slug}>
                <Link to="/services" className="hover:text-green-600">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wide text-white/90">Company</h4>
          <ul className="space-y-2 text-sm text-white/60">
            <li><Link to="/about" className="hover:text-green-600">About Us</Link></li>
            <li><Link to="/process" className="hover:text-green-600">How It Works</Link></li>
            <li><Link to="/destinations" className="hover:text-green-600">Destinations</Link></li>
            <li><Link to="/jobs" className="hover:text-green-600">Jobs</Link></li>
            <li><Link to="/faq" className="hover:text-green-600">FAQ</Link></li>
            <li><Link to="/privacy-policy" className="hover:text-green-600">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-green-600">Terms & Conditions</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wide text-white/90">Contact</h4>
          <ul className="space-y-3 text-sm text-white/60">
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
              <a href={`tel:${companyInfo.phone.replace(/\s/g, "")}`} className="hover:text-green-600">
                {companyInfo.phone}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
              <a href={`mailto:${companyInfo.email}`} className="hover:text-green-600">
                {companyInfo.email}
              </a>
            </li>
            {companyInfo.offices.map((office) => (
              <li key={office.label} className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                <span>
                  <span className="block text-white/80">{office.label}</span>
                  {office.address}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-6">
        <p className="container-page text-center text-xs text-white/50">
          © {year} Migrato Dream Jobs. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
