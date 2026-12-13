import type { BlogBlock } from "../types";
import { Draft, Rng, h2, h3, p, ul, ol, table, callout, quote, cap, lc, list } from "./core";
import { REGIONS, COMPLIANCE, type RegionInfo, type ComplianceInfo } from "./data-regions";
import { SIGNALS, FUNCTIONS, TOOLS, type SignalInfo, type FunctionInfo, type ToolInfo } from "./data-misc";

const LEGAL = "This article is general information, not legal advice. Laws change and their application depends on your circumstances, so confirm your approach with qualified counsel before launching campaigns.";

// ---------------------------------------------------------------- region prospecting
function regionDraft(g: RegionInfo): Draft {
  const r = new Rng(`region:${g.slug}`);
  const N = cap(g.name);
  const short = g.name.replace(/^the /, "");
  const isState = g.kind === "state";
  const body: BlogBlock[] = [
    p(
      r.para(
        [
          `${N} is ${isState ? "one of the most active B2B markets in the US" : "a significant market for B2B companies"}, but prospecting there works best when you respect its specifics.`,
          `Prospecting in ${g.name} can be highly productive, provided your targeting, messaging and compliance reflect the local market.`,
          `B2B teams expanding into ${g.name} often reuse their home-market playbook and wonder why results lag.`,
        ],
        [
          `Activity concentrates in hubs such as ${list(g.hubs.slice(0, 3))}, and key sectors include ${list(g.industries.slice(0, 3))}.`,
          `Its business centers include ${list(g.hubs.slice(0, 3))}, with strong sectors in ${list(g.industries.slice(0, 3))}.`,
        ],
        [
          `This guide covers how to build a target list, adapt outreach and stay compliant.`,
          `Below is a practical guide to list building, outreach, compliance basics and timing.`,
        ],
      ),
    ),
    h2(r.pick([`${cap(short)} at a glance`, "The market at a glance", "Key facts for prospectors"])),
    table(
      ["Factor", "What to know"],
      [
        ["Major business hubs", list(g.hubs)],
        ["Key industries", list(g.industries)],
        ["Business language", g.lang],
        ["Time zone", g.tz],
      ],
    ),
    h2(r.pick([`Building a ${short} target list`, "Building your target list", "Step 1: Build the list"])),
    p(
      r.para(
        [
          `Start by defining which of ${short}'s sectors match your ICP, then apply size and location filters.`,
          `Begin with the sectors where you already have customers and references, such as ${g.industries[0]} or ${g.industries[1]}.`,
        ],
        [
          isState
            ? `Many companies headquartered elsewhere have significant operations in ${short}, so filter by office location as well as headquarters.`
            : `Multinationals often run regional operations from ${g.hubs[0]}, so decide whether you are targeting local companies, regional headquarters or both.`,
          `Decide early whether you are targeting local headquarters or local offices of larger groups, because decision rights differ.`,
        ],
      ),
    ),
    ol([
      `Filter by industry, focusing first on ${g.industries.slice(0, 2).join(" and ")}.`,
      `Filter by location: headquarters or offices in ${list(g.hubs.slice(0, 3))}.`,
      "Apply size filters that match your typical customer.",
      "Map two to four decision-makers per account and verify their contact details.",
      "Prioritize accounts showing recent signals such as hiring or expansion.",
    ]),
    ...g.industries.slice(0, 3).flatMap((ind, i) => [
      h3(`Sector snapshot: ${ind}`),
      p(
        r.para(
          [
            `${cap(ind)} is one of the sectors that defines business in ${g.name}, with activity concentrated around ${g.hubs[i % g.hubs.length]}.`,
            `In ${g.name}, ${ind} companies cluster around ${g.hubs[i % g.hubs.length]} and nearby markets.`,
            `${cap(ind)} accounts in ${g.name} range from local specialists to regional operations of global groups.`,
          ],
          [
            "Map both headquarters and local operations, because the person who decides may sit in either.",
            "Separate locally headquartered firms from regional offices of international groups; their buying processes differ.",
            "Use sector-specific filters, not just the industry label, to find the accounts that genuinely fit.",
          ],
        ),
      ),
    ]),
    h2(r.pick(["Adapting your outreach", `Outreach that works in ${short}`, "Step 2: Adapt the message"])),
    p(g.culture),
    p(
      r.pick([
        `Use local references where you can: a customer in ${g.hubs[0]}, a relevant regulation or an industry event. Local proof builds credibility faster than generic case studies.`,
        `Local examples help. Mentioning a customer or partner in ${g.hubs[0]} or ${g.hubs[1] ?? g.hubs[0]} makes your message feel relevant rather than mass-produced.`,
      ]),
    ),
    callout("Language matters", `Business language: ${g.lang}. ${r.pick(["Match the buyer's preferred language wherever possible.", "Localized messaging usually outperforms translated templates."])}`, "tip"),
    h2(r.pick(["Compliance basics", "Stay compliant", "Rules to know before you send"])),
    p(g.law),
    p(LEGAL),
    h2(r.pick(["Timing and follow-up", "When to reach out", "Timing your outreach"])),
    p(
      r.para(
        [`Schedule sends and calls for the recipient's working hours (${g.tz}).`, `Time zone: ${g.tz}. Schedule touches for local business hours.`],
        [g.timing],
      ),
    ),
  ];
  return {
    family: "region",
    slug: `b2b-prospecting-in-${g.slug}`,
    title: r.pick([`B2B Prospecting in ${N}: A Practical Guide`, `How to Prospect B2B Buyers in ${N}`, `Selling Into ${N}: A B2B Prospecting Playbook`]),
    category: "go-to-market",
    tags: [short.toLowerCase(), "regional prospecting", "international", "list building"].slice(0, 4),
    excerpts: [
      `How to prospect B2B buyers in ${g.name}: key hubs and industries, building a target list, adapting outreach, compliance basics and timing.`,
      `A practical guide to B2B prospecting in ${g.name}, covering market facts, list building, local outreach tips and compliance essentials.`,
    ],
    takeaways: [
      `Key hubs include ${list(g.hubs.slice(0, 3))}; key sectors include ${list(g.industries.slice(0, 3))}.`,
      "Filter by office location as well as headquarters, and verify contacts before outreach.",
      "Adapt tone and language to local business culture.",
      "Check local outreach rules before launching campaigns.",
    ],
    body,
    faq: [
      { q: `What are the main business hubs in ${g.name}?`, a: `${cap(list(g.hubs))}.` },
      { q: `Which industries are strongest in ${g.name}?`, a: `${cap(list(g.industries))}.` },
      { q: `What rules apply to B2B outreach in ${g.name}?`, a: g.law },
      { q: "When is the best time to reach out?", a: g.timing },
    ],
    topic: `prospecting in ${g.name}`,
  };
}

