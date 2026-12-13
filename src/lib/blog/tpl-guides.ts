import type { BlogBlock, BlogCategory } from "../types";
import { Draft, Rng, h2, p, ul, ol, callout, cap, lc } from "./core";
import { GUIDES, type GuideInfo } from "./data-guides";

const WHY_EXTRA: Record<BlogCategory, string[]> = {
  sales: [
    "Sellers have a fixed number of hours. Anything that raises the share of those hours spent in real conversations with the right buyers compounds across a quarter.",
    "In most sales teams, the gap between average and top performers is less about talent than about focus: working the right accounts, at the right time, with a clear reason to reach out.",
    "Buyers have become more selective about who earns their attention. Teams that adapt their approach keep pipeline healthy while others blame the channel.",
  ],
  marketing: [
    "Marketing budgets are scrutinized more closely than ever. Programs that can show a clear line to pipeline keep their funding; programs that report activity do not.",
    "B2B buyers do much of their research before talking to sales. Marketing that reaches the right accounts during that research shapes the shortlist.",
    "The best marketing teams treat sales as their first customer. Programs designed with sales input get followed up, and follow-up is where pipeline is created.",
  ],
  "go-to-market": [
    "Go-to-market decisions are expensive to reverse. Grounding them in real account data and early tests reduces the cost of being wrong.",
    "Strategy is only useful when it changes what teams do on Monday morning. The goal is a decision that translates into lists, messages and targets.",
    "Growth-stage companies often discover their best market by accident. A deliberate approach gets there faster and with less wasted spend.",
  ],
  "data-compliance": [
    "Compliance failures in sales and marketing usually come from everyday decisions, such as which list to import or how to handle a reply, rather than from deliberate risk-taking.",
    "Regulators, customers and partners increasingly ask how prospect data is handled. A clear process is also a commercial advantage in security and vendor reviews.",
    "Good compliance practice and good data practice overlap heavily. The same discipline that keeps you on the right side of the rules also keeps your data accurate.",
  ],
  recruitment: [
    "Hiring markets change quickly, and the best candidates rarely stay available for long. Recruiters who build systems rather than relying on luck fill roles faster.",
    "Candidate experience is part of employer and agency brand. Respectful, relevant outreach improves response rates and reputation at the same time.",
    "Recruiting teams compete for the same scarce talent. Better data and sharper targeting are among the few durable advantages.",
  ],
  revops: [
    "Revenue operations sits underneath every go-to-market motion. When the foundations are solid, sales and marketing can move faster; when they are not, everything slows down.",
    "Small data and process problems compound. A field left blank today becomes a misrouted lead tomorrow and an inaccurate forecast at quarter-end.",
    "RevOps teams are judged on trust: whether leaders believe the numbers and reps believe the data. Consistent processes are how that trust is earned.",
  ],
  glossary: [""],
  "industry-insights": [""],
};

const DATA_FIT: Record<BlogCategory, string[]> = {
  sales: [
    "All of this depends on accurate data. Verified emails and direct dials, current titles and timely signals are what turn a good process into conversations. Datarivo provides verified company and contact data, buying signals and custom lists so reps spend their time selling instead of researching.",
    "Process improvements only pay off when the underlying records are current. If reps are calling wrong numbers or emailing people who left, fix the data before tuning the playbook. That is the problem Datarivo's verified contact data and enrichment are built to solve.",
  ],
  marketing: [
    "Targeting is only as precise as the data behind it. Accurate firmographics, current titles mapped to personas and reliable account matching make campaigns efficient and measurement honest. Datarivo supplies verified company and contact data and buying-intent signals to support exactly this.",
    "Audience quality decides campaign efficiency. Stale or incomplete records waste spend on people who have moved on or never fit. Datarivo's verified data and enrichment help keep audiences accurate as markets change.",
  ],
  "go-to-market": [
    "Every step above relies on real, account-level data: counts you can trust, firmographics that are current and contacts you can reach. Datarivo combines verified company and contact data with custom market research to support GTM decisions like these.",
    "Strategic choices are much easier when you can see the actual accounts behind each number. Datarivo's company database covers 280M+ company profiles across 150+ markets, and its research team can build custom datasets when off-the-shelf filters are not enough.",
  ],
  "data-compliance": [
    "Strong compliance depends on knowing where your data came from, how current it is and who has opted out. When evaluating data providers, including Datarivo, ask how data is sourced and verified, and how opt-outs and suppression requests are handled.",
    "Data practices and compliance are inseparable: provenance, retention and suppression are data problems as much as legal ones. Datarivo documents sourcing and supports suppression workflows so customers can build compliant processes on top of its data. This article is general information, not legal advice.",
  ],
  recruitment: [
    "Recruiting outcomes depend on reaching the right people with current contact details. Datarivo's verified contact data and company signals help recruiters find candidates and hiring companies faster.",
    "Outdated contact details are one of the biggest hidden costs in recruiting. Verified data, refreshed regularly, keeps outreach effective. Datarivo provides verified company and contact data that recruiting teams use for both sourcing and business development.",
  ],
  revops: [
    "Most of these steps depend on a reliable external data source for enrichment and refreshes. Datarivo provides verified company and contact data, enrichment and custom lists that RevOps teams use to keep CRMs accurate.",
    "Process and tooling get you part of the way; the rest is data quality. Datarivo supplies verified records with 98% email accuracy, along with enrichment to fill gaps and keep records current.",
  ],
  glossary: [""],
  "industry-insights": [""],
};

