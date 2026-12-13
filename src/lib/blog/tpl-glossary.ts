import type { BlogBlock } from "../types";
import { Draft, Rng, h2, h3, p, ul, ol, table, callout, lc, cap, sentences } from "./core";
import { GLOSSARY, type GlossaryTerm } from "./data-glossary";

type Group = "compliance" | "deliverability" | "data" | "sales" | "marketing" | "strategy";

function groupOf(t: GlossaryTerm): Group {
  const tags = t.tags.join(" ");
  if (/gdpr|ccpa|pecr|casl|can-spam|dpa|dsar|compliance|consent|suppression|dnc|privacy/.test(tags)) return "compliance";
  if (/deliverability|email verification|dmarc|warmup|reputation/.test(tags)) return "deliverability";
  if (/data quality|data hygiene|enrichment|crm|cleansing|deduplication|match rate|data coverage|provenance|lead to account|routing|hierarch/.test(tags)) return "data";
  if (/abm|marketing|demand|personas|lookalike|forms|plg/.test(tags)) return "marketing";
  if (/strategy|gtm|market sizing|tam|metrics|unit economics|retention|segmentation|territory|whitespace|nrr|churn|ltv|cac/.test(tags)) return "strategy";
  return "sales";
}

const ARTICLE = new Set([
  "buyer-persona",
  "ideal-customer-profile",
  "marketing-qualified-lead",
  "sales-qualified-lead",
  "buying-committee",
  "sales-cadence",
  "data-processing-agreement",
  "data-subject-access-request",
  "suppression-list",
  "target-account-list",
  "sales-development-representative",
  "go-to-market-strategy",
]);

function whatIs(t: GlossaryTerm): string {
  const bare = t.term.replace(/\s*\(.*\)$/, "");
  const plural = (/s$/.test(bare) && !/(Analysis|Operations|Process)$/.test(bare)) || / and /.test(bare);
  if (plural) return `What Are ${t.term}?`;
  if (ARTICLE.has(t.slug)) return `What Is ${/^[AEIOU]/.test(t.term) ? "an" : "a"} ${t.term}?`;
  return `What Is ${t.term}?`;
}

const WHO: Record<Group, string[]> = {
  compliance: [
    "For revenue teams, compliance is not a legal side quest. It decides which contacts you can email, how you must identify yourself, how quickly you must act on opt-outs and what you need to document before a campaign starts.",
    "Sales and marketing leaders increasingly own part of the compliance picture, because the decisions that create risk, such as which list to import and which channel to use, are made in revenue teams rather than in legal.",
    "Privacy and marketing rules shape day-to-day prospecting more than most sellers realize. Getting them right protects the company, and it also protects deliverability and brand reputation.",
  ],
  deliverability: [
    "Deliverability problems are rarely visible on a dashboard. Reply rates drift down, meetings dry up and nobody connects it to the sending domain or the list until weeks later.",
    "For outbound teams, email infrastructure is part of the go-to-market stack. A strong message sent from a damaged domain, to a poorly verified list, simply does not arrive.",
    "Every SDR, marketer and founder who sends email at volume is relying on the same thing: mailbox providers trusting their domain. That trust is earned slowly and lost quickly.",
  ],
  data: [
    "RevOps and sales operations teams feel this most directly, but the consequences spread everywhere: misrouted leads, duplicate outreach, broken reports and reps who stop trusting the CRM.",
    "Data quality work is unglamorous, which is exactly why it is so often neglected. Yet routing, scoring, territory design and forecasting all depend on it.",
    "When the data layer is weak, every tool on top of it underperforms. Fixing the foundation is usually cheaper than adding another tool to work around it.",
  ],
  sales: [
    "For sellers, this is practical rather than theoretical. It changes which accounts you work first, what you say, and how you decide whether a deal is real.",
    "Sales teams that apply this consistently spend less time on deals that were never going to close and more time on conversations that convert.",
    "Front-line reps, managers and sales leaders all use this concept, from daily prioritization to quarterly forecasting.",
  ],
  marketing: [
    "For marketers, this concept connects targeting, content and measurement. It shapes who you spend budget on and how you prove that spend produced pipeline.",
    "Marketing teams that get this right stop optimizing for volume and start optimizing for the accounts sales actually wants to close.",
    "Demand generation, ABM and marketing operations teams all depend on it, and it is a common source of friction with sales when definitions are unclear.",
  ],
  strategy: [
    "Founders, revenue leaders and finance teams use this concept to make big decisions: where to invest, how many people to hire and which segments deserve focus.",
    "This is a planning concept, but it has very practical consequences for territories, quotas and budgets.",
    "Leadership teams rely on it in board decks and planning cycles, which is why the inputs behind it need to be grounded in real data.",
  ],
};