// ---------------------------------------------------------------- region compliance
function complianceDraft(c: ComplianceInfo): Draft {
  const r = new Rng(`compliance:${c.slug}`);
  const N = cap(c.name);
  const short = c.name.replace(/^the /, "");
  const body: BlogBlock[] = [
    p(
      r.para(
        [
          `Before you email or call prospects in ${c.name}, it pays to understand the local rules.`,
          `Outreach rules in ${c.name} differ in important ways from other markets.`,
          `B2B teams prospecting into ${c.name} need to understand which laws apply to email, phone and prospect data.`,
        ],
        [
          `Getting them wrong can mean complaints, regulatory attention and damage to your brand.`,
          `This guide summarizes the main laws, what they mean for email and phone outreach, and a practical checklist.`,
        ],
      ),
    ),
    callout("Not legal advice", LEGAL, "warning"),
    h2(r.pick([`The main laws in ${short}`, "Which laws apply", "The legal landscape"])),
    ul(c.laws),
    p(`Enforcement and guidance come mainly from ${c.regulator}.`),
    h2(r.pick(["Email outreach", "Cold email rules", `Emailing prospects in ${short}`])),
    p(c.email),
    p(
      r.pick([
        "Whatever the legal basis, always identify yourself clearly, explain why you are contacting the person and offer a simple way to opt out.",
        "Even where B2B email is permitted, relevance to the recipient's role, clear sender identification and an easy opt-out are expected.",
      ]),
    ),
    h2(r.pick(["Phone outreach", "Cold calling rules", `Calling prospects in ${short}`])),
    p(c.phone),
    h2(r.pick(["Key points and practical steps", "What to keep in mind", "Practical considerations"])),
    ul([
      ...c.extra,
      "Record the source of every prospect record and the date it was obtained.",
      "Sync opt-outs and objections across every tool that contacts prospects.",
    ]),
    p(
      /consent|opt-in|stricter|strict/i.test(c.email)
        ? r.pick([
            `Because email rules in ${short} lean toward consent, many teams shift their channel mix: events, partnerships, content and inbound programs carry more of the load, and cold email is used selectively, where a valid basis is documented.`,
            `With consent playing a larger role in ${short}, outbound teams often rely more on events, referrals, partner introductions and content that earns opt-ins, and reserve direct email for contacts with a documented basis.`,
          ])
        : r.pick([
            `Because B2B email is generally permitted in ${short} when the rules above are followed, email can remain a core channel. The emphasis shifts to relevance, transparency and fast handling of objections.`,
            `Email can stay central to outreach in ${short}, provided messages are relevant to the recipient's role, clearly identify the sender and make opting out easy.`,
          ]),
    ),
    h3(r.pick([`Building a compliant sequence for ${short}`, "Designing the sequence", "Putting it into a sequence"])),
    ol([
      `Tag every contact with country so ${short}-specific rules can be applied automatically.`,
      "Confirm the basis for contacting each person before they enter a sequence.",
      "Use templates that identify the sender clearly and include a working opt-out.",
      "Keep sequences short and relevant to the recipient's role.",
      "Route replies that object, unsubscribe or request data to a defined owner.",
      "Review the sequence with someone familiar with local rules before launch.",
    ]),
    h3(r.pick(["Common mistakes", `Mistakes teams make in ${short}`, "Pitfalls to avoid"])),
    ul([
      "Applying home-market rules without checking local requirements.",
      "Importing purchased lists without knowing how the data was collected.",
      "Keeping opt-outs in one tool while other tools keep contacting people.",
      "Ignoring requests to know where data came from.",
    ]),
    h3(r.pick(["Questions to ask your counsel", "What to confirm with legal", "Questions for your legal team"])),
    ol([
      `Which lawful basis or consent standard applies to our outreach in ${short}?`,
      "Does the rule differ for individual professionals, sole traders and companies?",
      "What must our privacy notice and outreach messages say?",
      "How long can we keep prospect data, and what must we keep to honor opt-outs?",
      "Are there sector-specific rules for the industries we target?",
    ]),
    h2(r.pick(["Working with data providers", "Choosing compliant data", "Data sourcing considerations"])),
    p(
      r.pick([
        `Using third-party data does not transfer your obligations to the provider. Ask how data covering ${c.name} is sourced, how individuals are informed and how opt-outs are handled. Datarivo documents its sourcing and supports suppression workflows so customers can apply local rules.`,
        `Ask any data provider, including Datarivo, how records for ${c.name} are collected, verified and refreshed, and how suppression requests are propagated. The answers should be specific.`,
      ]),
    ),
  ];
  return {
    family: "compliance-region",
    slug: `b2b-outreach-compliance-${c.slug}`,
    title: r.pick([`B2B Outreach Compliance in ${N}: Email, Phone and Data Rules`, `Is Cold Outreach Legal in ${N}? A B2B Compliance Guide`, `Prospecting Compliance Guide: ${N}`]),
    category: "data-compliance",
    tags: [short.toLowerCase(), "compliance", "cold email", "privacy"],
    excerpts: [
      `The main laws governing B2B email, phone outreach and prospect data in ${c.name}, plus a practical compliance checklist. General information, not legal advice.`,
      `A plain-English overview of B2B outreach rules in ${c.name}: which laws apply, what they mean for cold email and calls, and practical next steps.`,
    ],
    takeaways: [
      `Key laws: ${c.laws.slice(0, 2).join("; ")}.`,
      c.email.split(". ")[0].replace(/\.$/, "") + ".",
      "Record data sources and sync opt-outs across every tool.",
      "Confirm your approach with qualified counsel.",
    ],
    body,
    faq: [
      { q: `Is B2B cold email legal in ${c.name}?`, a: c.email },
      { q: `Can I cold call businesses in ${c.name}?`, a: c.phone },
      { q: `Who enforces these rules in ${c.name}?`, a: cap(c.regulator) + "." },
    ],
    topic: `outreach compliance in ${c.name}`,
  };
}

