export interface Destination {
  country: string;
  code: string;
  category: string;
  // Approximate position as a percentage of the map viewBox, used to place markers
  x: number;
  y: number;
}

export const destinations: Destination[] = [
  { country: "Germany", code: "DE", category: "EU Blue Card · Skilled worker", x: 51, y: 34 },
  { country: "Poland", code: "PL", category: "Work permit type A", x: 57, y: 30 },
  { country: "Netherlands", code: "NL", category: "Highly skilled migrant", x: 46, y: 30 },
  { country: "Portugal", code: "PT", category: "Job seeker · D visa", x: 25, y: 58 },
  { country: "Italy", code: "IT", category: "Decreto Flussi quota", x: 50, y: 58 },
  { country: "Spain", code: "ES", category: "Work & digital nomad", x: 33, y: 56 },
  { country: "France", code: "FR", category: "Talent passport", x: 42, y: 42 },
  { country: "Sweden", code: "SE", category: "Work permit", x: 55, y: 12 },
  { country: "Czechia", code: "CZ", category: "Work permit", x: 55, y: 34 },
  { country: "Austria", code: "AT", category: "Work permit", x: 55, y: 40 },
  { country: "Hungary", code: "HU", category: "Work permit", x: 59, y: 40 },
  { country: "Lithuania", code: "LT", category: "Work permit", x: 61, y: 20 },
];

export const countryOptions = [
  ...destinations.map((d) => d.country),
  "Other",
  "Not Sure",
];