const DATA_PARA: Record<Group, string[]> = {
  compliance: [
    "Compliance depends on knowing what data you hold, where it came from and who has opted out. That means storing the source and collection date of every prospect record, syncing opt-outs across every tool and working with data vendors who can explain how their data is collected and maintained.",
    "Most compliance failures in prospecting are data failures: a contact who opted out gets re-imported, a record has no documented source, or nobody knows which tools hold a person's data when they ask. Good data management is the foundation of good compliance.",
  ],
  deliverability: [
    "Deliverability starts with the list. Verified, recent, relevant contacts produce low bounce rates and real engagement, which builds reputation. Old, unverified or loosely targeted lists do the opposite, no matter how good the sending setup is.",
    "Technical setup matters, but list quality is the variable most teams control least well. Verification before sending, suppression of bad addresses and tight targeting do more for deliverability than any sending trick.",
  ],
  data: [
    "The practical requirements are simple to state and hard to sustain: consistent formats, unique records, a known source and last-verified date for key fields, and a recurring process for refreshing data before it decays.",
    "In practice, this comes down to a few disciplines: validating at entry, enriching from reliable sources, deduplicating continuously and measuring quality so problems surface before they hurt pipeline.",
  ],
  sales: [
    "All of this depends on data. Reps need accurate contacts, current titles and reliable signals to apply the concept well. When the data is stale, even the best process produces wrong-person conversations.",
    "The concept is only as good as the information feeding it. Accurate firmographics, verified contact details and timely signals turn it from theory into a daily habit.",
  ],
  marketing: [
    "Marketing programs inherit the quality of the data behind them. Audiences built from outdated or incomplete records waste budget, while accurate firmographic and contact data lets you target precisely and measure honestly.",
    "Precise targeting needs precise data: correct industries and sizes, current titles, and account matching that ties engagement to the right company.",
  ],
  strategy: [
    "Strategic numbers are only as good as their inputs. Account counts, firmographics and historical performance data should be accurate and current, or the plan will be built on assumptions nobody can verify.",
    "The best strategic models are built from real account-level data, so every number can be traced back to companies you could actually sell to.",
  ],
};

const DATA_LIST: Record<Group, string[]> = {
  compliance: ["Source and collection date for third-party records", "A central suppression list synced to every tool", "Documented lawful basis per region", "A map of every system holding prospect data"],
  deliverability: ["Recent verification results for every address", "Separate handling for catch-all and unknown results", "Suppression of hard bounces and opt-outs", "Authentication records for every sending domain"],
  data: ["Normalized fields (titles, countries, industries)", "A last-verified date on key fields", "Duplicate checks at every point of entry", "Clear overwrite rules for enrichment"],
  sales: ["Verified emails and direct dials", "Current titles and seniority", "Account-level signals with dates", "CRM fields that capture qualification answers"],
  marketing: ["Accurate industry and size data for targeting", "Lead-to-account matching", "Current titles mapped to personas", "Consistent source and campaign tracking"],
  strategy: ["Real account counts by segment", "Firmographics refreshed at least twice a year", "Closed-won and churn data by segment", "Documented assumptions"],
};