// ---------------------------------------------------------------- signals
function signalSales(s: SignalInfo): Draft {
  const r = new Rng(`signal-sales:${s.slug}`);
  const body: BlogBlock[] = [
    p(
      r.para(
        [
          `Few signals create a clearer reason to reach out than ${s.label}.`,
          `${cap(s.label)} is one of the most useful triggers in B2B sales, if you act on it well.`,
          `When an account shows ${s.label}, its priorities are shifting, and shifting priorities create openings.`,
        ],
        [s.meaning],
        [`Here is how to turn it into conversations.`, `This playbook covers why it matters, how to spot it, who to contact and what to say.`],
      ),
    ),
    h2(r.pick(["Why this signal matters", "Why it predicts buying", "What the signal tells you"])),
    p(s.why),
    h2(r.pick(["How to spot it", "Where to find the signal", "Detecting the signal"])),
    ul(s.detect),
    p(
      r.pick([
        "Combine sources where possible. A single source can be late or incomplete, and corroboration raises confidence.",
        "Set up alerts rather than checking manually; speed is part of the advantage.",
      ]),
    ),
    h2(r.pick(["Who to contact", "Mapping the right people", "Picking your targets"])),
    ul(s.who),
    p(`The best window is usually ${s.window}.`),
    h2(r.pick(["What to say", "Messaging that works", "The outreach angle"])),
    p(`Angle: ${s.angle}`),
    quote(s.opener, "Example opener (replace placeholders such as {area} with the problem you solve)"),
    callout("Avoid this", s.avoid, "warning"),
    h3(r.pick(["A sample sequence", "Example multichannel sequence", "What the sequence can look like"])),
    ol([
      `Day 1: Email to the primary contact with the angle above, plus a call attempt.`,
      `Day 3: LinkedIn connection with a short, relevant note.`,
      `Day 5: Email to a second stakeholder (${lc(s.who[1])}) with a role-specific angle.`,
      "Day 8: Call attempt and short voicemail.",
      "Day 12: Final email offering a useful resource and an easy way to say 'not now'.",
    ]),
    h3(r.pick(["A call talk track", "On the phone", "What to say on a call"])),
    p(
      r.para(
        [
          "On calls, keep the reference to the event light and move quickly to a question.",
          "When calling, mention the change briefly and ask a question that invites the prospect to talk.",
        ],
        [
          `For example: "I noticed the news about ${s.label.replace(/^an? /, "the ")}. Usually that means a lot of decisions in a short time. How is it affecting your team?"`,
          `Something like: "Teams going through ${s.label} often tell us priorities shift quickly. What is changing for you?"`,
        ],
      ),
    ),
    ul([
      `"It's too early." Offer to check back at a specific time within ${s.window.replace(/^roughly |^typically /, "")}.`,
      `"We have it covered." Ask what they are doing today and whether it scales with the change.`,
      `"Who are you?" Explain in one sentence why the change made you reach out.`,
    ]),
    h3(r.pick(["Qualifying signal accounts", "Not every signal is worth chasing", "Filtering the noise"])),
    p(
      r.para(
        [`Not every account showing ${s.label} is a good prospect.`, `${cap(s.label)} is a reason to look, not a reason to pitch.`],
        [
          "Check fit first: industry, size, region and whether the change plausibly creates the need you solve.",
          "Confirm ICP fit and look for a second supporting signal before investing heavy effort.",
        ],
        [
          "Accounts that pass both checks deserve fast, personalized outreach; the rest can go into lighter-touch programs.",
          "Concentrate effort where fit and timing overlap.",
        ],
      ),
    ),
    h2(r.pick(["Making it repeatable", "Turning it into a play", "Operationalizing the signal"])),
    ol([
      "Filter signal accounts by ICP fit before anyone acts.",
      "Route each signal to the account owner with the predefined angle.",
      "Run a short, multichannel sequence across two or three stakeholders.",
      "Tag activities by signal so you can measure conversion.",
      `Expire the play after ${s.window.replace(/^roughly |^typically /, "")}.`,
    ]),
  ];
  return {
    family: "signal",
    slug: `selling-after-${s.slug}`,
    title: s.salesTitle,
    category: "sales",
    tags: ["trigger events", "signals", "outbound", s.slug.split("-")[0]],
    excerpts: [
      `How to turn ${s.label} into pipeline: why the signal matters, how to spot it, who to contact, what to say and how to make it repeatable.`,
      `A sales playbook for ${s.label}: detection sources, the right stakeholders, timing windows, example messaging and mistakes to avoid.`,
    ],
    takeaways: [s.why.split(". ")[0].replace(/\.$/, "") + ".", `Best window: ${s.window}.`, `Angle: ${lc(s.angle)}`, `Avoid: ${lc(s.avoid)}`],
    body,
    faq: [
      { q: `Why is ${s.label} a buying signal?`, a: s.why },
      { q: "When should I reach out?", a: `Usually ${s.window}.` },
      { q: "Who should I contact?", a: cap(list(s.who.map(lc))) + "." },
    ],
    topic: s.label,
  };
}