type Deep = (topic: string, r: Rng) => BlogBlock[];

const DEEP: Partial<Record<BlogCategory, Deep[]>> = {
  sales: [
    (t, r) => [
      h2(r.pick(["How this fits a rep's week", `Fitting ${t} into a busy week`, "Making time for it"])),
      p(r.para(
        [`The biggest obstacle to ${t} is rarely knowledge; it is time.`, `Reps do not lack advice about ${t}. They lack protected time to apply it.`],
        ["Block a recurring slot for it, ideally at the same time each day or week, and treat it like a customer meeting.", "Put it on the calendar as a recurring block and defend it from internal meetings."],
        ["Managers can help by inspecting the outcome in one-to-ones rather than asking about activity.", "Small, consistent effort beats occasional bursts, and it makes results easier to measure."],
      )),
      p(r.pick([
        "Pair the routine with accurate data so the time goes into conversations, not research. Reps who start each block with a ready list of verified contacts get through far more meaningful work.",
        "Preparation is what makes the block productive: a prioritized list, verified contact details and a clear angle for each account.",
      ])),
    ],
    (t, r) => [
      h2(r.pick(["What managers should coach", "Coaching the team", `How sales managers can support ${t}`])),
      p(r.para(
        [`Sales managers are the multiplier for ${t}.`, `A manager's attention decides whether ${t} becomes a habit or a forgotten training slide.`],
        ["Review real examples in team meetings, celebrate specific good practice and address gaps one-to-one.", "Use call recordings and real emails as coaching material rather than abstract advice."],
        ["Tie coaching to one or two metrics so progress is visible to everyone.", "Keep feedback specific: one thing to keep doing, one thing to change."],
      )),
      ul(["Review two or three real examples each week.", "Share what top performers do differently.", "Track one leading indicator per rep.", "Recognize improvement, not just results."]),
    ],
  ],
  marketing: [
    (t, r) => [
      h2(r.pick(["Aligning with sales", `Getting sales involved in ${t}`, "Making it a shared program"])),
      p(r.para(
        [`Marketing programs like ${t} work best when sales helps shape them.`, `${cap(t)} delivers more when sales is involved from the start.`],
        ["Invite a sales leader to the planning session, agree on the target accounts and define what happens when a prospect engages.", "Agree on the audience, the handoff criteria and the follow-up process before launch."],
        ["Then review results together, including the leads sales rejected and why.", "Close the loop with a monthly review of what converted and what did not."],
      )),
      p(r.pick([
        "Shared definitions and a shared dashboard are the simplest alignment tools. When both teams see the same numbers, conversations shift from blame to improvement.",
        "When marketing and sales look at the same pipeline report, it becomes much easier to agree on what to change next.",
      ])),
    ],
    (t, r) => [
      h2(r.pick(["Budget and resourcing", `Resourcing ${t}`, "What it takes to run"])),
      p(r.para(
        [`${cap(t)} does not have to be expensive, but it does need consistent resourcing.`, `Before scaling ${t}, be realistic about the people and budget it needs.`],
        ["Most programs need an owner, a modest content or media budget and reliable data for targeting.", "Plan for an owner's time, creative or content support and the data to target accurately."],
        ["Start with a pilot budget, measure cost per opportunity and scale only what works.", "Fund a small test first and let the cost-per-opportunity numbers decide the next step."],
      )),
      ul(["An owner with dedicated time.", "Accurate account and contact data.", "Content or creative support.", "A clear measurement plan."]),
    ],
  ],
  "go-to-market": [
    (t, r) => [
      h2(r.pick(["Turning analysis into action", "From plan to pipeline", "Making the strategy operational"])),
      p(r.para(
        [`Strategy work on ${t} is only valuable if it changes what teams do.`, `The output of ${t} should be specific enough to act on next week.`],
        ["Translate conclusions into named target accounts, messaging for each segment and clear targets for each team.", "Every conclusion should become a list, a message or a target that someone owns."],
        ["Schedule a review after one quarter to compare results with the assumptions.", "Then measure results against the original assumptions after a quarter."],
      )),
      p(r.pick([
        "Bottom-up account data is what makes this practical: when every number is tied to real companies, the plan doubles as a target list.",
        "Plans built on real account counts are easier to trust and easier to execute, because the target list already exists.",
      ])),
    ],
    (t, r) => [
      h2(r.pick(["Risks and assumptions to test", "Testing your assumptions", "What could make this wrong"])),
      p(r.pick([`Every ${t} decision rests on assumptions. Write them down and test the riskiest ones first.`, `List the assumptions behind your approach to ${t} and rank them by how much damage they would do if wrong.`])),
      ul(["Market size: are there enough reachable accounts?", "Fit: do these accounts actually feel the problem?", "Access: can you reach decision-makers efficiently?", "Economics: will deal sizes cover acquisition costs?"]),
    ],
  ],
  "data-compliance": [
    (t, r) => [
      h2(r.pick(["Documentation that helps", "Keeping the right records", "What to document"])),
      p(r.para(
        [`Good documentation turns ${t} from a vague obligation into a defensible practice.`, `If someone asks how you handle ${t}, documentation is your answer.`],
        ["Record the decision, the reasoning, who approved it and when it will be reviewed.", "Keep records short and current: what you do, why, who owns it and when it was last reviewed."],
        ["Store it where revenue and legal teams can both find it.", "Make it accessible to the people who apply it day to day, not just to legal."],
      )),
      ul(["The rule or lawful basis applied.", "Data sources and collection dates.", "How opt-outs and requests are handled.", "Owner and review date."]),
    ],
    (t, r) => [
      h2(r.pick(["Training the people who apply it", "Making it practical for revenue teams", "Bringing the team along"])),
      p(r.para(
        [`Policies on ${t} only work if the people sending emails and making calls understand them.`, `Revenue teams apply ${t} dozens of times a day, usually without thinking about it.`],
        ["Short, practical training with real examples is far more effective than long legal presentations.", "Give them a one-page summary and examples from your own outreach."],
        ["Refresh it when rules change or when you enter new markets. This is general information, not legal advice.", "Revisit training at least twice a year. This is general information, not legal advice."],
      )),
    ],
  ],
  recruitment: [
    (t, r) => [
      h2(r.pick(["Candidate experience", "Respecting the candidate's time", "How candidates experience it"])),
      p(r.para(
        [`Every step of ${t} shapes how candidates see you.`, `${cap(t)} is also a candidate experience exercise.`],
        ["Short, relevant messages, quick responses and honest information about the role build trust, even with people who say no today.", "Be clear about the role, respond quickly and close the loop with everyone you engage."],
        ["Candidates talk to each other, and today's 'not now' is often next year's hire.", "A respectful process keeps doors open for future roles."],
      )),
      ul(["Respond to every reply within two business days.", "Share salary ranges and key details early where possible.", "Close the loop with candidates you do not progress.", "Ask for feedback on the process."]),
    ],
    (t, r) => [
      h2(r.pick(["Working with hiring managers", "Aligning with hiring managers", "The hiring manager's role"])),
      p(r.para(
        [`${cap(t)} goes faster when hiring managers are engaged.`, `Hiring managers can make or break ${t}.`],
        ["Agree on the profile, the must-haves and the timeline at the start, and share market data so expectations are realistic.", "Start with a clear intake, share what the market looks like and agree on response times for feedback."],
        ["Regular, short updates keep momentum and trust.", "A weekly update with pipeline numbers prevents surprises."],
      )),
      ul(["A clear intake with must-haves and nice-to-haves.", "Agreed feedback turnaround times.", "Market data to calibrate expectations.", "A regular update cadence."]),
    ],
  ],
  revops: [
    (t, r) => [
      h2(r.pick(["Governance and ownership", `Who owns ${t}`, "Keeping it running"])),
      p(r.para(
        [`${cap(t)} needs an owner, or it decays.`, `Without clear ownership, ${t} slowly drifts back to where it started.`],
        ["Assign a named owner in RevOps, document the rules and keep a change log so others understand why things work the way they do.", "Name an owner, write the rules down and log every change."],
        ["Review the setup quarterly with sales and marketing stakeholders.", "Revisit it each quarter with the teams that depend on it."],
      )),
      ul(["A named owner and a backup.", "Written rules and definitions.", "A change log.", "A quarterly review with stakeholders."]),
    ],
    (t, r) => [
      h2(r.pick(["Change management", "Rolling out changes safely", "Introducing changes without disruption"])),
      p(r.para(
        [`Changes to ${t} affect many people at once.`, `Even small changes to ${t} can disrupt reps and reports.`],
        ["Test in a sandbox or with a pilot group, announce changes in advance and explain what users need to do differently.", "Pilot first, communicate clearly and give users a simple way to report problems."],
        ["Back up data before any bulk change.", "Always keep a way to roll back."],
      )),
    ],
  ],
};