const OWNER: Record<Group, string[]> = {
  compliance: [
    "Ownership is usually shared: legal or a privacy lead sets policy, RevOps implements it in systems, and sales and marketing leaders make sure their teams follow it day to day.",
    "In most companies, a privacy or legal lead defines the rules, but the people who apply them daily are SDRs, marketers and the operations team that configures the tools.",
  ],
  deliverability: [
    "Deliverability often falls between teams. Marketing operations or RevOps typically owns domains and authentication, while sales and marketing own list quality and sending behavior.",
    "Someone needs to own sending infrastructure explicitly, usually marketing ops or RevOps, with sales and marketing accountable for what they send and to whom.",
  ],
  data: [
    "RevOps or sales operations usually owns this, but data quality is everyone's job: reps create records, marketing imports lists and integrations write data all day.",
    "A named owner in RevOps keeps standards consistent, while the teams that create data follow simple rules at the point of entry.",
  ],
  sales: [
    "Sales leaders own the standard, managers coach it, and reps apply it. RevOps makes sure the CRM captures the right fields so the practice can be measured.",
    "Front-line managers are the key: they reinforce the practice in deal reviews and one-to-ones, while RevOps makes it visible in reporting.",
  ],
  marketing: [
    "Marketing leaders usually own this, with marketing operations implementing it in systems and sales providing feedback on whether it produces the right conversations.",
    "Demand generation or ABM leads typically own the program, but it only works with sales agreement on definitions and follow-up.",
  ],
  strategy: [
    "Leadership owns the decisions, but RevOps, finance and analysts usually build the models and keep the inputs current.",
    "Founders and revenue leaders set direction; operations and finance teams maintain the numbers behind it.",
  ],
};

const STEPS: Record<Group, string[]> = {
  compliance: ["Map where the relevant personal data lives across your tools.", "Write down the rule or lawful basis that applies to each activity.", "Configure tools so the rule is enforced by default.", "Train the people who apply it daily.", "Review the process at least once a year and after any law change."],
  deliverability: ["Audit authentication and sending domains.", "Verify the lists you send to and suppress invalid addresses.", "Set sensible daily volume limits per mailbox.", "Monitor bounces, complaints and inbox placement weekly.", "Investigate immediately when any metric moves sharply."],
  data: ["Measure the current state with a few simple metrics.", "Fix the highest-impact problems first.", "Add prevention rules at the point of entry.", "Schedule recurring checks with a named owner.", "Report progress monthly to the teams that rely on the data."],
  sales: ["Agree on a written definition with sales leadership.", "Add the fields or steps needed to apply it in the CRM.", "Coach it in deal reviews and call reviews.", "Measure its effect on conversion and win rates.", "Refine the approach each quarter."],
  marketing: ["Align on definitions with sales.", "Translate them into targeting and scoring rules.", "Build programs around the agreed definitions.", "Measure impact on pipeline, not just engagement.", "Review results with sales monthly."],
  strategy: ["Gather real account-level data for the inputs.", "Build a simple model with documented assumptions.", "Pressure-test it with sales, finance and operations.", "Turn the output into specific targets and lists.", "Revisit the model every quarter or two."],
};

function relatedLines(t: GlossaryTerm): string[] {
  return t.related.map((name) => {
    const hit = GLOSSARY.find((x) => x.term === name);
    if (hit) {
      const first = sentences(hit.def, 1);
      return `${name}: ${first}`;
    }
    return `${name}: closely related to ${t.lower}; see our glossary for a full definition.`;
  });
}