function signalMarketing(s: SignalInfo): Draft {
  const r = new Rng(`signal-mkt:${s.slug}`);
  const body: BlogBlock[] = [
    p(
      r.para(
        [
          `Trigger-based campaigns outperform calendar-based ones because they reach accounts at the moment something changes.`,
          `${cap(s.label)} is a strong campaign trigger: it signals change, and change creates demand.`,
          `Marketers often leave trigger events to sales. Campaigns built around ${s.label} can warm accounts up before the first call.`,
        ],
        [s.meaning, s.why.split(". ")[0] + "."],
      ),
    ),
    h2(r.pick(["Building the audience", "Who to target", "Step 1: Build the audience"])),
    p(
      r.pick([
        "Start with accounts that fit your ICP and show the signal, then add the personas most affected by the change.",
        "Filter signal accounts by fit first, then map the stakeholders who will feel the change most directly.",
      ]),
    ),
    ul(s.who),
    h2(r.pick(["Data sources for the trigger", "Finding the trigger", "Step 2: Detect the trigger"])),
    ul(s.detect),
    h2(r.pick(["Campaign structure", "Designing the campaign", "Step 3: Design the campaign"])),
    table(
      ["Channel", "Role in the campaign"],
      [
        ["Paid social and display", "Build familiarity with the affected personas"],
        ["Email", "Deliver a useful asset tied to the change"],
        ["Content", `Address the challenge behind ${s.label} directly`],
        ["Sales follow-up", "Coordinate outreach after engagement"],
      ],
    ),
    p(`Campaign message: ${s.angle}`),
    callout("Timing", `Run the campaign during ${s.window}. After that, relevance fades and the audience should roll off.`, "info"),
    h3(r.pick(["Content ideas", "What to offer the audience", "Assets that work for this trigger"])),
    ul([
      `A short checklist for teams dealing with ${s.label}.`,
      "A benchmark or survey result from peers who went through the same change.",
      "A customer example showing the first 90 days after a similar event.",
      "A brief webinar or workshop on the decisions the change forces.",
    ]),
    h3(r.pick(["An example four-week timeline", "Campaign timeline", "How the weeks break down"])),
    ol([
      "Week 1: Detect signal accounts, check fit and build persona audiences.",
      "Week 2: Launch ads and the first email with a useful asset.",
      "Week 3: Retarget engaged contacts and hand engaged accounts to sales.",
      "Week 4: Follow up with a second asset and review results by account.",
    ]),
    p(
      r.para(
        [
          `Tailor creative to each persona affected by ${s.label}.`,
          "One message rarely fits every stakeholder.",
        ],
        [
          `For example, ${lc(s.who[0])} will care about strategic implications, while ${lc(s.who[s.who.length - 1])} will care about day-to-day execution.`,
          `What resonates with ${lc(s.who[0])} is usually different from what resonates with ${lc(s.who[1])}, so write separate variants.`,
        ],
        [
          "Keep budgets modest at first; signal audiences are small, so frequency caps matter.",
          "Signal audiences are small by nature, so watch frequency and avoid overexposure.",
        ],
      ),
    ),
    h3(r.pick(["Coordinating with sales", "The sales handoff", "Bringing sales in"])),
    p(
      r.para(
        [
          "Campaigns built on triggers work best when sales follows up quickly.",
          "Trigger campaigns create a short window of relevance, so coordination with sales matters.",
        ],
        [
          `Share the audience list with account owners, give them the same angle (${lc(s.angle)}) and agree on what engagement should prompt a call.`,
          "Give account owners the list, the message angle and clear rules for when engagement should trigger outreach.",
        ],
      ),
    ),
    h2(r.pick(["Measuring the campaign", "How to measure it", "Step 4: Measure"])),
    ul([
      "Engagement rate of signal accounts versus a non-signal control group.",
      "Meetings and opportunities created within the campaign window.",
      "Pipeline influenced by the campaign.",
      "Time from signal detection to first touch.",
    ]),
    p(`One caution: ${lc(s.avoid)}`),
  ];
  return {
    family: "signal",
    slug: `${s.slug}-trigger-campaigns`,
    title: s.mktTitle,
    category: "marketing",
    tags: ["trigger campaigns", "signals", "abm", s.slug.split("-")[0]],
    excerpts: [
      `How to build marketing campaigns around ${s.label}: audience, data sources, campaign structure, timing and how to measure the results.`,
      `A marketer's playbook for ${s.label}-triggered campaigns, from building the audience to coordinating channels and measuring pipeline impact.`,
    ],
    takeaways: [`Trigger: ${s.meaning.replace(/\.$/, "")}.`, "Filter signal accounts by fit before building audiences.", `Run campaigns during ${s.window}.`, "Measure against a non-signal control group."],
    body,
    faq: [
      { q: `Why build a campaign around ${s.label}?`, a: s.why },
      { q: "How long should the campaign run?", a: `Typically ${s.window}.` },
      { q: "How do I measure success?", a: "Compare engagement, meetings and pipeline for signal accounts with a control group." },
    ],
    topic: `${s.label} campaigns`,
  };
}

