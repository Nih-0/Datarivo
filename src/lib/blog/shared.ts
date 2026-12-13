// Shared sections used to round out posts, plus Datarivo closing callouts.
// Each pad is a self-contained section whose first block is an h2; the builder
// demotes it to an h3 when a post already has its maximum number of h2 sections.

import type { BlogBlock, BlogCategory } from "../types";
import { Rng, h2, p, ul, ol, table, callout } from "./core";

type Pad = (topic: string, r: Rng, cat: BlogCategory) => BlogBlock[];

const TEAM: Record<BlogCategory, string> = {
  sales: "sales team",
  marketing: "marketing team",
  recruitment: "recruiting team",
  "go-to-market": "go-to-market team",
  "data-compliance": "compliance team",
  "industry-insights": "sales and marketing teams",
  revops: "RevOps team",
  glossary: "revenue team",
};

export const PADS: Pad[] = [
  // 0 repeatable process
  (topic, r, cat) => [
    h2(r.pick([`Making ${topic} repeatable`, `Turning ${topic} into a habit`, `Building a repeatable process for ${topic}`])),
    p(
      r.para(
        [
          `One-off efforts produce one-off results. The teams that get lasting value from ${topic} turn it into a documented, repeatable process with a clear owner.`,
          `Good intentions fade after the first month. What sticks is a simple process: written steps, a named owner and a regular review.`,
          `Most teams can describe what good ${topic} looks like. Far fewer have written it down in a way a new hire could follow on day one.`,
        ],
        [
          `Write the process down in a page or less, agree on who owns each step, and put a recurring review on the calendar so the ${TEAM[cat]} keeps improving it.`,
          `Keep the documentation short enough that people actually read it, and update it whenever the ${TEAM[cat]} learns something new.`,
        ],
      ),
    ),
    ul([
      "Document the steps and the definitions everyone should use.",
      "Assign an owner who is accountable for results, not just activity.",
      "Review outcomes monthly and change one thing at a time.",
      "Share wins and lessons so good practice spreads.",
    ]),
  ],
  // 1 readiness questions
  (topic, r) => [
    h2(r.pick(["Questions to ask before you start", "Before you begin: key questions", "A quick readiness check"])),
    p(
      r.pick([
        `Before investing more time in ${topic}, answer a few questions honestly. They reveal gaps that are far cheaper to fix now than three months in.`,
        `A short readiness check helps you avoid the most common false starts with ${topic}. If you cannot answer one of these, start there.`,
      ]),
    ),
    ol([
      "Do we agree on what success looks like, in numbers?",
      "Is the underlying data accurate and current enough to rely on?",
      "Who owns this, and how much of their time does it need?",
      "What will we stop doing to make room for it?",
      "How will we know within a month whether it is working?",
    ]),
  ],
  // 2 business case
  (topic, r) => [
    h2(r.pick(["Making the business case", "How to get buy-in", "Explaining the value internally"])),
    p(
      r.para(
        [`Leadership support makes everything easier.`, `Even good ideas stall without buy-in.`],
        [
          `Frame ${topic} in terms leaders already care about: pipeline, conversion rates, time saved and risk reduced.`,
          `Connect ${topic} to outcomes on the leadership agenda, such as pipeline efficiency or lower acquisition cost.`,
        ],
        [
          "Start with a small pilot, measure it against a baseline and present results rather than theory.",
          "A small, well-measured pilot is more persuasive than a long proposal.",
        ],
      ),
    ),
    table(
      ["Stakeholder", "What they want to hear"],
      [
        ["Sales leadership", "More qualified conversations and pipeline"],
        ["Marketing leadership", "Better targeting and measurable impact"],
        ["Finance", "Clear costs, payback and less waste"],
        ["Legal and compliance", "Documented, defensible data practices"],
      ],
    ),
  ],
  // 3 warning signs
  (topic, r) => [
    h2(r.pick(["Warning signs to watch for", "Early warning signs", "Signs it is drifting off track"])),
    p(
      r.pick([
        `Even well-designed approaches to ${topic} drift over time. Watch for these signals:`,
        `These early warning signs usually mean ${topic} needs attention:`,
      ]),
    ),
    ul([
      "Results that look good in reports but do not translate into pipeline.",
      "Rising bounce rates or wrong-person conversations, which point to data decay.",
      "Workarounds and side spreadsheets appearing outside your main systems.",
      "Nobody can say who owns the process.",
    ]),
    p(
      r.pick([
        "If you see two or more of these, pause, check the data and revisit the process before scaling further.",
        "None of these is fatal on its own, but together they signal that it is time to reset.",
      ]),
    ),
  ],
  // 4 data quality
  (topic, r) => [
    h2(r.pick([`How data quality shapes ${topic}`, `The data foundation for ${topic}`, "Why the data underneath matters"])),
    p(
      r.para(
        [
          `It is tempting to treat data as a technical detail, but it decides how well ${topic} works in practice.`,
          `Everything about ${topic} depends on records about companies and people, and those records change constantly.`,
        ],
        [
          "People change roles, companies restructure, and contact details that were right last quarter quietly go stale.",
          "Job changes, mergers, rebrands and new email formats all erode accuracy without anyone noticing.",
        ],
        [
          "Teams that refresh data on a schedule and record when each field was last verified avoid most of the downstream problems.",
          "The fix is unglamorous: verify before use, store a last-verified date, and refresh the records that matter most first.",
        ],
      ),
    ),
    ul([
      "Verify contact details before any campaign if they are older than about 90 days.",
      "Store the source and last-verified date for key fields.",
      "Prioritize refreshes for active deals and target accounts.",
      "Feed bad-data outcomes, such as bounces and wrong numbers, back into the database.",
    ]),
  ],
  // 5 worked scenario
  (topic, r, cat) => [
    h2(r.pick(["A worked scenario", "What this looks like in a real team", "An illustrative example"])),
    p(
      r.para(
        [
          `Consider a mid-sized B2B company whose ${TEAM[cat]} has been doing ${topic} informally for a year.`,
          `Picture a ${TEAM[cat]} at a growing software company that has tried ${topic} before without much structure.`,
        ],
        [
          "Results are inconsistent: a few people get great outcomes, most do not, and nobody can say exactly why.",
          "Some weeks go well and others do not, and reporting cannot explain the difference.",
        ],
      ),
    ),
    p(
      r.para(
        [
          "The team starts by agreeing on definitions and measuring a baseline. It then cleans and verifies the data it relies on, documents a simple process and pilots it with a small group for a month.",
          "First, the team audits its data and fixes the most obvious gaps. Then it writes down the process the best performers already follow and asks a pilot group to use it for four weeks.",
        ],
        [
          "By the end of the quarter, results are more consistent, and the team knows which parts of the process actually move the numbers.",
          "The pilot does not transform results overnight, but it makes them predictable, and predictability is what lets leaders invest with confidence.",
        ],
      ),
    ),
    callout("Illustrative only", "This scenario is a composite for illustration, not a specific customer story.", "info"),
  ],
  // 6 90 day outcomes
  (topic, r) => [
    h2(r.pick(["What good looks like after 90 days", "Realistic expectations for the first quarter", "Setting expectations"])),
    p(
      r.pick([
        `It is easy to expect too much too soon. After a quarter of consistent work on ${topic}, these are realistic signs of progress:`,
        `Progress with ${topic} is usually gradual. By the end of the first quarter, look for these outcomes:`,
      ]),
    ),
    ul([
      "A documented process the whole team follows.",
      "A clear baseline and at least one metric moving in the right direction.",
      "Fewer data-quality surprises, such as bounces and duplicates.",
      "A short list of experiments to run next quarter.",
    ]),
    p(
      r.pick([
        "If none of these are true after 90 days, the problem is usually ownership or data, not effort.",
        "Big step changes tend to come in the second and third quarters, once the basics are reliable.",
      ]),
    ),
  ],
  // 7 cross-team
  (topic, r) => [
    h2(r.pick(["Working across teams", "Who needs to be involved", "Getting sales, marketing and RevOps aligned"])),
    p(
      r.para(
        [
          `Work on ${topic} rarely sits neatly inside one team.`,
          `Most of the friction around ${topic} happens at the handoffs between teams.`,
        ],
        [
          "Sales cares about conversations and pipeline, marketing about reach and engagement, RevOps about systems and data, and leadership about predictability.",
          "Each function sees a different part of the picture, and decisions made in one team often create work for another.",
        ],
        [
          "A short monthly review with each group represented prevents most misunderstandings.",
          "Shared definitions and one shared dashboard do more for alignment than any number of meetings.",
        ],
      ),
    ),
    table(
      ["Team", "Typical responsibility"],
      [
        ["Sales", "Execution, feedback on quality and outcomes"],
        ["Marketing", "Targeting, messaging and programs"],
        ["RevOps", "Data, systems, routing and reporting"],
        ["Leadership", "Priorities, budget and accountability"],
      ],
    ),
  ],
  // 8 scorecard
  (topic, r) => [
    h2(r.pick(["A simple scorecard", "Score your current approach", "Self-assessment"])),
    p(r.pick([`Use this quick scorecard to see where your approach to ${topic} stands today.`, `Rate your team on each area below. Anything in the left column is the place to start.`])),
    table(
      ["Area", "Red flag", "Healthy sign"],
      [
        ["Definitions", "Everyone uses different terms", "Written, shared definitions"],
        ["Data", "Unknown age and source", "Verified, dated records"],
        ["Ownership", "Nobody accountable", "A named owner with a review cadence"],
        ["Measurement", "Activity counts only", "Outcome metrics against a baseline"],
      ],
    ),
    p(
      r.pick([
        "Most teams find one or two areas in the red. Fix those before adding new tools or tactics.",
        "Revisit the scorecard each quarter; it is a quick way to see whether improvements are sticking.",
      ]),
    ),
  ],
  // 9 AI
  (topic, r) => [
    h2(r.pick([`Where AI fits into ${topic}`, "The role of AI", "Using AI sensibly"])),
    p(
      r.para(
        [
          `AI tools can speed up parts of ${topic}, such as research, drafting, summarizing and spotting patterns in data.`,
          `AI is increasingly part of how teams approach ${topic}, mostly by removing repetitive work.`,
        ],
        [
          "They do not replace judgment, and they amplify whatever data you give them, good or bad.",
          "The quality of the output depends heavily on the quality and freshness of the input data.",
        ],
        [
          "Keep a human review step for anything customer-facing, and avoid sending personal data to tools your company has not approved.",
          "Start with low-risk tasks, measure the time saved, and only then expand to more visible work.",
        ],
      ),
    ),
  ],
  // 10 overlooked details
  (topic, r) => [
    h2(r.pick(["Details that are easy to overlook", "Small things that make a big difference", "Often-missed details"])),
    p(r.pick([`A few small details make a big difference to ${topic}:`, `These details rarely make it into playbooks, but they matter:`])),
    ul([
      "Recording why something failed, not just that it failed.",
      "Suppressing contacts who opted out across every tool, not just one.",
      "Checking time zones and local holidays before scheduling outreach.",
      "Keeping raw data alongside cleaned or normalized values.",
    ]),
    p(r.pick(["None of these takes long, and together they prevent a surprising share of problems.", "Build them into checklists so they happen by default rather than by memory."])),
  ],
];