function glossaryDraft(t: GlossaryTerm): Draft {
  const r = new Rng(`glossary:${t.slug}`);
  const group = groupOf(t);
  const q = whatIs(t);
  const short = q.replace(/\?$/, "");
  const title = r.pick([
    `${q} Definition, Examples and Best Practices`,
    `${t.term} Explained: What It Means for B2B Teams`,
    `${q} A Plain-English Guide`,
    `${t.term}: Definition, Examples and Common Mistakes`,
  ]);
  const body: BlogBlock[] = [
    p(
      r.pick([
        `${cap(t.lower)} comes up constantly in B2B sales and marketing conversations, often without anyone defining it. Here is a clear definition, an example and the practices that separate teams who use it well from those who just talk about it.`,
        `If you work in sales, marketing or revenue operations, you will run into ${t.lower} sooner or later. This guide explains what it is, why it matters and how to put it to work.`,
        `${cap(t.lower)} is one of those terms everyone nods along to. Below we define it precisely, walk through a realistic example and share practical tips.`,
      ]),
    ),
    p(t.def),
    h2(r.pick([`Why ${t.lower} matters`, `Why it matters`, `Why B2B teams care about ${t.lower}`])),
    p(t.why),
    p(r.pick(WHO[group])),
    h2(r.pick([`${cap(t.lower)} in practice`, "A real-world example", "What it looks like in practice"])),
    p(t.example),
    p(
      r.pick([
        "Notice that the value comes from acting on it consistently, not from simply knowing the definition. The teams that benefit most build it into a repeatable process with clear owners.",
        "The example is simple, but the pattern generalizes: clear definitions, reliable data and a specific action attached to the concept.",
        "What makes this work is not sophistication. It is applying the idea the same way every time, with data that can be trusted.",
      ]),
    ),
    h2(r.pick(["Best practices", `How to get ${t.lower} right`, "Practical tips"])),
    ul(t.how),
    callout("Common mistake", t.pitfall, "warning"),
    h2(r.pick(["Related concepts", `How ${t.lower} connects to other terms`, "Terms to know alongside it"])),
    ul(relatedLines(t)),
    p(
      r.pick([
        `It is easy to blur ${t.lower} with ${t.related[0]} or ${t.related[1]}. They are connected, but each answers a different question, so keep their definitions separate in documentation and reports.`,
        `Because ${t.lower} overlaps with ${t.related[0]}, teams sometimes use the terms interchangeably. Precision pays off: separate definitions lead to cleaner processes and clearer reporting.`,
      ]),
    ),
    h2(r.pick([`The data behind ${t.lower}`, "What you need in place", "Data requirements"])),
    p(r.pick(DATA_PARA[group])),
    ul(DATA_LIST[group]),
    h3(r.pick(["Who owns it", "Ownership and accountability", "Who is responsible"])),
    p(r.pick(OWNER[group])),
    h3(r.pick(["Putting it to work", "Getting started", "First steps"])),
    ol(STEPS[group]),
  ];
  return {
    family: "glossary",
    slug: `what-is-${t.slug}`,
    title,
    category: "glossary",
    tags: [...t.tags.slice(0, 3), "glossary"],
    excerpts: [
      `${short}? A clear definition of ${t.lower}, a realistic example, best practices and the common mistakes B2B teams make with it.`,
      `${t.term} explained in plain English: what it means, why it matters for B2B revenue teams and how to apply it well.`,
      `Learn what ${t.lower} means, why it matters, and how sales, marketing and RevOps teams can use it in practice.`,
    ],
    takeaways: [
      sentences(t.def, 1),
      t.how[0],
      `Avoid this mistake: ${lc(t.pitfall)}`,
    ],
    body,
    faq: [
      { q, a: sentences(t.def, 2) },
      { q: `Why does ${t.lower} matter?`, a: t.why },
      { q: `What is a common mistake with ${t.lower}?`, a: t.pitfall },
      { q: `What concepts are related to ${t.lower}?`, a: `Closely related terms include ${t.related.join(", ")}.` },
    ],
    topic: t.lower,
  };
}

// ---------------------------------------------------------------- comparisons
interface Comparison {
  slug: string;
  a: string;
  b: string;
  aDef: string;
  bDef: string;
  rows: [string, string, string][];
  useA: string;
  useB: string;
  together: string;
  mistake: string;
  tags: string[];
}

