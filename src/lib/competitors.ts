// Competitor data + generated comparison pages (Datarivo vs X, X vs Y, X alternatives).
//
// Editorial notes:
// - All vendor descriptions are based on publicly available information and are
//   intentionally neutral and hedged. Pricing is described qualitatively only.
// - Scores are subjective editorial ratings (1-5, half points allowed), not
//   measured statistics.

import type { Competitor, FeatureKey, ScoreKey, Support } from "@/lib/types";

export const COMPARISON_DISCLAIMER =
  "Comparisons are based on publicly available information (vendor websites, documentation and public reviews) as of December 2026. " +
  "Features, data coverage and pricing change frequently, and scores are subjective editorial ratings rather than measured results. " +
  "Please verify details directly with each vendor before purchasing. All product names, logos and trademarks belong to their respective owners; " +
  "their use here does not imply endorsement or affiliation.";

export const FEATURE_LABELS: Record<FeatureKey, string> = {
  companyData: "Firmographic / company data",
  contactData: "B2B contact data (emails)",
  phoneNumbers: "Direct dials & mobile numbers",
  intentData: "Buying-intent signals",
  technographics: "Technographics",
  enrichmentApi: "Enrichment API",
  crmSync: "Native CRM sync",
  customListBuild: "Custom list building service",
  humanVerified: "Human-verified records",
  marketResearch: "Custom market research",
  globalCoverage: "Global coverage",
  monthlyPlans: "Monthly / flexible plans",
  gdprCcpa: "GDPR & CCPA program",
  dedicatedSupport: "Dedicated account support",
};

export const SCORE_LABELS: Record<ScoreKey, string> = {
  accuracy: "Data accuracy",
  coverage: "Coverage",
  ease: "Ease of use",
  value: "Value for money",
  support: "Support",
  flexibility: "Flexibility",
};

export const SUPPORT_LABELS: Record<Support, string> = {
  yes: "Yes",
  partial: "Partial",
  no: "No",
  addon: "Add-on",
};

const FEATURE_KEYS = Object.keys(FEATURE_LABELS) as FeatureKey[];
const SCORE_KEYS = Object.keys(SCORE_LABELS) as ScoreKey[];

/** Build a full feature map; anything not listed defaults to "no". */
function F(map: Partial<Record<FeatureKey, Support>>): Record<FeatureKey, Support> {
  const out = {} as Record<FeatureKey, Support>;
  for (const k of FEATURE_KEYS) out[k] = map[k] ?? "no";
  return out;
}

function S(
  accuracy: number,
  coverage: number,
  ease: number,
  value: number,
  support: number,
  flexibility: number,
): Record<ScoreKey, number> {
  return { accuracy, coverage, ease, value, support, flexibility };
}

// ---------------------------------------------------------------------------
// Datarivo
// ---------------------------------------------------------------------------

export const DATARIVO: Competitor = {
  slug: "datarivo",
  name: "Datarivo",
  tagline:
    "B2B data partner combining verified company and contact data with human-verified custom lists, enrichment, intent signals and custom market research.",
  category: "B2B data & research provider",
  pricingModel: "Monthly plans plus custom, project-based engagements",
  bestFor:
    "GTM teams that want accurate, human-verified data and custom research built around a specific ICP, without a long platform contract",
  strengths: [
    "Human-verified custom B2B lists built to a defined ICP",
    "Custom market research and industry databases alongside contact data",
    "Monthly and custom plans rather than only long annual contracts",
    "Data enrichment and buying-intent signals delivered in CRM-ready formats",
    "Hands-on, dedicated support and GDPR/CCPA-aware data handling",
  ],
  limitations: [
    "A smaller, newer brand than the large sales-intelligence platforms",
    "Less self-serve tooling (e.g. no browser extension or large always-on search UI) than big platforms",
    "Custom lists and research projects take turnaround time rather than being instant",
    "Fewer native integrations; some workflows may rely on file delivery or API batches",
  ],
  features: F({
    companyData: "yes",
    contactData: "yes",
    phoneNumbers: "yes",
    intentData: "yes",
    technographics: "partial",
    enrichmentApi: "partial",
    crmSync: "partial",
    customListBuild: "yes",
    humanVerified: "yes",
    marketResearch: "yes",
    globalCoverage: "partial",
    monthlyPlans: "yes",
    gdprCcpa: "yes",
    dedicatedSupport: "yes",
  }),
  scores: S(4.5, 3.5, 4, 4.5, 5, 5),
};

// ---------------------------------------------------------------------------
// Competitors
// ---------------------------------------------------------------------------

