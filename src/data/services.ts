export interface VisaService {
  slug: string;
  icon: "briefcase" | "plane" | "graduationCap" | "users" | "building" | "fileCheck";
  title: string;
  description: string;
}

export const services: VisaService[] = [
  {
    slug: "europe-work-visa",
    icon: "briefcase",
    title: "Europe Work Visa & Work Permit",
    description:
      "Employer-sponsored work permits, seasonal permits and EU Blue Card applications with verified job offers.",
  },
  {
    slug: "schengen-tourist-visa",
    icon: "plane",
    title: "Schengen Visit & Tourist Visa",
    description:
      "Short-stay Schengen visa filing, appointment booking, cover letters, insurance and itinerary support.",
  },
  {
    slug: "student-visa",
    icon: "graduationCap",
    title: "Student Visa for Europe",
    description:
      "University admissions, blocked accounts, national D visas and post-study work pathways.",
  },
  {
    slug: "family-dependent-visa",
    icon: "users",
    title: "Family & Dependent Visa",
    description:
      "Spouse, child and family reunification visas with full civil-document legalisation.",
  },
  {
    slug: "business-investor-visa",
    icon: "building",
    title: "Business & Investor Visa",
    description:
      "Business visit visas, company registration and residence-by-investment routes across the EU.",
  },
  {
    slug: "documentation-attestation",
    icon: "fileCheck",
    title: "Documentation & Attestation",
    description:
      "MOFA attestation, translations, apostille, CV formatting and interview preparation.",
  },
];

export const visaTypeOptions = [
  "Europe Work Visa",
  "Schengen Tourist Visa",
  "Student Visa",
  "Family/Dependent Visa",
  "Business/Investor Visa",
  "Documentation & Attestation",
  "Not Sure",
];