function guideDraft(g: GuideInfo): Draft {
  const r = new Rng(`guide:${g.slug}`);
  const cat = g.category;
  const rollout = r.chance(0.5);
  const body: BlogBlock[] = [
    p(g.intro),
    p(
      r.pick([
        `This guide covers why ${g.topic} matters, a step-by-step approach, the mistakes to avoid and how to measure success.`,
        `Below is a practical walkthrough: why it matters, how to do it step by step, common pitfalls and the metrics to track.`,
        `Here is a step-by-step approach you can adapt to your own team, along with the mistakes we see most often and how to measure progress.`,
      ]),
    ),
    h2(r.pick([`Why ${g.topic} matters`, "Why it matters", `The case for getting ${g.topic} right`])),
    p(g.why),
    p(r.pick(WHY_EXTRA[cat])),
    h2(r.pick(["Step-by-step", "How to do it", "A step-by-step approach", "The process"])),
    ol(g.steps),
    p(
      r.pick([
        "You do not need to implement every step at once. Start with the first two or three, measure the effect, then add the rest.",
        "Treat the steps as a sequence: each one makes the next easier. Skipping the early ones usually means repeating them later.",
        "Adapt the details to your team's size and market, but keep the order. Most problems come from jumping straight to execution.",
      ]),
    ),
    h2(r.pick(["Common mistakes", "Mistakes to avoid", "Where teams go wrong"])),
    ul(g.mistakes),
    callout(r.pick(["Pro tip", "Quick win", "Tip"]), g.tip, "tip"),
    h2(r.pick(["How to measure success", "Metrics to track", "Measuring the impact"])),
    ul(g.metrics),
    p(
      r.para(
        [
          `Set a baseline before you change anything, so improvements are visible.`,
          `Capture where these numbers stand today before making changes.`,
        ],
        [
          `Review them monthly for the first quarter, then quarterly once the process is stable.`,
          `Look at trends over several weeks rather than reacting to a single data point.`,
        ],
      ),
    ),
  ];
  const deeps = r.shuffle(DEEP[cat] ?? []);
  if (deeps.length) body.push(...deeps[0](g.topic, r));
  if (deeps.length > 1) {
    const second = deeps[1](g.topic, r);
    body.push({ type: "h3", text: (second[0] as { text: string }).text }, ...second.slice(1));
  }
  if (rollout) {
    body.push(h2(r.pick(["A 30-day rollout plan", "Rolling it out in four weeks", "Getting started this month"])));
    body.push(
      ol([
        `Week 1: Agree on goals and owners, and capture baseline metrics for ${g.topic}.`,
        `Week 2: Implement the first steps with a small pilot group or segment.`,
        `Week 3: Review early results, fix what is not working and document the process.`,
        `Week 4: Roll out to the wider team and schedule a review at the end of the quarter.`,
      ]),
    );
    body.push(p(r.pick(DATA_FIT[cat])));
  } else {
    body.push(h2(r.pick(["Where data fits in", `The data behind ${g.topic}`, "Getting the data right"])));
    body.push(p(r.pick(DATA_FIT[cat])));
    body.push(
      ul([
        "Accurate, verified records with a known source and last-verified date.",
        "Consistent fields so filters, rules and reports work as intended.",
        "A recurring refresh so the process does not degrade over time.",
      ]),
    );
  }
  const firstSentence = g.intro.split(". ")[0].replace(/\.$/, "");
  return {
    family: "guide",
    slug: g.slug,
    title: g.title,
    category: cat,
    tags: g.tags.slice(0, 4),
    excerpts: [
      `${cap(firstSentence)}. A practical guide to ${g.topic}, with steps, mistakes to avoid and metrics.`,
      `A practical guide to ${g.topic}: why it matters, a step-by-step approach, common mistakes and the metrics to track.`,
      `Learn how to approach ${g.topic} with a step-by-step process, the most common mistakes and how to measure success.`,
    ],
    takeaways: [g.steps[0].replace(/\.$/, "") + ".", g.steps[Math.min(3, g.steps.length - 1)], `Avoid: ${lc(g.mistakes[0])}`, g.tip],
    body,
    faq: [
      { q: `Why does ${g.topic} matter?`, a: g.why.split(". ")[0].replace(/\.$/, "") + "." },
      { q: `What is the first step?`, a: g.steps[0] },
      { q: `What is the most common mistake?`, a: g.mistakes[0] },
      { q: `How do I measure success?`, a: `Track ${lc(g.metrics.join(", "))}.` },
    ],
    topic: g.topic,
  };
}

export function guideDrafts(): Draft[] {
  return GUIDES.map(guideDraft);
}
