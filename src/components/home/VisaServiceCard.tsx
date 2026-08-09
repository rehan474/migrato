import { Briefcase, Plane, GraduationCap, Users, Building2, FileCheck2, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { VisaService } from "@/data/services";

const icons = {
  briefcase: Briefcase,
  plane: Plane,
  graduationCap: GraduationCap,
  users: Users,
  building: Building2,
  fileCheck: FileCheck2,
};

export default function VisaServiceCard({ service }: { service: VisaService }) {
  const Icon = icons[service.icon];

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="group rounded-2xl border border-navy-50 bg-white p-7 shadow-card transition-shadow hover:shadow-cardHover"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-700">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="mt-5 text-lg font-bold text-migdark">{service.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-migdark/65">{service.description}</p>
      <Link
        to="/services"
        className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-green-700"
      >
        Learn More
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </Link>
    </motion.div>
  );
}