export const COMPETITORS: Competitor[] = [
  {
    slug: "zoominfo",
    name: "ZoomInfo",
    tagline:
      "Large go-to-market intelligence platform with company, contact, intent and technographic data plus sales and marketing workflow tools.",
    category: "Sales intelligence platform",
    founded: "2007",
    hq: "Vancouver, Washington, USA",
    pricingModel: "Quote-based annual contracts; tiers and add-ons vary",
    bestFor: "Mid-market and enterprise teams that want an all-in-one GTM data platform, especially for North America",
    strengths: [
      "Very broad company and contact database, particularly for North America",
      "Intent, technographic and org-chart data within one platform",
      "Deep integrations with major CRMs and sales engagement tools",
      "Mature enterprise features for admin, governance and workflows",
    ],
    limitations: [
      "Pricing is quote-based and some users report it can be high for small teams",
      "Annual contracts may be less flexible than monthly options",
      "Some users report data quality varies by region and segment",
      "The breadth of the platform may require onboarding time",
    ],
    features: F({
      companyData: "yes",
      contactData: "yes",
      phoneNumbers: "yes",
      intentData: "yes",
      technographics: "yes",
      enrichmentApi: "yes",
      crmSync: "yes",
      customListBuild: "partial",
      humanVerified: "partial",
      globalCoverage: "partial",
      gdprCcpa: "yes",
      dedicatedSupport: "yes",
    }),
    scores: S(4, 5, 3.5, 3, 4, 3),
  },
  {
    slug: "apollo",
    name: "Apollo.io",
    tagline:
      "Sales intelligence and engagement platform combining a B2B contact database with sequencing, dialer and pipeline tools.",
    category: "Sales intelligence & engagement platform",
    founded: "2015",
    hq: "San Francisco, California, USA",
    pricingModel: "Free tier; paid plans per seat, published on site (monthly or annual)",
    bestFor: "Startups and SMB sales teams that want data and outbound sequencing in one affordable tool",
    strengths: [
      "Generous free tier and transparent self-serve pricing",
      "Database plus built-in email sequencing and dialer",
      "Easy self-serve onboarding and Chrome extension",
      "Integrations with popular CRMs",
    ],
    limitations: [
      "Some users report email and phone accuracy can vary by segment",
      "Credit limits on lower tiers may constrain heavy prospecting",
      "Support on lower tiers is mostly self-serve",
      "Coverage outside North America may be thinner for some regions",
    ],
    features: F({
      companyData: "yes",
      contactData: "yes",
      phoneNumbers: "yes",
      intentData: "partial",
      technographics: "yes",
      enrichmentApi: "yes",
      crmSync: "yes",
      globalCoverage: "partial",
      monthlyPlans: "yes",
      gdprCcpa: "yes",
      dedicatedSupport: "partial",
    }),
    scores: S(3.5, 4.5, 4.5, 4.5, 3, 4),
  },
  {
    slug: "lusha",
    name: "Lusha",
    tagline: "Self-serve B2B contact data platform known for quick email and phone lookups via a browser extension.",
    category: "Contact data platform",
    founded: "2016",
    pricingModel: "Free tier; credit-based paid plans per seat, published on site",
    bestFor: "SMB sales reps who need fast contact lookups from LinkedIn and company websites",
    strengths: [
      "Simple, fast browser extension for contact lookups",
      "Transparent self-serve pricing with monthly options",
      "Good ease of use with minimal onboarding",
      "CRM integrations and basic enrichment",
    ],
    limitations: [
      "Credit-based model may get expensive at higher volumes",
      "Intent and technographic depth may be lighter than enterprise platforms",
      "Some users report phone coverage varies by country",
      "Limited custom research or managed list services",
    ],
    features: F({
      companyData: "yes",
      contactData: "yes",
      phoneNumbers: "yes",
      intentData: "partial",
      technographics: "partial",
      enrichmentApi: "yes",
      crmSync: "yes",
      globalCoverage: "partial",
      monthlyPlans: "yes",
      gdprCcpa: "yes",
      dedicatedSupport: "partial",
    }),
    scores: S(3.5, 3.5, 4.5, 3.5, 3.5, 3.5),
  },
  {
    slug: "cognism",
    name: "Cognism",
    tagline:
      "B2B data provider with a strong European footprint, phone-verified mobile numbers and a compliance-first positioning.",
    category: "Sales intelligence platform",
    founded: "2015",
    hq: "London, United Kingdom",
    pricingModel: "Quote-based annual contracts",
    bestFor: "Teams selling into EMEA that prioritise compliant data and verified mobile numbers",
    strengths: [
      "Strong coverage in the UK and Europe",
      "Phone-verified mobile numbers on a subset of records",
      "Compliance-focused positioning, including do-not-call list checks",
      "Intent data via partnership and CRM integrations",
    ],
    limitations: [
      "Quote-based pricing; may be less accessible for very small teams",
      "Some users report North American coverage is thinner than EMEA",
      "Annual contracts may reduce flexibility",
      "Limited custom research services",
    ],
    features: F({
      companyData: "yes",
      contactData: "yes",
      phoneNumbers: "yes",
      intentData: "yes",
      technographics: "yes",
      enrichmentApi: "yes",
      crmSync: "yes",
      humanVerified: "partial",
      globalCoverage: "yes",
      gdprCcpa: "yes",
      dedicatedSupport: "yes",
    }),
    scores: S(4, 4, 4, 3.5, 4, 3),
  },
  {
    slug: "seamless-ai",
    name: "Seamless.AI",
    tagline: "Real-time contact search engine that finds emails and phone numbers for B2B prospects.",
    category: "Contact data platform",
    founded: "2015",
    hq: "Columbus, Ohio, USA",
    pricingModel: "Free trial credits; paid plans quote-based, often annual",
    bestFor: "High-volume outbound teams that want on-demand contact search",
    strengths: [
      "Real-time search approach to finding contacts",
      "Browser extension and list-building workflows",
      "Can return large volumes of contacts quickly",
      "Integrations with common CRMs",
    ],
    limitations: [
      "Some users report mixed accuracy on emails and phone numbers",
      "Some users report contract and renewal terms need careful review",
      "Intent and technographic data are less central to the product",
      "Coverage outside North America may vary",
    ],
    features: F({
      companyData: "yes",
      contactData: "yes",
      phoneNumbers: "yes",
      intentData: "partial",
      technographics: "partial",
      enrichmentApi: "partial",
      crmSync: "yes",
      globalCoverage: "partial",
      gdprCcpa: "partial",
      dedicatedSupport: "partial",
    }),
    scores: S(3, 4, 4, 3, 3, 3),
  },
  {
    slug: "uplead",
    name: "UpLead",
    tagline: "Self-serve B2B prospecting database with real-time email verification and firmographic filters.",
    category: "Contact data platform",
    founded: "2017",
    pricingModel: "Free trial; monthly and annual self-serve plans, published on site",
    bestFor: "Small teams that want a straightforward, self-serve prospect database with verified emails",
    strengths: [
      "Real-time email verification at export",
      "Simple, transparent self-serve plans",
      "Technographic and firmographic filters",
      "Easy to learn interface",
    ],
    limitations: [
      "Database is smaller than the largest platforms",
      "Phone coverage may be lighter than specialist mobile providers",
      "Limited managed or custom research services",
      "Intent data is more basic than dedicated intent vendors",
    ],
    features: F({
      companyData: "yes",
      contactData: "yes",
      phoneNumbers: "partial",
      intentData: "partial",
      technographics: "yes",
      enrichmentApi: "yes",
      crmSync: "yes",
      globalCoverage: "partial",
      monthlyPlans: "yes",
      gdprCcpa: "yes",
      dedicatedSupport: "partial",
    }),
    scores: S(4, 3, 4.5, 4, 3.5, 4),
  },
  {
    slug: "rocketreach",
    name: "RocketReach",
    tagline: "Contact lookup tool for finding professional emails, phone numbers and social profiles.",
    category: "Contact data platform",
    pricingModel: "Free lookups; self-serve plans published on site, plus team and API plans",
    bestFor: "Individuals and small teams doing targeted contact lookups, including outside sales (recruiting, PR)",
    strengths: [
      "Broad person-level lookup coverage",
      "Self-serve plans and API access",
      "Browser extension for quick lookups",
      "Useful beyond sales, e.g. recruiting and PR outreach",
    ],
    limitations: [
      "Some users report phone numbers are less consistent than emails",
      "Lookup-credit limits may constrain bulk use",
      "Intent and advanced account data are limited",
      "Limited managed services",
    ],
    features: F({
      companyData: "yes",
      contactData: "yes",
      phoneNumbers: "yes",
      technographics: "partial",
      enrichmentApi: "yes",
      crmSync: "yes",
      globalCoverage: "yes",
      monthlyPlans: "yes",
      gdprCcpa: "partial",
      dedicatedSupport: "partial",
    }),
    scores: S(3.5, 4, 4, 3.5, 3, 3.5),
  },
  {
    slug: "hunter",
    name: "Hunter",
    tagline: "Email finder and verifier that discovers professional email addresses from domains and names.",
    category: "Email finder & verification tool",
    pricingModel: "Free tier; monthly and annual self-serve plans, published on site",
    bestFor: "Teams that mainly need to find and verify work emails, with simple cold-email tooling",
    strengths: [
      "Focused, easy-to-use email finder and verifier",
      "Transparent pricing with a free tier",
      "Well-documented API",
      "Built-in lightweight cold-email campaigns",
    ],
    limitations: [
      "Does not focus on phone numbers",
      "Firmographic and intent data are limited compared with full platforms",
      "Email patterns may be inferred rather than confirmed for some contacts",
      "No managed list-building or research services",
    ],
    features: F({
      companyData: "partial",
      contactData: "yes",
      enrichmentApi: "yes",
      crmSync: "partial",
      globalCoverage: "yes",
      monthlyPlans: "yes",
      gdprCcpa: "yes",
    }),
    scores: S(4, 3, 5, 4.5, 3, 3.5),
  },
  {
    slug: "lead411",
    name: "Lead411",
    tagline: "B2B contact database with direct dials, verified emails and bundled intent and trigger-event data.",
    category: "Sales intelligence platform",
    pricingModel: "Free trial; self-serve and quote-based plans",
    bestFor: "SMB and mid-market teams wanting contact data plus intent signals at a moderate price point",
    strengths: [
      "Contact data with direct dials and verified emails",
      "Intent and growth/trigger signals included in plans",
      "Relatively simple pricing structure",
      "CRM integrations",
    ],
    limitations: [
      "Smaller brand and ecosystem than the largest platforms",
      "Some users report the interface feels dated",
      "Coverage is strongest in North America",
      "Limited custom research services",
    ],
    features: F({
      companyData: "yes",
      contactData: "yes",
      phoneNumbers: "yes",
      intentData: "yes",
      technographics: "partial",
      enrichmentApi: "partial",
      crmSync: "yes",
      globalCoverage: "partial",
      monthlyPlans: "partial",
      gdprCcpa: "partial",
      dedicatedSupport: "partial",
    }),
    scores: S(3.5, 3.5, 3.5, 4, 3.5, 3.5),
  },
  {
    slug: "kaspr",
    name: "Kaspr",
    tagline: "LinkedIn-focused prospecting extension for finding emails and phone numbers, popular in Europe.",
    category: "Contact data platform",
    founded: "2018",
    pricingModel: "Free tier; monthly and annual self-serve plans, published on site",
    bestFor: "European SDRs who prospect primarily from LinkedIn",
    strengths: [
      "Lightweight LinkedIn browser extension",
      "Good European phone coverage for its price point",
      "Self-serve monthly plans",
      "Quick setup",
    ],
    limitations: [
      "Workflow is centred on LinkedIn",
      "Limited intent and technographic data",
      "Bulk enrichment and API options may be limited on lower tiers",
      "Coverage outside Europe may be thinner",
    ],
    features: F({
      companyData: "partial",
      contactData: "yes",
      phoneNumbers: "yes",
      enrichmentApi: "partial",
      crmSync: "yes",
      globalCoverage: "partial",
      monthlyPlans: "yes",
      gdprCcpa: "yes",
      dedicatedSupport: "partial",
    }),
    scores: S(3.5, 3, 4.5, 4, 3, 3.5),
  },
  {
    slug: "dealfront",
    name: "Dealfront",
    tagline:
      "European go-to-market platform (formed from Echobot and Leadfeeder) combining company data, contacts and website visitor identification.",
    category: "Sales intelligence platform",
    pricingModel: "Free tier for visitor tracking; paid plans per module, partly published",
    bestFor: "European B2B teams that want company data plus website-visitor intent",
    strengths: [
      "Strong European company data",
      "Website visitor identification (Leadfeeder heritage)",
      "GDPR-focused positioning",
      "Modular plans",
    ],
    limitations: [
      "Contact-level coverage may be thinner outside Europe",
      "Phone number coverage may vary by country",
      "Multiple modules can make pricing comparisons complex",
      "Limited custom research services",
    ],
    features: F({
      companyData: "yes",
      contactData: "yes",
      phoneNumbers: "partial",
      intentData: "yes",
      technographics: "partial",
      enrichmentApi: "partial",
      crmSync: "yes",
      globalCoverage: "partial",
      monthlyPlans: "partial",
      gdprCcpa: "yes",
      dedicatedSupport: "partial",
    }),
    scores: S(4, 3.5, 4, 3.5, 3.5, 3.5),
  },
  {
    slug: "leadiq",
    name: "LeadIQ",
    tagline: "Prospecting workflow tool for capturing contacts from LinkedIn into CRMs and sequences, with job-change tracking.",
    category: "Prospecting workflow tool",
    founded: "2015",
    hq: "San Francisco, California, USA",
    pricingModel: "Free tier; per-seat paid plans, some published, enterprise quote-based",
    bestFor: "SDR teams that want fast prospect capture into Salesforce, HubSpot or sales engagement tools",
    strengths: [
      "Smooth capture from LinkedIn to CRM and sequencers",
      "Job-change tracking for warm outreach",
      "AI-assisted personalisation features",
      "Easy rep adoption",
    ],
    limitations: [
      "Less suited to large bulk list building",
      "Account-level intent and technographics are limited",
      "Credit limits may constrain heavy users",
      "No managed research services",
    ],
    features: F({
      companyData: "partial",
      contactData: "yes",
      phoneNumbers: "yes",
      intentData: "partial",
      enrichmentApi: "partial",
      crmSync: "yes",
      globalCoverage: "partial",
      monthlyPlans: "partial",
      gdprCcpa: "yes",
      dedicatedSupport: "partial",
    }),
    scores: S(3.5, 3.5, 4.5, 3.5, 3.5, 3.5),
  },
  {
    slug: "salesintel",
    name: "SalesIntel",
    tagline: "B2B data provider emphasising human-verified contacts, with intent data and a research-on-demand service.",
    category: "Sales intelligence platform",
    founded: "2018",
    hq: "Reston, Virginia, USA",
    pricingModel: "Quote-based plans, typically annual",
    bestFor: "North American teams that value human-verified contacts and on-demand research",
    strengths: [
      "Human-verified contact records",
      "Research-on-demand service for missing contacts",
      "Intent and technographic data",
      "CRM integrations and enrichment",
    ],
    limitations: [
      "Coverage is strongest in North America",
      "Quote-based pricing; may be less accessible for very small teams",
      "Human-verified subset is smaller than total database",
      "Some users report the interface has a learning curve",
    ],
    features: F({
      companyData: "yes",
      contactData: "yes",
      phoneNumbers: "yes",
      intentData: "yes",
      technographics: "yes",
      enrichmentApi: "yes",
      crmSync: "yes",
      customListBuild: "partial",
      humanVerified: "yes",
      globalCoverage: "partial",
      gdprCcpa: "yes",
      dedicatedSupport: "yes",
    }),
    scores: S(4, 3.5, 3.5, 3.5, 4, 3.5),
  },
  {
    slug: "clay",
    name: "Clay",
    tagline:
      "Data orchestration and enrichment workspace that chains many third-party data providers and AI research steps together.",
    category: "Data enrichment & orchestration",
    founded: "2017",
    hq: "New York, New York, USA",
    pricingModel: "Free tier; credit-based monthly and annual plans, published on site",
    bestFor: "Technical GTM/RevOps teams building custom enrichment and waterfall workflows",
    strengths: [
      "Waterfall enrichment across many data providers",
      "Very flexible spreadsheet-style workflows and AI research agents",
      "Strong integrations and automation options",
      "Active community and templates",
    ],
    limitations: [
      "May require significant setup and technical skill",
      "Credit costs can be hard to predict for complex workflows",
      "Data quality depends on the underlying providers used",
      "Not a proprietary database on its own",
    ],
    features: F({
      companyData: "yes",
      contactData: "partial",
      phoneNumbers: "partial",
      intentData: "partial",
      technographics: "partial",
      enrichmentApi: "yes",
      crmSync: "yes",
      customListBuild: "partial",
      globalCoverage: "yes",
      monthlyPlans: "yes",
      gdprCcpa: "partial",
      dedicatedSupport: "partial",
    }),
    scores: S(3.5, 4.5, 3, 3.5, 3.5, 5),
  },
  {
    slug: "bombora",
    name: "Bombora",
    tagline: "B2B intent data provider built on a data co-op that measures company-level content consumption by topic.",
    category: "Intent data provider",
    founded: "2014",
    hq: "New York, New York, USA",
    pricingModel: "Quote-based; often accessed via partner platforms",
    bestFor: "Marketing and ABM teams that want company-level topic intent to prioritise accounts",
    strengths: [
      "Widely used company-level intent data",
      "Large topic taxonomy",
      "Available through many partner platforms",
      "Useful for account prioritisation and ABM",
    ],
    limitations: [
      "Does not provide contact-level emails or phone numbers",
      "Intent signals need to be combined with contact data to act on",
      "Quote-based pricing",
      "May require analysis to turn signals into pipeline",
    ],
    features: F({
      companyData: "partial",
      intentData: "yes",
      enrichmentApi: "partial",
      crmSync: "partial",
      globalCoverage: "partial",
      gdprCcpa: "yes",
      dedicatedSupport: "yes",
    }),
    scores: S(4, 3.5, 3.5, 3.5, 4, 3),
  },
  {
    slug: "6sense",
    name: "6sense",
    tagline: "Account-based marketing and revenue platform using intent, predictive analytics and AI to prioritise accounts.",
    category: "ABM & intent platform",
    founded: "2013",
    hq: "San Francisco, California, USA",
    pricingModel: "Quote-based annual contracts; limited free tier",
    bestFor: "Mid-market and enterprise B2B teams running account-based programmes",
    strengths: [
      "Predictive account scoring and buying-stage insights",
      "Intent data combined with advertising and orchestration",
      "Company and contact data available within the platform",
      "Enterprise-grade integrations",
    ],
    limitations: [
      "Often requires meaningful implementation and admin effort",
      "Quote-based pricing; may be a large investment for small teams",
      "Some users report contact data is less central than in dedicated databases",
      "Value depends on adoption across sales and marketing",
    ],
    features: F({
      companyData: "yes",
      contactData: "yes",
      phoneNumbers: "partial",
      intentData: "yes",
      technographics: "yes",
      enrichmentApi: "yes",
      crmSync: "yes",
      globalCoverage: "partial",
      gdprCcpa: "yes",
      dedicatedSupport: "yes",
    }),
    scores: S(3.5, 4, 3, 3, 4, 3),
  },
  {
    slug: "dnb-hoovers",
    name: "D&B Hoovers",
    tagline:
      "Dun & Bradstreet's sales intelligence product built on its global commercial database and corporate linkage data.",
    category: "Company data & sales intelligence",
    founded: "1841",
    hq: "Jacksonville, Florida, USA",
    pricingModel: "Quote-based annual contracts",
    bestFor: "Enterprises needing global firmographics, corporate hierarchies and risk-aware account data",
    strengths: [
      "Very broad global company coverage",
      "Corporate family trees and D-U-N-S based identifiers",
      "Financial and risk context on companies",
      "Long-standing enterprise data provider",
    ],
    limitations: [
      "Contact-level data may be less of a focus than firmographics",
      "Some users report the interface is less modern than newer tools",
      "Quote-based pricing and annual contracts",
      "May require configuration to fit outbound workflows",
    ],
    features: F({
      companyData: "yes",
      contactData: "yes",
      phoneNumbers: "partial",
      intentData: "partial",
      technographics: "partial",
      enrichmentApi: "yes",
      crmSync: "yes",
      globalCoverage: "yes",
      gdprCcpa: "yes",
      dedicatedSupport: "yes",
    }),
    scores: S(4, 5, 3, 3, 3.5, 3),
  },
  {
    slug: "demandbase",
    name: "Demandbase",
    tagline: "Account-based go-to-market platform combining account intelligence, intent, advertising and B2B data.",
    category: "ABM & intent platform",
    founded: "2006",
    hq: "San Francisco, California, USA",
    pricingModel: "Quote-based annual contracts",
    bestFor: "Enterprise marketing teams running ABM with integrated advertising and account data",
    strengths: [
      "Account intelligence and intent in one ABM platform",
      "B2B advertising and orchestration capabilities",
      "Company and contact data (including from acquired data businesses)",
      "Enterprise integrations",
    ],
    limitations: [
      "Implementation can be involved",
      "Quote-based pricing; generally oriented to larger budgets",
      "Some users report a learning curve",
      "Less suited to simple, ad-hoc contact lookups",
    ],
    features: F({
      companyData: "yes",
      contactData: "yes",
      phoneNumbers: "partial",
      intentData: "yes",
      technographics: "yes",
      enrichmentApi: "yes",
      crmSync: "yes",
      globalCoverage: "partial",
      gdprCcpa: "yes",
      dedicatedSupport: "yes",
    }),
    scores: S(3.5, 4, 3, 3, 4, 3),
  },
  {
    slug: "clearbit",
    name: "Clearbit (HubSpot Breeze Intelligence)",
    tagline:
      "Company and contact enrichment, now offered by HubSpot as Breeze Intelligence inside the HubSpot platform.",
    category: "Data enrichment & orchestration",
    founded: "2015",
    pricingModel: "Credit-based add-on to HubSpot subscriptions",
    bestFor: "HubSpot customers who want native firmographic enrichment and form shortening",
    strengths: [
      "Native enrichment inside HubSpot",
      "Firmographic and technographic attributes",
      "Website visitor company identification and buyer intent in HubSpot",
      "Form shortening for inbound conversion",
    ],
    limitations: [
      "Primarily designed for HubSpot users after the acquisition",
      "Standalone API access may be more limited than before",
      "Phone and direct-dial data are not a core focus",
      "No custom research services",
    ],
    features: F({
      companyData: "yes",
      contactData: "partial",
      intentData: "partial",
      technographics: "yes",
      enrichmentApi: "partial",
      crmSync: "partial",
      globalCoverage: "yes",
      monthlyPlans: "partial",
      gdprCcpa: "yes",
      dedicatedSupport: "partial",
    }),
    scores: S(4, 4, 4.5, 3.5, 3.5, 2.5),
  },
  {
    slug: "snov-io",
    name: "Snov.io",
    tagline: "Self-serve sales automation suite with email finder, verifier, drip campaigns and a lightweight CRM.",
    category: "Email finder & verification tool",
    pricingModel: "Free tier; monthly and annual self-serve plans, published on site",
    bestFor: "Small teams and founders who want low-cost email finding plus outreach automation",
    strengths: [
      "Affordable self-serve plans with a free tier",
      "Email finder, verifier and campaigns in one tool",
      "Browser extension and API",
      "Simple setup",
    ],
    limitations: [
      "Phone number data is limited",
      "Firmographic depth is lighter than dedicated data platforms",
      "Some users report email find rates vary by industry",
      "No managed research or list-building services",
    ],
    features: F({
      companyData: "partial",
      contactData: "yes",
      phoneNumbers: "partial",
      technographics: "partial",
      enrichmentApi: "yes",
      crmSync: "yes",
      globalCoverage: "yes",
      monthlyPlans: "yes",
      gdprCcpa: "yes",
    }),
    scores: S(3.5, 3, 4.5, 4.5, 3, 3.5),
  },
  {
    slug: "contactout",
    name: "ContactOut",
    tagline: "Contact finder for emails and phone numbers, widely used by recruiters as well as sales teams.",
    category: "Contact data platform",
    pricingModel: "Free tier; monthly and annual self-serve plans, plus team plans",
    bestFor: "Recruiters and sales reps finding personal and work emails from LinkedIn profiles",
    strengths: [
      "Popular browser extension with strong recruiter adoption",
      "Personal and work email discovery",
      "Self-serve plans with monthly options",
      "API available on higher tiers",
    ],
    limitations: [
      "Company-level and intent data are limited",
      "Best suited to individual lookups rather than account intelligence",
      "Some users report phone coverage varies by region",
      "No custom research services",
    ],
    features: F({
      companyData: "partial",
      contactData: "yes",
      phoneNumbers: "yes",
      enrichmentApi: "partial",
      crmSync: "partial",
      globalCoverage: "yes",
      monthlyPlans: "yes",
      gdprCcpa: "partial",
      dedicatedSupport: "partial",
    }),
    scores: S(3.5, 4, 4.5, 3.5, 3, 3),
  },
  {
    slug: "swordfish",
    name: "Swordfish",
    tagline: "Contact finder focused on mobile numbers and emails for sales and recruiting outreach.",
    category: "Contact data platform",
    pricingModel: "Free trial; self-serve plans, published on site",
    bestFor: "Reps and recruiters who prioritise reaching people by mobile phone",
    strengths: [
      "Emphasis on mobile number discovery",
      "Browser extension for quick lookups",
      "Self-serve plans",
      "Simple workflow",
    ],
    limitations: [
      "Smaller brand and ecosystem",
      "Firmographic, intent and technographic data are limited",
      "Integrations are narrower than large platforms",
      "No managed research services",
    ],
    features: F({
      companyData: "partial",
      contactData: "yes",
      phoneNumbers: "yes",
      enrichmentApi: "partial",
      crmSync: "partial",
      globalCoverage: "partial",
      monthlyPlans: "yes",
      gdprCcpa: "partial",
    }),
    scores: S(3.5, 3, 4, 3.5, 3, 3),
  },
  {
    slug: "datanyze",
    name: "Datanyze",
    tagline: "Lightweight contact lookup browser extension, now part of ZoomInfo, with roots in technographic data.",
    category: "Contact data platform",
    pricingModel: "Free trial; low-cost monthly self-serve plans",
    bestFor: "Individual reps who want an inexpensive contact lookup extension",
    strengths: [
      "Inexpensive and simple Chrome extension",
      "Monthly plans",
      "Backed by ZoomInfo's data",
      "Minimal setup",
    ],
    limitations: [
      "Feature set is much narrower than full platforms",
      "Limited bulk export and enrichment",
      "Intent data not included",
      "Limited integrations and support options",
    ],
    features: F({
      companyData: "partial",
      contactData: "yes",
      phoneNumbers: "yes",
      technographics: "partial",
      crmSync: "partial",
      globalCoverage: "partial",
      monthlyPlans: "yes",
      gdprCcpa: "yes",
    }),
    scores: S(3.5, 3.5, 4.5, 4, 2.5, 2.5),
  },
];

