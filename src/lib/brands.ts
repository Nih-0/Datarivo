// Fictional small-company brands used for the client logo wall, testimonials and
// UI mock-ups. PLACEHOLDERS FOR PITCHING — replace with real, approved clients
// (and get written permission for each logo/quote) before public launch.

export type MarkKind = "split" | "tri" | "hex" | "bars" | "leaf" | "wave" | "diamond" | "ring" | "bolt" | "chevron" | "arch" | "dots";

export interface Brand {
  name: string;
  mark: MarkKind;
  color: string;
  /** wordmark style */
  style: "bold" | "medium" | "serif" | "caps" | "rounded";
  industry: string;
}

export const BRANDS: Brand[] = [
  { name: "Zestly", mark: "leaf", color: "#16a34a", style: "rounded", industry: "Food-tech SaaS" },
  { name: "Zendex", mark: "chevron", color: "#2563eb", style: "bold", industry: "IT services" },
  { name: "Kovalent Labs", mark: "hex", color: "#7c3aed", style: "medium", industry: "Biotech" },
  { name: "Brightloom", mark: "arch", color: "#ea580c", style: "rounded", industry: "Marketing agency" },
  { name: "Pinecrest Realty", mark: "tri", color: "#0f766e", style: "serif", industry: "Commercial real estate" },
  { name: "Lumora Health", mark: "ring", color: "#db2777", style: "medium", industry: "Healthcare staffing" },
  { name: "Fieldstack", mark: "bars", color: "#0891b2", style: "bold", industry: "Construction software" },
  { name: "Quillon Legal", mark: "diamond", color: "#334155", style: "serif", industry: "Legal services" },
  { name: "Tidewell Logistics", mark: "wave", color: "#0369a1", style: "caps", industry: "3PL & freight" },
  { name: "Orbitly", mark: "dots", color: "#4f46e5", style: "rounded", industry: "HR tech" },
  { name: "Ferrocraft", mark: "bolt", color: "#b45309", style: "caps", industry: "Industrial manufacturing" },
  { name: "Clearmint Capital", mark: "split", color: "#059669", style: "medium", industry: "Fintech lending" },
  { name: "Nestora Homes", mark: "arch", color: "#9333ea", style: "serif", industry: "Residential development" },
  { name: "Vantly", mark: "chevron", color: "#dc2626", style: "bold", industry: "Cybersecurity" },
];

export const brand = (name: string) => BRANDS.find((b) => b.name === name)!;

/** Small-company names used inside blog-cover table mock-ups. */
export const MOCK_COMPANIES = [
  "Zestly", "Zendex", "Kovalent Labs", "Brightloom", "Pinecrest Realty", "Lumora Health", "Fieldstack", "Quillon Legal",
  "Tidewell Logistics", "Orbitly", "Ferrocraft", "Clearmint Capital", "Nestora Homes", "Vantly", "Harbor & Pike", "Northlane Foods",
  "Cobaltix", "Mapleton Dental", "Rivetwork", "Sunhollow Energy", "Graystone CPA", "Ardent Clinics", "Loomwise", "Coastline Freight",
];

export const MOCK_PEOPLE = [
  ["Hannah Price", "VP Sales"], ["Daniel Osei", "Head of RevOps"], ["Meera Iyer", "Marketing Director"], ["Tom Becker", "COO"],
  ["Sofia Marin", "Procurement Lead"], ["Rahul Menon", "IT Director"], ["Grace Lin", "Founder & CEO"], ["Marcus Hill", "Ops Manager"],
  ["Elena Russo", "CFO"], ["Kevin Brooks", "Head of Growth"], ["Aisha Bello", "HR Director"], ["Lucas Weber", "Plant Manager"],
] as const;