// ---------------------------------------------------------------- recruiting functions
function functionDraft(f: FunctionInfo): Draft {
  const r = new Rng(`function:${f.slug}`);
  const body: BlogBlock[] = [
    p(
      r.para(
        [
          `Hiring ${f.lower} is competitive, and the best candidates are rarely browsing job boards.`,
          `If you recruit ${f.lower}, you already know that posting a job and waiting rarely produces the shortlist you want.`,
          `Sourcing ${f.lower} well requires precise targeting, accurate contact details and outreach that respects candidates' time.`,
        ],
        [
          `They work across ${f.where}.`,
          `Demand for them spans ${f.where}.`,
        ],
        [`This playbook covers where to find them, how to screen, and how to reach out.`, `Here is a data-driven approach to sourcing them.`],
      ),
    ),
    h2(r.pick(["Where they work", "Mapping the talent pool", "Step 1: Map the market"])),
    p(
      r.pick([
        `Start by mapping companies where ${f.lower} work today, then filter by location, size and the type of work they do. Common titles include ${list(f.titles)}.`,
        `Build a target list of employers in ${f.where.split(",")[0]} and adjacent sectors. Search across title variants such as ${list(f.titles)}.`,
      ]),
    ),
    ul(f.titles.map((t) => `${t}`)),
    h2(r.pick(["What to screen for", "Signals of fit", "Step 2: Define fit"])),
    table(
      ["Signal", "Why it matters"],
      f.skills.map((s) => [cap(s), r.pick(["Predicts ability to succeed in the role", "Separates strong candidates from adjacent profiles", "Shortens screening", "Reduces mismatches later in the process"])]),
    ),
    callout("Data quirk", f.quirk, "tip"),
    h2(r.pick(["Outreach that gets replies", "Reaching passive candidates", "Step 3: Reach out"])),
    p(
      r.para(
        [
          `What motivates ${f.lower} to move? Usually ${list(f.motivators)}.`,
          `Lead with what matters to them: ${list(f.motivators)}.`,
        ],
        [
          "Mention one specific reason you contacted them, keep the first message short and ask whether they are open to a conversation.",
          "Keep the first message short, specific to their background and easy to answer.",
        ],
      ),
    ),
    quote(
      r.pick([
        `Hi {first_name}, your experience with ${f.skills[0]} stood out. We are working with a team that offers ${f.motivators[0]} and is hiring for a ${f.titles[1]} role. Open to hearing more?`,
        `Hi {first_name}, I am recruiting a ${f.titles[0]} for a team known for ${f.motivators[1]}. Given your background in ${f.skills[1]}, I thought it might be relevant. Worth a short chat?`,
      ]),
      "Example first message",
    ),
    h3(r.pick(["A step-by-step sourcing workflow", "The sourcing workflow", "Putting it together"])),
    ol([
      `Agree the profile with the hiring manager, including must-have ${f.skills[0]}.`,
      `Build a list of target employers across ${f.where.split(",")[0]} and adjacent sectors.`,
      `Search title variants such as ${list(f.titles.slice(0, 3))}, filtered by location and seniority.`,
      "Verify contact details before outreach.",
      "Send short, personalized messages and follow up two or three times across channels.",
      "Track responses by message and source, and refine weekly.",
    ]),
    h3(r.pick(["Selling the opportunity", "What to emphasize", "Positioning the role"])),
    ul(f.motivators.map((m) => r.pick([`${cap(m)}: be specific about what the role actually offers here.`, `${cap(m)}: give a concrete example rather than a general promise.`, `${cap(m)}: if this is a strength, lead with it.`]))),
    h3(r.pick(["Common sourcing mistakes", `Mistakes when recruiting ${f.lower}`, "Traps to avoid"])),
    ul([
      `Searching only the most common title, ${f.titles[0]}, and missing adjacent profiles.`,
      `Over-weighting years of experience instead of ${f.skills[0]}.`,
      "Sending long messages that read like job ads.",
      "Letting contact details for promising past candidates go stale.",
    ]),
    h3(r.pick(["Screening tips", "Making screening calls count", "The first conversation"])),
    p(
      r.para(
        [
          `On the first call, confirm ${f.skills[1]} and ${f.skills[2]} early, then spend most of the time on motivation.`,
          `Use the screening call to test ${f.skills[1]} and to understand what would make the candidate move.`,
        ],
        [
          `If ${f.motivators[0]} and ${f.motivators[1]} are not part of the offer, be honest; it saves time on both sides.`,
          "Be transparent about the role's trade-offs; candidates appreciate it and offer acceptance rates improve.",
        ],
      ),
    ),
    ul(["Response rate by message variant.", "Screen-to-interview ratio.", "Time from first contact to interview.", "Offer acceptance rate."]),
    h2(r.pick(["Compliance and candidate data", "Handling candidate data responsibly", "Privacy considerations"])),
    p(
      r.pick([
        "Candidate data is personal data. Inform candidates how you use it, honor opt-outs and deletion requests, and apply retention periods. Rules differ by country, so check local requirements, especially in Europe.",
        "Treat candidate contact details with care: explain how you obtained them if asked, respect opt-outs and keep records only as long as needed. This is general information, not legal advice.",
      ]),
    ),
  ];
  return {
    family: "recruiting",
    slug: `how-to-source-${f.slug}`,
    title: r.pick([`How to Source ${f.plural}: A Data-Driven Recruiting Playbook`, `Recruiting ${f.plural}: Sourcing, Screening and Outreach`, `Finding and Hiring ${f.plural}: A Sourcing Guide`]),
    category: "recruitment",
    tags: ["sourcing", "recruiting", f.slug.replace(/-/g, " "), "passive candidates"],
    excerpts: [
      `How to source ${f.lower}: where they work, title variants to search, signals of fit, outreach that gets replies and candidate data compliance.`,
      `A data-driven playbook for recruiting ${f.lower}, from mapping the talent pool to screening signals and writing first messages that get answered.`,
    ],
    takeaways: [`Search across title variants such as ${list(f.titles.slice(0, 3))}.`, `Screen for ${f.skills[0]} and ${f.skills[1]}.`, `Lead outreach with ${f.motivators[0]}.`, "Handle candidate data in line with privacy rules."],
    body,
    faq: [
      { q: `Where do ${f.lower} work?`, a: cap(f.where) + "." },
      { q: `What motivates ${f.lower} to change jobs?`, a: `Commonly ${list(f.motivators)}.` },
      { q: `What should I screen for when hiring ${f.lower}?`, a: cap(list(f.skills)) + "." },
    ],
    topic: `sourcing ${f.lower}`,
  };
}