// ---------------------------------------------------------------------------
// Lookups
// ---------------------------------------------------------------------------

const ALL: Competitor[] = [DATARIVO, ...COMPETITORS];

export function getCompetitor(slug: string): Competitor | undefined {
  return ALL.find((c) => c.slug === slug);
}

// ---------------------------------------------------------------------------
// Comparison pages
// ---------------------------------------------------------------------------

export type ComparisonPage = {
  slug: string;
  kind: "vs-datarivo" | "vs-pair" | "alternatives";
  title: string;
  h1: string;
  description: string;
  keyword: string;
  a: Competitor;
  b?: Competitor;
};

const YEAR = "2026";

/** Short display name, e.g. "Clearbit (HubSpot Breeze Intelligence)" -> "Clearbit". */
function shortName(c: Competitor): string {
  return c.name.replace(/\s*\(.*\)\s*$/, "");
}

function kw(c: Competitor): string {
  return shortName(c).toLowerCase();
}

function clip(s: string, max = 160): string {
  if (s.length <= max) return s;
  const cut = s.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.\s]+$/, "") + "…";
}

function vsPage(a: Competitor, b: Competitor, kind: "vs-datarivo" | "vs-pair"): ComparisonPage {
  const an = shortName(a);
  const bn = shortName(b);
  return {
    slug: `${a.slug}-vs-${b.slug}`,
    kind,
    title: `${an} vs ${bn} (${YEAR}): Features, Data & Pricing Compared`,
    h1: `${an} vs ${bn}`,
    description: clip(
      `${an} vs ${bn}: compare data coverage, phone numbers, intent signals, integrations, pricing models and editorial scores to pick the right B2B data provider in ${YEAR}.`,
    ),
    keyword: `${kw(a)} vs ${kw(b)}`,
    a,
    b,
  };
}

