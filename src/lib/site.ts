import type { Industry } from "./types";

export const SITE = {
  name: "Datarivo Intelligence",
  short: "Datarivo",
  url: "https://datarivointelligence.com",
  description:
    "Verified B2B company and contact data, buying-intent signals, enrichment and custom lead lists — built for revenue teams that can't afford bad data.",
  email: "hello@datarivointelligence.com",
};

export const SOLUTIONS = [
  {
    slug: "b2b-data-solutions",
    name: "B2B Data Solutions",
    icon: "Database",
    blurb: "280M+ company profiles and 42M+ decision-makers, verified and refreshed continuously.",
    hero: "The B2B database your pipeline deserves.",
    points: ["Firmographic & technographic filters", "Verified emails & direct dials", "150+ markets covered", "Delivered via CSV, CRM or API"],
  },
  {
    slug: "lead-generation",
    name: "Lead Generation",
    icon: "Target",
    blurb: "Campaign-ready lead lists matched to your ICP, verified before they hit your inbox.",
    hero: "Leads that are ready to talk, not just ready to bounce.",
    points: ["ICP workshop & persona mapping", "Human-verified contacts", "Weekly fresh lead drops", "Bounce-back guarantee"],
  },
  {
    slug: "b2b-intelligence",
    name: "B2B Intelligence",
    icon: "BrainCircuit",
    blurb: "Account insights, org charts and market signals that tell you who to call and why now.",
    hero: "Know the account before the first call.",
    points: ["Org charts & buying committees", "Hiring, funding & tech-change signals", "Competitive account mapping", "Territory & TAM analysis"],
  },
  {
    slug: "buying-intent",
    name: "Buying Intent",
    icon: "TrendingUp",
    blurb: "Spot accounts actively researching your category and reach them before competitors do.",
    hero: "Find companies ready to buy — this week.",
    points: ["Topic-level intent surges", "Weekly intent scoring", "Account prioritization", "Signal-to-sequence playbooks"],
  },
  {
    slug: "data-enrichment",
    name: "Data Enrichment",
    icon: "Sparkles",
    blurb: "Fill gaps, fix decay and append 60+ attributes to the records you already own.",
    hero: "Turn half-empty CRM records into complete profiles.",
    points: ["60+ firmographic & contact fields", "Waterfall verification", "Scheduled CRM hygiene", "Real-time enrichment API"],
  },
  {
    slug: "custom-market-research",
    name: "Custom Market Research",
    icon: "LineChart",
    blurb: "Analyst-led research for GTM teams: market maps, sizing, segmentation and competitor intel.",
    hero: "Research your GTM team can actually act on.",
    points: ["TAM / SAM / SOM sizing", "Market maps & segmentation", "Competitor landscape reports", "Analyst-verified datasets"],
  },
] as const;