/** Extra paragraph used when a post is still short after padding. */
export function extraParagraph(topic: string, r: Rng): BlogBlock {
  return p(
    r.pick([
      `A final thought: ${topic} rewards consistency more than sophistication. Teams that apply simple practices every week, on accurate data, usually outperform teams with elaborate plans applied sporadically.`,
      `The common thread across everything above is data you can trust. When the underlying records are accurate and current, ${topic} becomes easier to execute and much easier to measure.`,
      `Start small, measure honestly and expand what works. That approach to ${topic} compounds over a few quarters into a real advantage.`,
    ]),
  );
}

export function padSections(topic: string, r: Rng, cat: BlogCategory, count: number): BlogBlock[][] {
  return r.sample(PADS, count).map((f) => f(topic, r, cat));
}

const CLOSERS: Record<BlogCategory, [string, string][]> = {
  sales: [
    ["Put this into practice with Datarivo", "Datarivo gives sales teams verified emails and direct dials for 42M+ decision makers, plus buying-intent signals to decide who to call first. Build a custom prospect list or book a demo to see coverage in your territory."],
    ["Stop researching, start selling", "Datarivo delivers verified company and contact data with 98% email accuracy, so reps spend their time in conversations rather than spreadsheets. Book a demo to see your target accounts."],
  ],
  marketing: [
    ["Target the right accounts with Datarivo", "Datarivo combines 280M+ company profiles with buying-intent signals so marketing can build precise audiences and target account lists. Book a demo to see coverage for your ICP."],
    ["Build better audiences", "With verified firmographics and contact data across 150+ markets, Datarivo helps marketers reach the accounts sales actually wants. Request a custom list to get started."],
  ],
  "go-to-market": [
    ["Size and reach your market with Datarivo", "Datarivo pairs verified company and contact data across 150+ markets with custom market research for GTM teams. Book a demo to see real account counts for your next market."],
    ["Turn strategy into a target list", "From TAM sizing to named accounts and decision-makers, Datarivo helps GTM teams move from plan to pipeline. Request a custom B2B list for your segment."],
  ],
  "data-compliance": [
    ["Ask how your data is sourced", "Datarivo documents how its data is sourced and verified and supports suppression workflows, so you can build outreach processes that respect regional rules. Talk to our team about your markets."],
    ["Compliant data starts with transparency", "Datarivo provides verified B2B data with clear sourcing information and opt-out handling. Book a call to discuss your compliance requirements."],
  ],
  "industry-insights": [
    ["Explore industry data with Datarivo", "Datarivo maintains 12+ industry databases with verified company and decision-maker data. Request a custom list for your target industry or book a demo to explore coverage."],
    ["Get a custom industry list", "Datarivo can build a verified list of accounts and decision-makers for your target industry, segmented by the filters that matter. Book a demo to get started."],
  ],
  revops: [
    ["Keep your CRM accurate with Datarivo", "Datarivo's enrichment and verified data, with 98% email accuracy, help RevOps teams fill gaps, refresh stale records and keep routing reliable. Book a demo to test enrichment on your own records."],
    ["Fix the data layer", "Datarivo enriches and refreshes company and contact records so your CRM stays trustworthy. Send us a sample file to see match rates on your own data."],
  ],
  recruitment: [
    ["Find candidates and clients faster", "Datarivo provides verified contact data and company hiring signals that recruiters use for sourcing and business development. Book a demo to see coverage for your roles."],
    ["Reach the right people", "With verified contact data for 42M+ decision makers and professionals, Datarivo helps recruiting teams spend less time hunting for contact details. Request a custom list."],
  ],
  glossary: [
    ["Put the concept to work", "Datarivo provides verified company and contact data, enrichment and buying-intent signals for B2B teams. Book a demo to see how it fits your workflow."],
    ["See it in practice", "Explore more definitions in our glossary, or book a demo to see verified B2B data across 280M+ company profiles at Datarivo."],
  ],
};

export function closingCallout(cat: BlogCategory, r: Rng): BlogBlock {
  const [title, text] = r.pick(CLOSERS[cat]);
  return callout(title, text, "info");
}