function alternativesPage(c: Competitor): ComparisonPage {
  const n = shortName(c);
  return {
    slug: `${c.slug}-alternatives`,
    kind: "alternatives",
    title: `Best ${n} Alternatives in ${YEAR}`,
    h1: `The best ${n} alternatives in ${YEAR}`,
    description: clip(
      `Looking for ${n} alternatives? Compare similar B2B data and sales-intelligence tools by features, pricing model, coverage and best-fit use case.`,
    ),
    keyword: `${kw(c)} alternatives`,
    a: c,
  };
}

let cache: ComparisonPage[] | null = null;

export function getAllComparisons(): ComparisonPage[] {
  if (cache) return cache;
  const pages: ComparisonPage[] = [];
  for (const c of COMPETITORS) pages.push(vsPage(DATARIVO, c, "vs-datarivo"));
  const sorted = [...COMPETITORS].sort((x, y) => x.slug.localeCompare(y.slug));
  for (let i = 0; i < sorted.length; i++) {
    for (let j = i + 1; j < sorted.length; j++) {
      pages.push(vsPage(sorted[i], sorted[j], "vs-pair"));
    }
  }
  for (const c of COMPETITORS) pages.push(alternativesPage(c));
  cache = pages;
  return pages;
}

export function getComparison(slug: string): ComparisonPage | undefined {
  return getAllComparisons().find((p) => p.slug === slug);
}