const COMPARISONS: Comparison[] = [
  {
    slug: "mql-vs-sql",
    a: "MQL",
    b: "SQL",
    aDef: "A marketing qualified lead is a lead that meets marketing's agreed criteria for fit and engagement, such as an ICP-fit contact who requested a demo or engaged repeatedly with high-intent content.",
    bDef: "A sales qualified lead is a lead that sales has reviewed and accepted as a genuine potential opportunity, usually after a conversation confirms need, authority and timing.",
    rows: [["Who qualifies it", "Marketing, using scoring rules", "Sales, usually after a conversation"], ["Based on", "Fit and engagement data", "Confirmed need, authority and timeline"], ["Typical next step", "Handoff to SDR follow-up", "Opportunity creation and AE meeting"], ["Main risk", "Loose definitions that inflate volume", "Over-generous acceptance that inflates pipeline"]],
    useA: "Use MQL criteria to decide which leads deserve fast human follow-up.",
    useB: "Use SQL criteria to decide which leads become opportunities and count toward pipeline.",
    together: "Track the conversion rate from MQL to SQL by source. It is the single most useful number for aligning marketing and sales on lead quality.",
    mistake: "Measuring marketing purely on MQL volume, which rewards loosening the definition.",
    tags: ["mql", "sql", "qualification"],
  },
  {
    slug: "first-party-vs-third-party-data",
    a: "First-Party Data",
    b: "Third-Party Data",
    aDef: "First-party data is collected directly from your own interactions: website and product behavior, form fills, email engagement and conversations.",
    bDef: "Third-party data is collected by an organization with no direct relationship to the people or companies described, and licensed to others, such as company databases and aggregated intent.",
    rows: [["Source", "Your own channels", "External providers"], ["Coverage", "Only people and accounts who interacted with you", "The wider market, including accounts that never heard of you"], ["Relevance", "Very high for intent", "Varies by provider and segment"], ["Compliance", "Governed by your own privacy notice", "Depends on how the provider collected it"]],
    useA: "Use first-party data to understand intent and personalize for engaged accounts.",
    useB: "Use third-party data to reach new accounts, fill gaps and add context to first-party records.",
    together: "Enrich first-party records with third-party firmographics, and use third-party data to find lookalikes of the accounts your first-party data shows are engaged.",
    mistake: "Treating them as competitors. Most strong data strategies need both.",
    tags: ["first-party data", "third-party data", "data strategy"],
  },
  {
    slug: "firmographics-vs-technographics",
    a: "Firmographics",
    b: "Technographics",
    aDef: "Firmographics describe a company's basic attributes: industry, size, revenue, location, ownership and growth.",
    bDef: "Technographics describe the technologies a company uses, such as its CRM, cloud provider, ERP or e-commerce platform.",
    rows: [["Answers", "Could this company buy from us?", "Would our product fit their environment?"], ["Typical sources", "Registries, filings, company websites", "Website code, DNS, job postings"], ["Change rate", "Relatively slow", "Faster, as tools are added and removed"], ["Best for", "Segmentation and territory design", "Competitive displacement and integration plays"]],
    useA: "Use firmographics to define the market and size segments.",
    useB: "Use technographics to prioritize accounts and tailor messaging around integrations or competitors.",
    together: "Most effective ICPs combine both: for example, 200 to 1,000 employee manufacturers in North America running a specific ERP.",
    mistake: "Treating a detected technology as proof of active use without confirming it in discovery.",
    tags: ["firmographics", "technographics", "segmentation"],
  },
  {
    slug: "lead-scoring-vs-account-scoring",
    a: "Lead Scoring",
    b: "Account Scoring",
    aDef: "Lead scoring rates individual people based on their fit and engagement.",
    bDef: "Account scoring rates companies based on fit, combined engagement across all their contacts and external signals.",
    rows: [["Unit", "Individual lead", "Company account"], ["Inputs", "Title, seniority, personal engagement", "Firmographics, total engagement, intent signals"], ["Best for", "Transactional and high-volume inbound", "ABM and complex buying committees"], ["Blind spot", "Misses signals spread across several people", "Can hide which person to contact"]],
    useA: "Use lead scoring when individual buyers make decisions quickly, often in smaller deals.",
    useB: "Use account scoring when several stakeholders are involved and engagement is spread across people.",
    together: "Many teams score accounts to decide where to focus and score leads to decide who to contact first within those accounts.",
    mistake: "Summing all contact activity into the account score, so large companies look engaged simply because they have more employees.",
    tags: ["lead scoring", "account scoring", "abm"],
  },
  {
    slug: "icp-vs-buyer-persona",
    a: "ICP",
    b: "Buyer Persona",
    aDef: "An ideal customer profile describes the type of company that gets the most value from your product and is most valuable to you.",
    bDef: "A buyer persona describes a type of person involved in the purchase, their role, goals, pains and objections.",
    rows: [["Describes", "Companies", "People"], ["Built from", "Firmographics, technographics, customer data", "Interviews, call recordings, win/loss analysis"], ["Used for", "Account selection, scoring, territories", "Messaging, content, sales conversations"], ["Filterable by", "Industry, size, tech stack, region", "Title, seniority, function"]],
    useA: "Use the ICP to decide which accounts to pursue.",
    useB: "Use personas to decide what to say to each person in those accounts.",
    together: "Write both as filters your data tools can apply: ICP filters for companies, persona filters for titles and functions.",
    mistake: "Writing personas around demographics such as age instead of responsibilities and pains.",
    tags: ["icp", "personas", "targeting"],
  },
  {
    slug: "inbound-vs-outbound-sales",
    a: "Inbound",
    b: "Outbound",
    aDef: "Inbound sales follows up with prospects who came to you, through search, content, referrals, events or product sign-ups.",
    bDef: "Outbound sales initiates contact with prospects who have not expressed interest, through cold email, calls, social selling and other channels.",
    rows: [["Who starts the conversation", "The buyer", "The seller"], ["Control over targeting", "Limited", "High"], ["Typical conversion", "Higher per lead", "Lower per contact, but scalable"], ["Key dependency", "Content, brand and speed to lead", "Data accuracy, targeting and messaging"]],
    useA: "Invest in inbound when buyers actively search for your category.",
    useB: "Invest in outbound when you need specific accounts, new markets or faster pipeline than inbound alone provides.",
    together: "The strongest pipelines combine them: outbound to target accounts inbound never reaches, and inbound signals to time outbound.",
    mistake: "Treating the two as separate worlds with separate data, so the same account gets uncoordinated touches from both.",
    tags: ["inbound", "outbound", "pipeline"],
  },
  {
    slug: "hard-bounce-vs-soft-bounce",
    a: "Hard Bounce",
    b: "Soft Bounce",
    aDef: "A hard bounce is a permanent delivery failure, such as an address or domain that does not exist.",
    bDef: "A soft bounce is a temporary failure, such as a full mailbox, an oversized message or a server that is briefly unavailable.",
    rows: [["Cause", "Invalid address or domain", "Temporary condition"], ["Action", "Suppress immediately and permanently", "Retry; suppress if it repeats"], ["Reputation impact", "High", "Lower, unless persistent"], ["Prevention", "Verification before sending", "Monitoring and sensible retry rules"]],
    useA: "Treat every hard bounce as a data-quality signal and remove the address.",
    useB: "Monitor soft bounces and convert repeated ones into suppressions.",
    together: "Track both in your reporting, and investigate whenever total bounces rise above about 2%.",
    mistake: "Retrying hard-bounced addresses in later campaigns because suppression lists are not shared across tools.",
    tags: ["bounce rate", "deliverability", "email"],
  },
  {
    slug: "sdr-vs-bdr",
    a: "SDR",
    b: "BDR",
    aDef: "A sales development representative (SDR) is often focused on following up with inbound leads and qualifying them, though many companies also use the title for outbound roles.",
    bDef: "A business development representative (BDR) is often focused on outbound prospecting into target accounts that have not yet engaged.",
    rows: [["Typical focus", "Inbound follow-up and qualification", "Outbound prospecting"], ["Key skill", "Speed and qualification", "Research, targeting and persistence"], ["Data needs", "Real-time enrichment and routing", "Accurate lists, direct dials and signals"], ["Main metric", "Meetings from inbound leads", "Meetings from target accounts"]],
    useA: "An inbound-focused team makes sense when lead volume is high and speed matters.",
    useB: "An outbound-focused team makes sense when you need to create pipeline in specific accounts or markets.",
    together: "Usage varies widely between companies, so define responsibilities explicitly rather than relying on the title.",
    mistake: "Assuming the titles mean the same thing at every company when benchmarking or hiring.",
    tags: ["sdr", "bdr", "sales development"],
  },
  {
    slug: "bant-vs-meddicc",
    a: "BANT",
    b: "MEDDICC",
    aDef: "BANT qualifies leads on Budget, Authority, Need and Timeline.",
    bDef: "MEDDICC qualifies deals on Metrics, Economic buyer, Decision criteria, Decision process, Identify pain, Champion and Competition.",
    rows: [["Complexity", "Simple, four questions", "Detailed, seven elements"], ["Best stage", "Early qualification", "Opportunity management"], ["Best for", "Transactional and mid-market deals", "Complex, multi-stakeholder deals"], ["Typical user", "SDRs", "AEs and sales managers"]],
    useA: "Use BANT for quick early-stage qualification.",
    useB: "Use MEDDICC to manage and forecast complex opportunities.",
    together: "Many teams use BANT-style questions at the SDR stage and MEDDICC for opportunities above a certain size.",
    mistake: "Filling in framework fields to satisfy a manager rather than to understand the deal.",
    tags: ["bant", "meddicc", "qualification"],
  },
  {
    slug: "gdpr-vs-ccpa",
    a: "GDPR",
    b: "CCPA",
    aDef: "The EU General Data Protection Regulation applies to processing of personal data of people in the EU and requires a lawful basis, such as consent or legitimate interest, for every processing activity.",
    bDef: "The California Consumer Privacy Act, as amended by the CPRA, gives California residents rights over their personal information and applies to businesses that meet its thresholds. Its B2B exemption expired on January 1, 2023.",
    rows: [["Model", "Lawful basis required before processing", "Notice and opt-out rights, with some opt-in cases"], ["Who is protected", "People in the EU", "California residents"], ["Key B2B question", "Do you have a documented lawful basis for prospecting?", "Can you honor access, deletion and opt-out requests?"], ["Enforcement", "National data protection authorities", "California Privacy Protection Agency and Attorney General"]],
    useA: "GDPR shapes how you justify prospecting into Europe in the first place.",
    useB: "The CCPA shapes how you handle rights requests and opt-outs from California contacts.",
    together: "If you prospect in both regions, build processes that satisfy the stricter requirement in each area. This is general information, not legal advice.",
    mistake: "Assuming B2B contact data is exempt under either law.",
    tags: ["gdpr", "ccpa", "compliance"],
  },
  {
    slug: "can-spam-vs-casl",
    a: "CAN-SPAM",
    b: "CASL",
    aDef: "The US CAN-SPAM Act allows commercial email without prior consent, provided messages are honest, identify the sender, include a physical address and offer a working opt-out.",
    bDef: "Canada's Anti-Spam Legislation generally requires express or implied consent before sending commercial electronic messages, plus sender identification and an unsubscribe mechanism.",
    rows: [["Consent model", "Opt-out", "Opt-in (express or implied consent)"], ["Opt-out deadline", "10 business days", "10 business days"], ["Applies to", "Commercial email", "Commercial electronic messages, including email and texts"], ["B2B cold email", "Permitted with compliant content", "Only with a valid consent basis"]],
    useA: "CAN-SPAM sets the baseline for US email outreach.",
    useB: "CASL requires a consent basis for Canadian contacts, such as conspicuous publication relevant to their role.",
    together: "Tag contacts by country so each sequence applies the right rules. This is general information, not legal advice.",
    mistake: "Applying US practices to Canadian contacts without checking for consent.",
    tags: ["can-spam", "casl", "compliance"],
  },
  {
    slug: "data-enrichment-vs-data-cleansing",
    a: "Data Enrichment",
    b: "Data Cleansing",
    aDef: "Data enrichment adds missing or updated attributes, such as emails, titles and firmographics, to existing records.",
    bDef: "Data cleansing detects and corrects or removes inaccurate, duplicate, incomplete or outdated records.",
    rows: [["Goal", "More complete records", "More accurate records"], ["Typical actions", "Append fields from external sources", "Validate, merge, normalize and archive"], ["When", "At entry and on a schedule", "Periodically and before migrations"], ["Risk", "Overwriting good data with poor matches", "Deleting useful history"]],
    useA: "Enrich when records lack fields needed for routing, scoring or outreach.",
    useB: "Cleanse when records are wrong, duplicated or inconsistent.",
    together: "Cleanse first, then enrich: enrichment works better on deduplicated, normalized records, and match rates go up.",
    mistake: "Enriching a messy database, which multiplies the cost and spreads errors across more fields.",
    tags: ["enrichment", "data cleansing", "data quality"],
  },
];