// ---------------------------------------------------------------- tools
function toolEnrich(t: ToolInfo): Draft {
  const r = new Rng(`tool-enrich:${t.slug}`);
  const crm = t.kind === "CRM";
  const body: BlogBlock[] = [
    p(
      r.para(
        [
          `${t.name} is only as useful as the data inside it.`,
          `Many teams run ${t.name} with half-empty records and wonder why routing, segmentation and reporting break.`,
          `Enrichment turns thin ${t.name} records into records you can route, score and personalize.`,
        ],
        [
          `Enriching ${t.objects} with firmographics and verified contact details fixes most of that.`,
          `A deliberate enrichment workflow fills the gaps without overwriting good data.`,
        ],
        [`Here is a practical workflow for doing it well.`, `This guide walks through what to enrich, how and how often.`],
      ),
    ),
    h2(r.pick(["What to enrich", "Choosing the fields", "Step 1: Choose fields"])),
    table(
      ["Field", "Why it matters", "Overwrite rule"],
      [
        ["Industry and company size", "Segmentation, routing and scoring", "Fill blanks; refresh twice a year"],
        ["Country and region", "Territories and compliance", "Fill blanks; overwrite if clearly wrong"],
        ["Verified work email", "Outreach and deliverability", "Replace bounced or unverified values"],
        ["Direct dial", "Calling programs", "Add; keep existing verified numbers"],
        ["Job title, seniority and function", "Personas and routing", "Refresh on job change"],
      ],
    ),
    h2(r.pick(["The enrichment workflow", `Enriching ${t.name} step by step`, "Step 2: Run the workflow"])),
    ol([
      `Export or query the ${t.objects} you want to enrich, starting with active pipeline and target accounts.`,
      "Clean inputs first: remove duplicates and fix obvious formatting issues.",
      "Send records to your enrichment source and review match rates.",
      `Load results back into ${t.name} using its standard import tools, an integration platform or an API.`,
      "Record the source and date for enriched fields.",
      `Use ${t.automation} to trigger enrichment for new records automatically where possible.`,
    ]),
    p(
      r.pick([
        `Datarivo can deliver enriched records as a CSV or through its enrichment API, which makes it straightforward to load results into ${t.name}.`,
        `Whichever provider you use, Datarivo included, test match rates and accuracy on a sample of your own ${t.name} records before enriching everything.`,
      ]),
    ),
    h2(r.pick(["Overwrite rules", "Protecting good data", "Step 3: Set overwrite rules"])),
    p(
      r.pick([
        `The biggest risk in enrichment is replacing accurate data with worse data. Decide field by field whether enrichment can overwrite existing values, only fill blanks or never touch the field.`,
        `Set rules before the first import. Rep-entered notes and verified values deserve protection; blank or bounced fields can be filled freely.`,
      ]),
    ),
    callout(crm ? "Start with routing fields" : "Keep a raw copy", crm ? `Fields that drive assignment and segmentation in ${t.name} give the fastest return on enrichment.` : `Keep an untouched copy of the original data in ${t.name} so you can audit or reverse changes.`, "tip"),
    h3(r.pick(["Which records to enrich first", "Prioritizing records", "Where to start"])),
    table(
      ["Record group", "Priority", "Why"],
      [
        ["Open opportunities", "Highest", "Accurate contacts protect active deals"],
        ["Target accounts", "High", "Outreach and ads depend on them"],
        ["New inbound leads", "High", "Routing and speed to lead"],
        ["Dormant records", "Low", "Verify only before reuse"],
      ],
    ),
    p(
      r.para(
        [
          "There are two ways to run enrichment: in real time as records are created, or in scheduled batches.",
          "Real-time and batch enrichment solve different problems.",
        ],
        [
          "Real-time enrichment suits inbound leads, where routing speed matters. Batch enrichment suits existing records and pre-campaign refreshes, where cost control matters more than speed.",
          "Use real time for new inbound leads that need routing immediately, and batches for periodic refreshes of the existing database.",
        ],
      ),
    ),
    h3(r.pick([`Automating with ${t.automation}`, "Automating enrichment", "Keeping enrichment running automatically"])),
    p(
      r.para(
        [
          `Once the manual workflow is reliable, use ${t.automation} in ${t.name} to trigger enrichment when new records are created or when key fields are blank.`,
          `${cap(t.automation)} can flag new or incomplete records in ${t.name} so they are enriched without anyone remembering to do it.`,
        ],
        [
          "Add a scheduled job to re-check records that have not been verified in 90 days.",
          "Schedule periodic refreshes for active pipeline and target accounts.",
        ],
        [
          "Log every automated change so you can audit it later.",
          "Keep an audit trail of what changed, when and from which source.",
        ],
      ),
    ),
    h3(r.pick(["Common pitfalls", "Mistakes to avoid", "What goes wrong"])),
    ul([
      "Enriching every record, including ones nobody will ever contact.",
      "Letting enrichment overwrite values reps entered deliberately.",
      "Skipping deduplication, which multiplies enrichment costs.",
      "Never checking accuracy after the first import.",
    ]),
    h2(r.pick(["Measuring results", "How to know it's working", "Step 4: Measure"])),
    ul(["Match rate and field-level fill rates.", "Bounce rate on enriched emails.", "Routing accuracy and speed to lead.", "Cost per useful enriched record."]),
  ];
  return {
    family: "tool",
    slug: `enrich-leads-in-${t.slug}`,
    title: r.pick([`How to Enrich Leads in ${t.name}: A Practical Workflow`, `${t.name} Data Enrichment: A Step-by-Step Guide`, `Enriching ${t.name} Records Without Breaking Your Data`]),
    category: "revops",
    tags: [t.slug.replace(/-/g, " "), "enrichment", "crm", "workflows"],
    excerpts: [
      `How to enrich ${t.objects} in ${t.name}: which fields to add, a step-by-step workflow, overwrite rules and how to measure the results.`,
      `A practical guide to ${t.name} data enrichment, covering field selection, import workflows, automation with ${t.automation} and quality checks.`,
    ],
    takeaways: [`Enrich ${t.objects} starting with active pipeline and target accounts.`, "Clean inputs before enriching to raise match rates.", "Define overwrite rules field by field.", `Automate enrichment for new records with ${t.automation}.`],
    body,
    faq: [
      { q: `Which fields should I enrich in ${t.name}?`, a: "Start with industry, company size, country, verified email, direct dial and title, since they drive routing, segmentation and outreach." },
      { q: `How do I load enriched data into ${t.name}?`, a: `Use ${t.name}'s standard import tools, an integration platform or an API, and record the source and date of each enriched value.` },
      { q: "How often should I enrich?", a: "At record creation and on a recurring schedule, with extra refreshes before major campaigns." },
    ],
    topic: `${t.name} enrichment`,
  };
}