// ---------------------------------------------------------------------------
// Similarity / alternatives
// ---------------------------------------------------------------------------

function supportValue(s: Support): number {
  return s === "yes" ? 1 : s === "addon" ? 0.75 : s === "partial" ? 0.5 : 0;
}

function similarity(a: Competitor, b: Competitor): number {
  let score = 0;
  if (a.category === b.category) score += 4;
  for (const k of FEATURE_KEYS) {
    score += 1 - Math.abs(supportValue(a.features[k]) - supportValue(b.features[k]));
  }
  for (const k of SCORE_KEYS) {
    score += (4 - Math.abs(a.scores[k] - b.scores[k])) / 8;
  }
  return score;
}

/** Datarivo first, then the most similar competitors by category, features and scores. */
export function getAlternativesFor(c: Competitor, n = 8): Competitor[] {
  const others = COMPETITORS.filter((x) => x.slug !== c.slug)
    .map((x) => ({ x, s: similarity(c, x) }))
    .sort((p, q) => q.s - p.s || p.x.slug.localeCompare(q.x.slug))
    .map((p) => p.x);
  const list = c.slug === DATARIVO.slug ? others : [DATARIVO, ...others];
  return list.slice(0, Math.max(0, n));
}

// ---------------------------------------------------------------------------
// Verdict
// ---------------------------------------------------------------------------