function comparisonDraft(c: Comparison): Draft {
  const r = new Rng(`compare:${c.slug}`);
  const title = r.pick([
    `${c.a} vs ${c.b}: What's the Difference?`,
    `${c.a} vs ${c.b}: Key Differences and When to Use Each`,
    `${c.a} vs ${c.b} Explained for B2B Teams`,
  ]);
  const body: BlogBlock[] = [
    p(
      r.para(
        [
          `${c.a} and ${c.b} are often mentioned in the same breath, and just as often confused.`,
          `Ask five people to explain the difference between ${c.a} and ${c.b} and you may get five answers.`,
          `${c.a} versus ${c.b} is one of the most common questions we hear from B2B teams.`,
        ],
        [
          `The distinction matters because each one drives different decisions, owners and processes.`,
          `Mixing them up leads to muddled processes and reports that nobody trusts.`,
        ],
        [`Here is a clear comparison.`, `This guide lays out the differences side by side.`],
      ),
    ),
    h2(`What is ${c.a}?`),
    p(c.aDef),
    h2(`What is ${c.b}?`),
    p(c.bDef),
    h2(r.pick([`${c.a} vs ${c.b}: key differences`, "Side-by-side comparison", "The key differences"])),
    table(["Dimension", c.a, c.b], c.rows.map((row) => [row[0], row[1], row[2]])),
    p(
      r.pick([
        "The table simplifies things, but it captures the practical differences that affect day-to-day decisions.",
        "In practice, the most important row is usually the one about how each is used, because that determines who owns it.",
        "These differences explain why the two need separate definitions, owners and metrics.",
      ]),
    ),
    h2(r.pick(["When to use each", "Choosing between them", "Which one do you need?"])),
    ul([c.useA, c.useB]),
    callout("Common mistake", c.mistake, "warning"),
    p(
      r.pick([
        `Another frequent misconception is that ${c.a} and ${c.b} are owned by the same team or measured the same way. In practice they often have different owners, different data inputs and different review cycles.`,
        `It is also common to assume that choosing one makes the other irrelevant. Usually the better question is how much weight each deserves in your specific process.`,
      ]),
    ),
    h3(r.pick(["Questions to help you decide", "A quick decision checklist", "How to choose"])),
    ol([
      `What decision are you trying to make, and does ${c.a} or ${c.b} inform it more directly?`,
      `Who will own each one, and do they agree on the definitions?`,
      `Do you have reliable data to support ${c.a}? And for ${c.b}?`,
      "How will you measure whether the choice improved outcomes?",
      "When will you revisit the decision?",
    ]),
    h2(r.pick(["Using them together", "Better together", "How they work together"])),
    p(c.together),
    p(
      r.para(
        [
          `Consider a team that relies only on ${c.a}. It may move quickly, but it will miss what ${c.b} would have revealed.`,
          `Teams that focus exclusively on ${c.a} often discover gaps later that ${c.b} would have exposed early.`,
        ],
        [
          `The reverse is also true: ${c.b} on its own leaves blind spots that ${c.a} covers.`,
          `Equally, relying only on ${c.b} creates its own blind spots.`,
        ],
        [
          "The most effective teams define both clearly, assign owners and review them side by side.",
          "Treating them as complementary, with clear definitions for each, avoids most of the confusion.",
        ],
      ),
    ),
    p(
      r.pick([
        "Whichever way you combine them, the outcome depends on the data underneath: accurate, current records make both concepts work, and stale data undermines both.",
        "Both rely on reliable data. Definitions are easy to agree on; keeping the underlying records accurate is the harder, ongoing work.",
      ]),
    ),
  ];
  return {
    family: "comparison",
    slug: c.slug,
    title,
    category: "glossary",
    tags: [...c.tags, "comparison"],
    excerpts: [
      `${c.a} vs ${c.b}: a side-by-side comparison of definitions, key differences, when to use each and how B2B teams combine them in practice.`,
      `What is the difference between ${c.a} and ${c.b}? Clear definitions, a comparison table and practical guidance for B2B revenue teams.`,
    ],
    takeaways: [sentences(c.aDef, 1), sentences(c.bDef, 1), sentences(c.together, 1)],
    body,
    faq: [
      { q: `What is the main difference between ${c.a} and ${c.b}?`, a: `${c.rows[0][0]}: ${c.a} is "${lc(c.rows[0][1])}", while ${c.b} is "${lc(c.rows[0][2])}".` },
      { q: `When should I use ${c.a}?`, a: c.useA },
      { q: `When should I use ${c.b}?`, a: c.useB },
    ],
    topic: `${c.a} and ${c.b}`,
  };
}

export function glossaryDrafts(): Draft[] {
  return [...GLOSSARY.map(glossaryDraft), ...COMPARISONS.map(comparisonDraft)];
}