function toolHygiene(t: ToolInfo): Draft {
  const r = new Rng(`tool-hygiene:${t.slug}`);
  const body: BlogBlock[] = [
    p(
      r.para(
        [
          `Data in ${t.name} degrades quietly: duplicates from imports, inconsistent fields and contacts who moved on months ago.`,
          `Every ${t.kind} accumulates mess over time, and ${t.name} is no exception.`,
          `Clean data in ${t.name} does not happen by accident.`,
        ],
        [
          `A short, recurring hygiene routine keeps it trustworthy.`,
          `The fix is not a one-off cleanup but a routine with owners and a schedule.`,
        ],
      ),
    ),
    h2(r.pick(["Common hygiene problems", `What goes wrong in ${t.name}`, "Where the mess comes from"])),
    ul([
      "Duplicates created by imports, forms and integrations.",
      "Inconsistent values for titles, countries and industries.",
      "Contacts who changed jobs, with bouncing emails and wrong numbers.",
      "Records with missing fields that break filters and reports.",
    ]),
    h2(r.pick(["Deduplication", `Deduplicating ${t.name}`, "Step 1: Remove duplicates"])),
    p(
      r.para(
        [`${t.name} offers ${t.dedupe}.`, `Start with what ${t.name} provides: ${t.dedupe}.`],
        [
          "Define matching rules, usually email for people and domain for companies, and decide which values win when records conflict.",
          "Agree on merge rules before merging, and back up data before any bulk change.",
        ],
      ),
    ),
    h2(r.pick(["Normalization", "Standardizing fields", "Step 2: Normalize"])),
    ol([
      "Map job titles to standard seniority and function values.",
      "Standardize countries and states to consistent codes.",
      "Use picklists instead of free text wherever possible.",
      "Keep raw values alongside normalized ones for auditing.",
    ]),
    h2(r.pick(["Keeping records fresh", "Scheduled refreshes", "Step 3: Refresh regularly"])),
    p(
      r.pick([
        `Use ${t.automation} to flag records that have not been verified in 90 days, and refresh them from a reliable source such as Datarivo before they enter campaigns.`,
        `Schedule refreshes with ${t.automation}: re-verify emails before campaigns and update titles when job changes are detected.`,
      ]),
    ),
    callout("Measure it", r.pick(["Track duplicate rate, fill rate on key fields and bounce rate monthly. What gets measured improves.", "Pick three hygiene metrics and review them every month with the people who rely on the data."]), "info"),
    h3(r.pick(["Preventing mess at the point of entry", "Prevention beats cleanup", "Stopping bad data at the door"])),
    p(
      r.para(
        [
          `The cheapest data problem in ${t.name} is the one that never gets created.`,
          `Most hygiene work in ${t.name} is cleaning up problems that could have been prevented.`,
        ],
        [
          "Restrict bulk imports to trained users, require key fields on creation and check every import against existing records and your suppression list.",
          "Use required fields, picklists and import checks so new records arrive clean.",
        ],
      ),
    ),
    ul(["Limit who can run bulk imports.", "Require key fields on record creation.", "Validate emails and formats on entry.", "Check imports against suppression and existing records."]),
    p(r.pick([`Assign one owner for ${t.name} data quality and give them time each month for this routine.`, `Data quality in ${t.name} needs an owner; without one, the routine slips within a quarter.`])),
    h3(r.pick(["Field standards", "Agree on formats", "A simple standards table"])),
    table(
      ["Field", "Standard", "Example"],
      [
        ["Country", "ISO 3166 two-letter code", "DE, US, GB"],
        ["Phone", "E.164 international format", "+14155550123"],
        ["Seniority", "Fixed picklist", "C-level, VP, Director, Manager, Individual contributor"],
        ["Industry", "Standard taxonomy mapped to your segments", "NAICS code plus segment label"],
      ],
    ),
    h3(r.pick(["Handling job changes", "When contacts move on", "People change jobs: plan for it"])),
    p(
      r.para(
        [
          `When a contact in ${t.name} changes jobs, resist the urge to simply overwrite their company and title.`,
          `Job changes are one of the main sources of decay in ${t.name}.`,
        ],
        [
          "Mark the old record as inactive to keep the history, and create a new record at the new company.",
          "Keep the history at the old account and add the person as a new contact at their new employer.",
        ],
        [
          "If they were a customer contact or champion, alert the account owner; it is both a risk and an opportunity.",
          "Former champions at new companies are often warm prospects, so make sure someone follows up.",
        ],
      ),
    ),
    p(
      r.pick([
        `Archive rather than delete when in doubt. Archived records in ${t.name} keep history and suppression information, while deletion is permanent. Reserve deletion for cases where it is required, such as valid erasure requests.`,
        "Prefer archiving over deleting: it preserves history and keeps opted-out contacts suppressed. Delete only when you must, for example to honor an erasure request.",
      ]),
    ),
    h2(r.pick(["A monthly checklist", "Your hygiene checklist", "Monthly routine"])),
    ul(["Review new duplicates and merge them.", "Check fill rates on routing and segmentation fields.", "Re-verify emails older than 90 days.", "Archive unreachable or irrelevant records.", "Review integration and sync errors."]),
  ];
  return {
    family: "tool",
    slug: `${t.slug}-data-hygiene`,
    title: r.pick([`${t.name} Data Hygiene: How to Dedupe, Normalize and Refresh Records`, `Keeping ${t.name} Data Clean: A Practical Guide`, `A Data Hygiene Routine for ${t.name}`]),
    category: "revops",
    tags: [t.slug.replace(/-/g, " "), "data hygiene", "deduplication", "crm"],
    excerpts: [
      `How to keep ${t.name} data clean: deduplication with ${t.dedupe.split(",")[0]}, field normalization, scheduled refreshes and a monthly hygiene checklist.`,
      `A practical data hygiene routine for ${t.name}, covering common problems, deduplication, normalization, refresh schedules and metrics to track.`,
    ],
    takeaways: ["Define matching and merge rules before deduplicating.", "Normalize titles, countries and industries with picklists.", `Use ${t.automation} to flag stale records for refresh.`, "Track duplicate rate, fill rate and bounce rate monthly."],
    body,
    faq: [
      { q: `How do I find duplicates in ${t.name}?`, a: `${cap(t.dedupe)} is a good starting point, combined with clear matching rules.` },
      { q: "How often should I clean the data?", a: "Run a short routine monthly and re-verify contacts before major campaigns." },
      { q: "What should I normalize first?", a: "Job titles, countries and industries, because they drive segmentation and routing." },
    ],
    topic: `${t.name} data hygiene`,
  };
}

export function regionDrafts(): Draft[] {
  return [...REGIONS.map(regionDraft), ...COMPLIANCE.map(complianceDraft)];
}

export function signalDrafts(): Draft[] {
  return [...SIGNALS.map(signalSales), ...SIGNALS.map(signalMarketing)];
}

export function functionDrafts(): Draft[] {
  return FUNCTIONS.map(functionDraft);
}

export function toolDrafts(): Draft[] {
  return [...TOOLS.map(toolEnrich), ...TOOLS.map(toolHygiene)];
}