export const INDUSTRIES: Industry[] = [
  { slug: "automotive", name: "Automotive", short: "OEMs, dealers & suppliers", icon: "Car", companies: "640K+", contacts: "2.1M+", titles: ["Dealer Principal", "Fleet Manager", "Procurement Director", "Plant Manager"], useCases: ["Dealer network outreach", "Tier-1/2 supplier sourcing", "Fleet & EV programs"] },
  { slug: "banking-finance", name: "Banking & Finance", short: "Banks, credit unions & fintechs", icon: "Landmark", companies: "1.1M+", contacts: "3.8M+", titles: ["CFO", "Head of Compliance", "VP Treasury", "CIO"], useCases: ["Core banking modernization", "Wealth & advisory prospecting", "RegTech outreach"] },
  { slug: "construction", name: "Construction", short: "GCs, subs & developers", icon: "HardHat", companies: "2.4M+", contacts: "4.6M+", titles: ["Project Manager", "Estimator", "Owner", "Safety Director"], useCases: ["Bid & project lead lists", "Material supplier outreach", "Equipment rental targeting"] },
  { slug: "education", name: "Education", short: "K-12, higher-ed & edtech", icon: "GraduationCap", companies: "380K+", contacts: "2.9M+", titles: ["Superintendent", "Dean", "IT Director", "Procurement Officer"], useCases: ["District-level edtech sales", "Campus services outreach", "Enrollment marketing"] },
  { slug: "food-beverage", name: "Food & Beverage", short: "Brands, distributors & restaurants", icon: "UtensilsCrossed", companies: "1.6M+", contacts: "3.2M+", titles: ["Category Manager", "Owner/Operator", "Supply Chain Director", "Brand Manager"], useCases: ["Distributor partnerships", "Restaurant tech sales", "Co-packer sourcing"] },
  { slug: "healthcare", name: "Healthcare", short: "Hospitals, clinics & payers", icon: "HeartPulse", companies: "1.3M+", contacts: "5.4M+", titles: ["Practice Administrator", "CMIO", "Director of Nursing", "Revenue Cycle Director"], useCases: ["Health-IT prospecting", "Medical device outreach", "Physician group targeting"] },
  { slug: "manufacturing", name: "Manufacturing", short: "Discrete & process manufacturers", icon: "Factory", companies: "2.0M+", contacts: "5.9M+", titles: ["VP Operations", "Plant Manager", "Quality Director", "Purchasing Manager"], useCases: ["Industrial automation sales", "MRO supply outreach", "Reshoring initiatives"] },
  { slug: "oil-gas", name: "Oil & Gas", short: "Upstream, midstream & services", icon: "Fuel", companies: "210K+", contacts: "1.1M+", titles: ["Operations Superintendent", "HSE Manager", "Drilling Engineer", "Procurement Lead"], useCases: ["Oilfield services sales", "Energy transition projects", "Safety & compliance tech"] },
  { slug: "pharmaceuticals", name: "Pharmaceuticals", short: "Pharma, biotech & CROs", icon: "Pill", companies: "160K+", contacts: "1.4M+", titles: ["VP Clinical Operations", "QA Director", "Head of Regulatory", "Medical Affairs Lead"], useCases: ["CRO partnership outreach", "Lab & clinical software", "Commercial launch support"] },
  { slug: "real-estate", name: "Real Estate", short: "Brokers, developers & investors", icon: "Building2", companies: "2.8M+", contacts: "6.3M+", titles: ["Managing Broker", "Asset Manager", "Development Director", "Property Manager"], useCases: ["Investor & owner outreach", "PropTech sales", "Commercial leasing"] },
  { slug: "retail", name: "Retail", short: "Retailers, DTC & marketplaces", icon: "ShoppingBag", companies: "3.1M+", contacts: "5.0M+", titles: ["Merchandising Director", "Head of E-commerce", "Store Operations VP", "Buyer"], useCases: ["Wholesale & distribution", "Retail tech sales", "Brand partnerships"] },
  { slug: "travel-transport", name: "Travel & Transport", short: "Airlines, logistics & hospitality", icon: "Plane", companies: "920K+", contacts: "2.7M+", titles: ["Logistics Director", "Fleet Operations Manager", "Revenue Manager", "GM"], useCases: ["3PL & freight outreach", "Hospitality tech sales", "Corporate travel programs"] },
];

export const CLIENT_LOGOS = [
  "Garrett Discovery", "BlueXtrade", "Peacock Travel Group", "Expedia Group", "NextGen Capital", "Paynetworx",
  "Patriot Payback", "Therapy Wisdom", "TechObbit", "ThinkRoman", "Tormod", "Robert Abbey", "Performance AC", "Servicon USA",
];

export const STATS = [
  { value: 280, suffix: "M+", label: "Company profiles", delta: "+12% QoQ" },
  { value: 42, suffix: "M+", label: "Decision-makers", delta: "+18% new contacts" },
  { value: 150, suffix: "+", label: "Markets covered", delta: "+5 new markets" },
  { value: 98, suffix: "%", label: "Email accuracy", delta: "Above industry avg." },
];

// Placeholder testimonials — replace with real, approved customer quotes before launch.
export const TESTIMONIALS = [
  { quote: "We cut manual research by more than half. The lists arrive clean, segmented and ready for sequences.", name: "Manu Arora", role: "Head of Business Development", company: "NextGen Capital" },
  { quote: "Bounce rates dropped the first week we switched. Our SDRs finally trust the data in the CRM.", name: "Bob Smith", role: "BI Manager", company: "Paynetworx" },
  { quote: "The custom research team mapped our entire niche in days — something our team couldn't do in a quarter.", name: "Eva Green", role: "Operations Director", company: "Servicon USA" },
  { quote: "Intent signals plus verified direct dials is the combination we were missing. Connect rates are way up.", name: "Henry Ford", role: "Head of Sales", company: "TechObbit" },
  { quote: "Onboarding took a single call. They understood our ICP better than the last two vendors combined.", name: "Ivy Wilson", role: "Business Consultant", company: "ThinkRoman" },
  { quote: "Enrichment fixed years of CRM decay. Routing and scoring finally work the way we designed them.", name: "David Wright", role: "Technology Director", company: "Tormod" },
  { quote: "We expanded into three new verticals with lists that were accurate from day one.", name: "Grace Hall", role: "Marketing Specialist", company: "Peacock Travel Group" },
  { quote: "Reliable, structured data with a human team behind it. That's rare in this market.", name: "Jack Brown", role: "Performance Manager", company: "Performance AC" },
];

export const NAV = [
  { label: "Solutions", href: "/solutions", mega: "solutions" as const },
  { label: "Industries", href: "/industries", mega: "industries" as const },
  { label: "Compare", href: "/compare" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];