/** Lowercase the first letter unless the first word is an acronym (B2B, GTM, SMB...). */
function lowerFirst(s: string): string {
  if (/^[A-Z0-9&]{2,}\b/.test(s) || /^[A-Z][A-Z0-9]/.test(s)) return s;
  return s.charAt(0).toLowerCase() + s.slice(1);
}

function listJoin(items: string[]): string {
  if (items.length <= 1) return items.join("");
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

function avgScore(c: Competitor): number {
  return SCORE_KEYS.reduce((sum, k) => sum + c.scores[k], 0) / SCORE_KEYS.length;
}

/** Score keys where `a` leads `b` by at least `min`, largest gap first. */
function scoreLeads(a: Competitor, b: Competitor, min = 0.5): ScoreKey[] {
  return SCORE_KEYS.filter((k) => a.scores[k] - b.scores[k] >= min).sort(
    (x, y) => a.scores[y] - b.scores[y] - (a.scores[x] - b.scores[x]) || SCORE_KEYS.indexOf(x) - SCORE_KEYS.indexOf(y),
  );
}

/** Feature keys where `a` has clearly stronger support than `b`. */
function featureLeads(a: Competitor, b: Competitor): FeatureKey[] {
  return FEATURE_KEYS.filter((k) => supportValue(a.features[k]) - supportValue(b.features[k]) >= 0.5);
}

function choosePoints(a: Competitor, b: Competitor): string[] {
  const points: string[] = [`Your team fits its sweet spot: ${lowerFirst(a.bestFor)}`];

  const feats = featureLeads(a, b).slice(0, 3);
  if (feats.length) {
    points.push(
      `You need stronger support for ${listJoin(feats.map((k) => lowerFirst(FEATURE_LABELS[k])))}`,
    );
  }
  const leads = scoreLeads(a, b).slice(0, 2);
  if (leads.length) {
    points.push(
      `You weight ${listJoin(leads.map((k) => lowerFirst(SCORE_LABELS[k])))} highly (rated ${listJoin(
        leads.map((k) => `${a.scores[k]} vs ${b.scores[k]}`),
      )} in our editorial scoring)`,
    );
  }
  for (const s of a.strengths) {
    if (points.length >= 5) break;
    points.push(s);
  }
  return points.slice(0, 5);
}

export function verdictFor(
  a: Competitor,
  b: Competitor,
): { summary: string; chooseA: string[]; chooseB: string[] } {
  const an = shortName(a);
  const bn = shortName(b);
  const aLeads = scoreLeads(a, b);
  const bLeads = scoreLeads(b, a);

  const parts: string[] = [];
  parts.push(
    `${an} is ${article(a.category)} ${lowerFirst(a.category)} best suited to ${lowerFirst(a.bestFor)}.`,
  );
  parts.push(
    a.category === b.category
      ? `${bn} is also ${article(b.category)} ${lowerFirst(b.category)}, best suited to ${lowerFirst(b.bestFor)}.`
      : `${bn}, by contrast, is ${article(b.category)} ${lowerFirst(b.category)} best suited to ${lowerFirst(b.bestFor)}.`,
  );

  if (aLeads.length || bLeads.length) {
    const seg: string[] = [];
    if (aLeads.length) seg.push(`${an} rates higher on ${listJoin(aLeads.slice(0, 3).map((k) => lowerFirst(SCORE_LABELS[k])))}`);
    if (bLeads.length) seg.push(`${bn} leads on ${listJoin(bLeads.slice(0, 3).map((k) => lowerFirst(SCORE_LABELS[k])))}`);
    parts.push(`In our editorial scoring, ${seg.join(", while ")}.`);
  } else {
    parts.push(`In our editorial scoring the two are closely matched, so fit with your workflow matters more than headline ratings.`);
  }

  parts.push(
    a.pricingModel === b.pricingModel
      ? `Both use a similar pricing approach (${lowerFirst(a.pricingModel)}).`
      : `On pricing, ${an} offers: ${lowerFirst(a.pricingModel)}; ${bn} offers: ${lowerFirst(b.pricingModel)}.`,
  );

  const diff = avgScore(a) - avgScore(b);
  if (Math.abs(diff) < 0.25) {
    parts.push(`Neither is a clear overall winner; the right choice depends on your use case, region and budget.`);
  } else {
    const [lead, trail] = diff > 0 ? [an, bn] : [bn, an];
    parts.push(
      `Overall, ${lead} edges ahead on our combined scores, but ${trail} can still be the better fit for its target use case.`,
    );
  }

  return {
    summary: parts.join(" "),
    chooseA: choosePoints(a, b),
    chooseB: choosePoints(b, a),
  };
}

function article(word: string): string {
  return /^[aeiou]/i.test(word) || /^(SMB|SDR|ABM)\b/.test(word) ? "an" : "a";
}

// ---------------------------------------------------------------------------
// FAQ
// ---------------------------------------------------------------------------

function supportPhrase(c: Competitor, k: FeatureKey): string {
  const n = shortName(c);
  const label = lowerFirst(FEATURE_LABELS[k]);
  switch (c.features[k]) {
    case "yes":
      return `${n} offers ${label}`;
    case "partial":
      return `${n} offers ${label} in a more limited form`;
    case "addon":
      return `${n} offers ${label} as an add-on`;
    default:
      return `${n} does not list ${label} as a core capability`;
  }
}

/** "Both A and B offer X." when equal, otherwise two sentences. */
function compareSupport(a: Competitor, b: Competitor, k: FeatureKey): string {
  if (a.features[k] === b.features[k] && a.features[k] === "yes") {
    return `Both ${shortName(a)} and ${shortName(b)} offer ${lowerFirst(FEATURE_LABELS[k])}.`;
  }
  return `${supportPhrase(a, k)}. ${supportPhrase(b, k)}.`;
}

function pairFaq(a: Competitor, b: Competitor): { q: string; a: string }[] {
  const an = shortName(a);
  const bn = shortName(b);
  const v = verdictFor(a, b);
  const faq: { q: string; a: string }[] = [];

  faq.push({
    q: `What is the main difference between ${an} and ${bn}?`,
    a: `${a.tagline} ${b.tagline} ${an} tends to suit ${lowerFirst(a.bestFor)}, while ${bn} tends to suit ${lowerFirst(b.bestFor)}.`,
  });

  faq.push({
    q: `Is ${an} or ${bn} better?`,
    a: `${v.summary} We recommend trialling both against a sample of your own target accounts before committing.`,
  });

  faq.push({
    q: `How does ${an} pricing compare to ${bn}?`,
    a: `${an}: ${a.pricingModel}. ${bn}: ${b.pricingModel}. Exact prices depend on seats, credits and modules, so confirm current pricing with each vendor.`,
  });

  faq.push({
    q: `Which has better phone numbers and direct dials, ${an} or ${bn}?`,
    a: `${compareSupport(a, b, "phoneNumbers")} Phone coverage often varies by country and seniority, so test with records from your own ICP. Our editorial coverage scores are ${a.scores.coverage}/5 for ${an} and ${b.scores.coverage}/5 for ${bn}.`,
  });

  faq.push({
    q: `Do ${an} and ${bn} offer buying-intent data?`,
    a: `${compareSupport(a, b, "intentData")} Intent data is most useful when paired with accurate contacts so your team can act on the signal.`,
  });

  const customA = supportValue(a.features.customListBuild) + supportValue(a.features.humanVerified) + supportValue(a.features.marketResearch);
  const customB = supportValue(b.features.customListBuild) + supportValue(b.features.humanVerified) + supportValue(b.features.marketResearch);
  if (customA > 0 || customB > 0) {
    faq.push({
      q: `Which offers human-verified or custom-built lists, ${an} or ${bn}?`,
      a: `${compareSupport(a, b, "humanVerified")} On custom list building, ${supportPhrase(a, "customListBuild")}, while ${supportPhrase(b, "customListBuild")}.`,
    });
  } else {
    faq.push({
      q: `Can I use ${an} and ${bn} together?`,
      a: `Yes. Some teams combine tools, for example using one for ${lowerFirst(FEATURE_LABELS[featureLeads(a, b)[0] ?? "contactData"])} and the other for ${lowerFirst(FEATURE_LABELS[featureLeads(b, a)[0] ?? "companyData"])}. Check that both sync cleanly with your CRM to avoid duplicates.`,
    });
  }

  return faq;
}

function alternativesFaq(c: Competitor): { q: string; a: string }[] {
  const n = shortName(c);
  const alts = getAlternativesFor(c, 8);
  const altNames = alts.map(shortName);
  const faq: { q: string; a: string }[] = [];

  faq.push({
    q: `What are the best ${n} alternatives?`,
    a: `Popular ${n} alternatives include ${listJoin(altNames.slice(0, 6))}. The best choice depends on whether you need contact data, account-level intent, enrichment or custom research.`,
  });

  faq.push({
    q: `Why do teams look for ${n} alternatives?`,
    a: `${n} is well suited to ${lowerFirst(c.bestFor)}. Common reasons teams evaluate alternatives include: ${listJoin(
      c.limitations.slice(0, 3).map(lowerFirst),
    )}.`,
  });

  const flexible = [DATARIVO, ...COMPETITORS]
    .filter((x) => x.slug !== c.slug && x.features.monthlyPlans === "yes" && x.scores.value >= c.scores.value)
    .sort((p, q) => (p.slug === DATARIVO.slug ? -1 : q.slug === DATARIVO.slug ? 1 : q.scores.value - p.scores.value || p.slug.localeCompare(q.slug)));
  faq.push({
    q: `Is there a more flexible or budget-friendly alternative to ${n}?`,
    a: flexible.length
      ? `Alternatives that offer monthly or flexible plans and score at least as well on value in our editorial ratings include ${listJoin(
          flexible.slice(0, 4).map(shortName),
        )}. For reference, ${n}'s pricing model is: ${lowerFirst(c.pricingModel)}.`
      : `${n}'s pricing model is: ${lowerFirst(c.pricingModel)}. Among the alternatives listed, compare monthly versus annual terms and credit limits to find the best fit for your budget.`,
  });

  const intent = alts.filter((x) => x.features.intentData === "yes").map(shortName);
  if (intent.length) {
    faq.push({
      q: `Which ${n} alternatives include buying-intent data?`,
      a: `${listJoin(intent.slice(0, 5))} list buying-intent signals as a core capability. ${supportPhrase(c, "intentData")}.`,
    });
  }

  const verified = alts.filter((x) => x.features.humanVerified === "yes" || x.features.marketResearch === "yes").map(shortName);
  if (verified.length) {
    faq.push({
      q: `Which ${n} alternative offers human-verified data or custom research?`,
      a: `${listJoin(verified)} ${verified.length > 1 ? "offer" : "offers"} human-verified records or custom research services, which can help when you need lists built to a narrow ICP rather than self-serve exports.`,
    });
  }

  return faq.slice(0, 6);
}

export function faqFor(page: ComparisonPage): { q: string; a: string }[] {
  if (page.kind === "alternatives" || !page.b) return alternativesFaq(page.a);
  return pairFaq(page.a, page.b);
}
