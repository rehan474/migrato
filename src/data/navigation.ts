export interface NavLink {
  label: string;
  path: string;
}

export const navLinks: NavLink[] = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Visa Services", path: "/services" },
  { label: "Destinations", path: "/destinations" },
  { label: "How It Works", path: "/process" },
  { label: "FAQ", path: "/faq" },
  { label: "Contact", path: "/contact" },
];

export const companyInfo = {
  name: "Migrato Dream Jobs",
  tagline: "Your route, our expertise.",
  phone: "+966 55 396 1233",
  email: "info@migratoglobals.com",
  offices: [
    { label: "Saudi Arabia Office", address: "Olaya Street, Riyadh, Saudi Arabia" },
    { label: "Head Office", address: "Panerių g. 51, 03202 Vilnius, Lithuania" },
  ],
};

export const stats = [
  { value: 12000, suffix: "+", label: "Visas Processed" },
  { value: 27, suffix: "", label: "Schengen Countries" },
  { value: 98, suffix: "%", label: "Approval Rate" },
];

export const processSteps = [
  {
    number: "01",
    title: "Free Eligibility Assessment",
    description:
      "We review your profile, qualifications and travel history and shortlist the European routes you actually qualify for.",
  },
  {
    number: "02",
    title: "Job Offer & Work Permit",
    description:
      "Our EU employer network issues a verified contract, and we file the work permit with the labour authority.",
  },
  {
    number: "03",
    title: "Documentation & Appointment",
    description:
      "Attestation, translations, insurance, financials and your VFS or embassy appointment — prepared and booked.",
  },
  {
    number: "04",
    title: "Visa Stamped & Relocation",
    description:
      "Interview coaching, visa collection, flight and first-month accommodation guidance in your destination city.",
  },
];

export const whyMigrato = [
  {
    title: "Licensed & Compliant",
    description:
      "Registered immigration advisory in Saudi Arabia, filing only genuine employer-backed applications.",
  },
  {
    title: "Transparent Fees",
    description:
      "Milestone-based pricing with no hidden charges — you always know what you pay and when.",
  },
  {
    title: "Faster Processing",
    description:
      "Pre-checked files and direct employer channels cut typical work-permit timelines by weeks.",
  },
  {
    title: "Arabic & English Support",
    description:
      "A dedicated case manager in Riyadh keeps you updated on WhatsApp at every stage of the file.",
  },
];

export const journeySteps = [
  "Saudi Arabia",
  "Profile Assessment",
  "European Route",
  "Documentation",
  "Application",
  "Visa",
  "European Arrival",
];

export const doneBase = {
  heading: "Done Base — No Advance Payment Required",
  description:
    "The only done-base immigration agency in Saudi Arabia. You pay only after your file reaches the next confirmed milestone.",
  milestones: ["Assessment", "Documentation", "Application", "Confirmation"],
};
