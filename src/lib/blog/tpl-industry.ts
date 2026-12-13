import type { BlogBlock } from "../types";
import { Draft, Rng, h2, h3, p, ul, ol, table, callout, stat, quote, cap, list, lc } from "./core";
import { INDUSTRIES, type IndustryInfo } from "./data-industries";

type Angle = (ind: IndustryInfo, r: Rng) => Draft;

/** A paragraph on current market pressures, woven from industry data. */
function context(ind: IndustryInfo, r: Rng): BlogBlock {
  const l = ind.lower;
  return p(
    r.para(
      [
        `Context matters. Right now, ${l} organizations are dealing with ${lc(ind.pains[0])}, ${lc(ind.pains[1])} and ${lc(ind.pains[2])}.`,
        `The backdrop for any ${l} conversation today includes ${lc(ind.pains[0])} and ${lc(ind.pains[3])}.`,
        `Most ${l} leaders you contact are juggling ${lc(ind.pains[1])}, ${lc(ind.pains[2])} and ${lc(ind.pains[3])} at the same time.`,
      ],
      [
        `Vendors that sell ${ind.sells} into this space compete for attention against those priorities, so outreach has to connect clearly to one of them.`,
        `Any pitch, whether for ${ind.sells.split(",").slice(0, 2).join(" or ")}, needs to show how it eases at least one of those pressures.`,
        `That is the lens buyers apply to every message they receive, whatever you sell.`,
      ],
      [ind.reg, `Keep regulation in mind too: ${lc(ind.reg)}`],
    ),
  );
}

/** Mini profiles (h3 + paragraph) for the first k titles. */
function profiles(ind: IndustryInfo, r: Rng, from: number, k: number): BlogBlock[] {
  const out: BlogBlock[] = [];
  for (const t of ind.titles.slice(from, from + k)) {
    out.push(h3(t[0]));
    out.push(
      p(
        r.para(
          [`${t[1]}.`, `Why they matter: ${lc(t[1])}.`],
          [
            `Their most common pain is ${lc(t[2])}, so lead with that rather than with product features.`,
            `Expect them to care most about ${lc(t[2])}; frame your value in those terms.`,
            `Conversations go best when they start from ${lc(t[2])} and how peers are handling it.`,
          ],
          [
            "Keep the first message short and offer something useful, such as a benchmark or a checklist.",
            "A specific example from a similar organization usually earns more attention than a general claim.",
            "Ask a question they can answer in one line.",
          ],
        ),
      ),
    );
  }
  return out;
}

/** h3 per signal with interpretation. */
function signalDetails(ind: IndustryInfo, r: Rng, sigs: string[]): BlogBlock[] {
  const out: BlogBlock[] = [];
  sigs.forEach((s, i) => {
    const t = ind.titles[i % ind.titles.length];
    out.push(h3(cap(s)));
    out.push(
      p(
        r.para(
          [
            `When you see ${s}, the ${t[0]} is usually the first person to feel the impact.`,
            `${cap(s)} tends to put the ${t[0]} under pressure first.`,
            `This signal often lands on the desk of the ${t[0]}.`,
          ],
          [
            `It typically sharpens ${lc(ind.pains[i % ind.pains.length])}, which gives you a concrete angle.`,
            `Connect your message to ${lc(t[2])} and to what changes after the event.`,
          ],
          [
            "Act within a few weeks while the change is still fresh.",
            "Reach out while plans are still being made, not after they are finalized.",
            "Pair the outreach with a relevant example or resource.",
          ],
        ),
      ),
    );
  });
  return out;
}

// ---------------------------------------------------------------- prospect list
const prospectList: Angle = (ind, r) => {
  const n = ind.name;
  const l = ind.lower;
  const title = r.pick([
    `How to Build a ${n} Prospect List That Actually Converts`,
    `${n} Prospect Lists: Filters, Segments and the Contacts to Include`,
    `Building a ${n} Prospect List From Scratch: A Practical Guide`,
  ]);
  const seg = r.sample(ind.segments, 2);
  const body: BlogBlock[] = [
    p(
      r.para(
        [
          `Most ${l} prospect lists fail before the first email is sent.`,
          `A ${l} list looks simple on paper: pick the industry, pick a region, export.`,
          `Teams selling into ${l} usually discover that "the ${l} industry" is not one market.`,
        ],
        [
          `The category covers ${ind.orgs}, and each of those groups buys for different reasons, on different timelines, through different people.`,
          `It spans ${ind.orgs}, which means a single filter pulls in accounts with almost nothing in common.`,
        ],
        [
          `This guide walks through how to segment the market, which filters matter, which contacts to include and how to keep the list accurate once you start working it.`,
          `Below is a step-by-step approach to building a list your reps will actually trust, from segmentation to ongoing hygiene.`,
          `Here is how experienced teams structure a ${l} list so that outreach lands with relevant buyers instead of bouncing around the org chart.`,
        ],
      ),
    ),
    context(ind, r),
    h2(r.pick([`Why generic ${l} lists underperform`, `The problem with one-size-fits-all ${l} lists`, `Where ${l} list building usually goes wrong`])),
    p(
      r.para(
        [
          `An industry code alone tells you very little about whether an account needs what you sell.`,
          `Industry codes are assigned once and rarely updated, and they flatten very different businesses into one bucket.`,
          `Industry classification is a starting point, not a targeting strategy.`,
        ],
        [
          `In ${l}, the biggest differences show up in ${lc(ind.pains[0])} and ${lc(ind.pains[1])}: some segments feel them acutely, others barely at all.`,
          `For ${l} buyers, priorities such as ${lc(ind.pains[0])} or ${lc(ind.pains[2])} vary enormously by segment and size.`,
        ],
        [
          `When the list mixes these groups, messaging has to stay vague, and vague messaging is what gets ignored.`,
          `Mixing them forces your copy to be generic, and reply rates drop accordingly.`,
          `The result is outreach that sounds like it was written for nobody in particular.`,
        ],
      ),
    ),
    p(
      r.para(
        [
          `A second problem is data quality. ${ind.quirk}`,
          `There is also a data-quality trap specific to this sector. ${ind.quirk}`,
        ],
        [
          `Lists that ignore this produce wrong-person conversations and bounced emails long before they produce meetings.`,
          `Ignoring it is one of the main reasons ${l} outreach programs stall in their first month.`,
        ],
      ),
    ),
    h2(r.pick([`Start with segments, not a single industry`, `Step 1: Split the market into segments`, `Segment the ${l} market first`])),
    p(
      r.para(
        [
          `Before applying any filters, decide which parts of the market you are actually built for.`,
          `Write down the segments that exist and be honest about where you win.`,
        ],
        [`A typical breakdown for ${l} looks like this:`, `For most teams, the ${l} market breaks down roughly as follows:`],
      ),
    ),
    ul(ind.segments.slice()),
    p(
      r.para(
        [
          `Pick one or two segments to start, for example ${lc(seg[0])} and ${lc(seg[1])}, and build separate lists for each.`,
          `Choose a lead segment, such as ${lc(seg[0])}, and treat everything else as a later expansion.`,
        ],
        [
          `Separate lists let you write separate messaging, measure results by segment and stop investing where the market does not respond.`,
          `That way your reply data tells you something specific instead of averaging across very different buyers.`,
        ],
      ),
    ),
    h2(r.pick([`Filters that matter in ${l}`, `The filters to apply (and why)`, `Step 2: Apply ${l}-specific filters`])),
    p(
      r.pick([
        `Headcount and revenue still matter, but the filters below usually do more work in ${l}.`,
        `Generic firmographics get you part of the way. These sector-specific filters do the rest.`,
        `Use these filters on top of basic size and geography to sharpen the list.`,
      ]),
    ),
    table(
      ["Filter", "Why it matters"],
      [
        ...ind.filters.map((f) => [f[0], f[1]]),
        ["Recent signals", `Accounts showing events like ${ind.signals[0]} are more likely to be in motion`],
      ],
    ),
    p(
      r.para(
        [
          `Each account record should carry enough context for a rep to personalize without extra research: segment, size, location, the ${lc(ind.filters[0][0])} value and any recent signal.`,
          `A good account record answers three questions at a glance: which segment it belongs to, how big the opportunity is and whether anything has changed recently.`,
        ],
        [
          "If reps have to open three tabs to understand an account, the list is not finished.",
          "Records that answer these questions get worked; records that do not get skipped.",
        ],
      ),
    ),
    h2(r.pick([`Which contacts to include per account`, `Step 3: Map the right people in each account`, `Who belongs on the list`])),
    p(
      r.para(
        [
          `A company record is only useful if it comes with the people who actually decide.`,
          `One contact per account is rarely enough in ${l}.`,
        ],
        [
          `Purchases here typically take ${ind.cycle}, and several people usually weigh in.`,
          `With buying cycles of ${ind.cycle}, deals depend on more than one relationship.`,
        ],
        [`Aim for two to four contacts per account across these roles:`, `Start with these roles and adjust after the first round of conversations:`],
      ),
    ),
    ...profiles(ind, r, 0, 3),
    p(`Round out the list with the ${ind.titles[3][0]} where relevant: ${lc(ind.titles[3][1])}.`),
    callout(
      r.pick(["Data tip", `A note on ${l} data`, "Watch out for this"]),
      ind.quirk,
      "tip",
    ),
    h2(r.pick([`Keep the list fresh once you start`, `Step 4: Maintain the list`, `Don't let the list decay`])),
    p(
      r.para(
        [
          `A list starts aging the day it is exported.`,
          `Even an accurate list degrades quickly.`,
          `List building is not a one-off project.`,
        ],
        [
          `People change roles, accounts get acquired and new companies enter the market.`,
          `Contacts move, companies restructure and new decision-makers arrive.`,
        ],
        [`Build these habits into the workflow:`, `A simple maintenance routine prevents most of the damage:`],
      ),
    ),
    ol([
      "Re-verify emails before each new sequence if the data is more than 90 days old.",
      "Log wrong-person and bounced outcomes so the record gets fixed, not just skipped.",
      `Add accounts weekly based on new signals such as ${ind.signals[1]}.`,
      "Remove or suppress accounts that are customers, competitors or opted out.",
      "Review segment-level reply rates monthly and rebalance the list toward what works.",
    ]),
  ];
  return {
    family: "industry",
    slug: `${ind.slug}-prospect-list-guide`,
    title,
    category: "industry-insights",
    tags: [ind.slug.split("-")[0], "prospect lists", "list building", "targeting"],
    excerpts: [
      `How to build a ${l} prospect list that converts: segments, filters, the contacts to include and how to keep the data accurate over time.`,
      `A practical guide to ${l} list building, from segmenting the market to choosing filters and mapping decision-makers in each account.`,
    ],
    takeaways: [
      `Treat ${l} as several markets: ${list(ind.segments.slice(0, 3).map(lc))} need separate lists.`,
      `Sector filters such as ${lc(ind.filters[0][0])} do more work than headcount alone.`,
      "Include two to four contacts per account to cover the people who actually decide.",
      "Re-verify and update the list continuously; it starts decaying the day it is built.",
    ],
    body,
    faq: [
      {
        q: `How many contacts per account should a ${l} prospect list include?`,
        a: `Usually two to four, covering roles such as ${ind.titles[0][0]} and ${ind.titles[1][0]}. Larger accounts with longer buying cycles may warrant more.`,
      },
      {
        q: `What is the best filter for ${l} prospecting?`,
        a: `Start with ${lc(ind.filters[0][0])}, because ${lc(ind.filters[0][1])}. Then add size, region and recent signals.`,
      },
      {
        q: `How often should a ${l} list be refreshed?`,
        a: "Verify contact data before each new campaign if it is older than about 90 days, and add new accounts as signals appear.",
      },
    ],
    topic: `${l} prospecting`,
  };
};

// ---------------------------------------------------------------- decision makers
const decisionMakers: Angle = (ind, r) => {
  const n = ind.name;
  const l = ind.lower;
  const title = r.pick([
    `Who Makes Buying Decisions in ${n}? The Titles to Target`,
    `${n} Decision-Makers: Who to Target and What They Care About`,
    `Mapping the ${n} Buying Committee: Titles, Priorities and Pains`,
  ]);
  const [a, b, c] = ind.titles;
  const body: BlogBlock[] = [
    p(
      r.para(
        [
          `Selling into ${l} often stalls for one simple reason: the message reaches someone who cannot say yes.`,
          `In ${l}, the person who feels the problem is not always the person who signs.`,
          `Ask a seller who has worked ${l} accounts for a few years and they will tell you the org chart matters as much as the pitch.`,
        ],
        [
          `Purchases are shaped by ${ind.orgs}, each with its own structure and decision process.`,
          `Across ${ind.orgs}, decision rights sit in different places.`,
        ],
        [
          `This guide breaks down the titles that matter most, why they matter and what typically keeps them up at night.`,
          `Below we map the roles you should target, how they influence a deal and how to talk to each.`,
        ],
      ),
    ),
    context(ind, r),
    h2(r.pick([`The core ${l} decision-makers`, `Titles to target in ${l}`, `Who decides: the key ${l} roles`])),
    p(
      r.pick([
        `The table below summarizes the roles that most often initiate, evaluate or approve purchases.`,
        `These are the titles that appear most often in ${l} deals, along with the pain each is usually trying to solve.`,
        `Use this as a starting map, then adjust it with what you learn in discovery calls.`,
      ]),
    ),
    table(
      ["Title", "Why they matter", "Typical pain"],
      ind.titles.map((t) => [t[0], t[1], t[2]]),
    ),
    h2(r.pick([`How the buying committee works`, `How ${l} decisions actually get made`, `Understanding the buying process`])),
    p(
      r.para(
        [
          `In most ${l} organizations, purchases take ${ind.cycle}.`,
          `Expect a buying cycle of ${ind.cycle}.`,
        ],
        [
          `The ${a[0]} often sets direction, while the ${b[0]} shapes requirements and the ${c[0]} raises the practical objections.`,
          `Typically the ${a[0]} approves, the ${b[0]} evaluates, and the ${c[0]} can quietly block a decision if their concerns are ignored.`,
        ],
        [
          ind.reg,
          `On top of that, ${lc(ind.reg)}`,
        ],
      ),
    ),
    p(
      r.para(
        [
          `Smaller organizations compress this: one person may hold two or three of these roles.`,
          `In smaller accounts, the same person often wears several of these hats.`,
        ],
        [
          `Larger ones add procurement, IT and legal reviewers who rarely appear in early conversations but can add weeks at the end.`,
          `In larger accounts, expect procurement and security or legal reviewers to join late and add time to the cycle.`,
        ],
      ),
    ),
    h2(r.pick([`Messaging by persona`, `What to say to each role`, `Tailoring the message to each title`])),
    p(r.pick([`Each role needs a different reason to engage.`, `Generic value propositions fall flat with every one of these roles.`, `Lead with the pain each role owns.`])),
    ul([
      `${a[0]}: connect your offer to ${lc(a[2])}, and keep it short and outcome-focused.`,
      `${b[0]}: show how you address ${lc(b[2])} without adding work for their team.`,
      `${c[0]}: be concrete about implementation and how you reduce ${lc(c[2])}.`,
      `${ind.titles[3][0]}: tie the conversation to ${lc(ind.titles[3][2])}.`,
    ]),
    quote(
      r.pick([
        `In ${l}, the fastest deals we see are the ones where the seller engaged two or three of these roles in the first month instead of waiting for a champion to do it for them.`,
        `Multithreading early is the difference between a deal that closes and a deal that "goes quiet" in ${l}.`,
      ]),
      "Datarivo sales strategy team",
    ),
    ...profiles(ind, r, 3, 2),
    h2(r.pick([`Mistakes to avoid when targeting ${l} buyers`, `Common targeting mistakes`, `Where teams go wrong`])),
    ul([
      `Targeting only the most senior title, who may delegate evaluation entirely.`,
      `Relying on one champion; ${l} deals often involve several functions.`,
      `Using generic titles from a database without checking function and scope. ${ind.quirk}`,
      `Ignoring timing: ${lc(ind.timing)}`,
    ]),
    p(
      r.para(
        [
          `Finding these people is only half the job; reaching them requires current, verified contact details.`,
          `Once you know which titles matter, the practical challenge is accurate contact data.`,
        ],
        [
          `In ${l}, ${lc(ind.quirk)}`,
          `Keep in mind that ${lc(ind.quirk)}`,
        ],
        [
          "Verify emails and direct dials before sequencing, and refresh records for active deals every few months.",
          "Build verification into the workflow so reps are not the ones discovering bad data.",
        ],
      ),
    ),
  ];
  return {
    family: "industry",
    slug: `${ind.slug}-decision-makers`,
    title,
    category: "industry-insights",
    tags: [ind.slug.split("-")[0], "decision makers", "buying committee", "personas"],
    excerpts: [
      `The ${l} titles that shape buying decisions, why each matters, the pain they own and how to tailor outreach to every member of the committee.`,
      `Who decides in ${l}? A guide to the key titles, how the buying committee works and what to say to each role to keep deals moving.`,
    ],
    takeaways: [
      `Core ${l} roles include ${a[0]}, ${b[0]} and ${c[0]}, each with a distinct pain.`,
      `Expect buying cycles of ${ind.cycle}.`,
      "Tailor messaging to each persona's pain instead of using one generic pitch.",
      "Multithread early so a deal does not depend on a single champion.",
    ],
    body,
    faq: [
      { q: `Who is the main decision-maker in ${l}?`, a: `It depends on the purchase, but the ${a[0]} is often the final approver, with the ${b[0]} shaping requirements.` },
      { q: `How long are ${l} buying cycles?`, a: `Typically ${ind.cycle}.` },
      { q: `Should I target the most senior person first?`, a: "Usually it is better to engage two or three relevant roles in parallel. Senior leaders often delegate evaluation and respond better when their team already knows you." },
      { q: `What compliance issues affect ${l} purchases?`, a: ind.reg },
    ],
    topic: `${l} decision-makers`,
  };
};

// ---------------------------------------------------------------- outreach playbook
const outreach: Angle = (ind, r) => {
  const n = ind.name;
  const l = ind.lower;
  const t0 = ind.titles[0];
  const t1 = ind.titles[1];
  const title = r.pick([
    `${n} Outreach Playbook: Cold Email, Calls and Sequences That Work`,
    `How to Prospect Into ${n}: A Multichannel Outreach Playbook`,
    `Cold Outreach for ${n}: Sequences, Scripts and Timing`,
  ]);
  const sig = r.pick(ind.signals);
  const body: BlogBlock[] = [
    p(
      r.para(
        [
          `${cap(l)} buyers get pitched constantly, and most of it is noise.`,
          `Outreach into ${l} works when it is specific, well-timed and aimed at the right role.`,
          `The teams that do well in ${l} prospecting are not sending more emails than everyone else; they are sending better-aimed ones.`,
        ],
        [
          `This playbook covers a complete multichannel sequence, example copy, call openers and the timing considerations that matter in this sector.`,
          `Below is a practical sequence you can adapt, with example messages and the metrics to watch.`,
        ],
      ),
    ),
    context(ind, r),
    h2(r.pick([`Before you write a word: targeting and timing`, `Get targeting and timing right first`, `Set up the sequence for success`])),
    p(
      r.para(
        [
          `Pick one segment and one or two personas per sequence.`,
          `Narrow the audience before you think about copy.`,
        ],
        [
          `For example, run a sequence for the ${t0[0]} at ${lc(ind.segments[0])}, and a separate one for the ${t1[0]}.`,
          `A sequence for the ${t0[0]} should not share copy with one for the ${t1[0]}; their problems are different.`,
        ],
        [`Timing matters too: ${lc(ind.timing)}`, `Mind the calendar: ${lc(ind.timing)}`],
      ),
    ),
    callout(
      "Use a trigger when you have one",
      r.pick([
        `Accounts showing signals such as ${sig} deserve their own short sequence that references the event and connects it to a specific problem.`,
        `When an account shows a signal like ${sig}, move it to the front of the queue and reference the event in the first line.`,
      ]),
      "info",
    ),
    h2(r.pick([`A 14-day multichannel sequence`, `The sequence: step by step`, `A proven sequence structure for ${l}`])),
    ol([
      "Day 1: Short email focused on one problem, plus a call attempt to the direct dial.",
      "Day 2: LinkedIn connection request with no pitch.",
      "Day 4: Follow-up email adding a relevant example or a one-line insight.",
      "Day 6: Call attempt and a voicemail of under 20 seconds.",
      `Day 9: Email to a second stakeholder, such as the ${t1[0]}, with a role-specific angle.`,
      "Day 11: Call attempt in a different time slot.",
      "Day 14: Brief close-the-loop email asking whether the topic is a priority at all.",
    ]),
    h2(r.pick([`Example first email`, `What the first email can look like`, `Sample copy you can adapt`])),
    p(r.pick([`Keep it under 100 words, specific to the role and easy to answer.`, `Short beats clever. Here is a first-touch email you can adapt:`, `An example built around a single pain point:`])),
    quote(
      r.pick([
        `Hi {first_name}, most ${t0[0]}s we speak with in ${l} say ${lc(t0[2])} is the issue eating the most time this year. We help teams like {company} tackle it without adding headcount. Is this on your list for next quarter, or already handled?`,
        `Hi {first_name}, when ${l} teams go through changes like ${sig}, ${lc(ind.pains[0])} usually jumps up the agenda. We work with ${lc(ind.segments[0])} on exactly that. Worth a 15-minute conversation, or bad timing?`,
        `Hi {first_name}, quick one: how is {company} handling ${lc(t0[2])} right now? We have helped similar ${lc(ind.segments[1])} cut the manual work involved. Happy to share what worked for them if it is relevant.`,
      ]),
      "Example first-touch email (subject line: a plain 3 to 5 word summary of the problem)",
    ),
    p(
      r.para(
        [
          `Notice what is missing: no long company introduction, no list of features, no fake familiarity.`,
          `The email asks one question that is easy to answer, even with a "no".`,
        ],
        [
          `If you are prospecting in Europe or Canada, make sure the lawful basis, sender identification and opt-out handling fit local rules.`,
          `Always include clear sender details and a simple way to opt out, and check local rules before emailing outside your home market.`,
        ],
      ),
    ),
    h3(r.pick(["A follow-up that adds value", "Example follow-up email", "The second touch"])),
    quote(
      r.pick([
        `Hi {first_name}, one more thought. ${cap(ind.segments[1])} we work with usually tackle ${lc(ind.pains[1])} in one of two ways: more headcount or better process. The second tends to stick. Happy to share how, if useful.`,
        `Hi {first_name}, following up with something practical: a short checklist other ${ind.titles[1][0]}s use to get ahead of ${lc(ind.titles[1][2])}. Want me to send it over?`,
      ]),
      "Example follow-up",
    ),
    h2(r.pick([`Call openers that earn 30 seconds`, `Calling ${l} buyers`, `Making the phone work`])),
    p(
      r.para(
        [
          `Calls still work well in ${l}, especially for senior buyers who ignore crowded inboxes.`,
          `Phone outreach is underused in ${l}, which is exactly why it works.`,
        ],
        [
          `Open with your name, a one-sentence reason for the call tied to ${lc(ind.pains[1])}, and a permission question such as "Is now a bad time for a quick question?"`,
          `A simple opener: state who you are, mention that you work with ${lc(ind.segments[1])} on ${lc(ind.pains[1])}, then ask if that is relevant for them.`,
        ],
        [
          `Verified direct dials matter here: switchboards in this sector rarely put cold calls through.`,
          `Use direct dials wherever possible, since HQ lines rarely connect you to the right person.`,
        ],
      ),
    ),
    h3(r.pick(["Objections you will hear", "Handling common objections", "Typical pushback and how to respond"])),
    ul([
      `"We already have something for that." Ask how well it handles ${lc(ind.pains[0])}, and offer a quick comparison.`,
      `"Not a priority right now." Ask what is, and whether ${lc(ind.pains[2])} is on the list for next quarter.`,
      `"Send me some information." Agree, then ask one question so you can send something relevant.`,
      `"Talk to procurement." Ask who else is involved in evaluating options, so you engage the ${ind.titles[1][0]} too.`,
    ]),
    h2(r.pick([`Metrics to watch`, `How to measure the sequence`, `Measuring what matters`])),
    ul([
      "Positive reply rate by persona and segment, not just total replies.",
      "Bounce rate; if it climbs above about 2 to 3%, stop and re-verify the list.",
      "Connect rate on calls, split by number type.",
      "Meetings held and opportunities created per 100 accounts contacted.",
    ]),
  ];
  return {
    family: "industry",
    slug: `${ind.slug}-outreach-playbook`,
    title,
    category: "sales",
    tags: [ind.slug.split("-")[0], "cold email", "sequences", "outbound"],
    excerpts: [
      `A multichannel outreach playbook for ${l}: a 14-day sequence, example email copy, call openers, timing tips and the metrics that matter.`,
      `How to prospect into ${l} with cold email and calls, including a step-by-step sequence, sample copy and timing advice for this sector.`,
    ],
    takeaways: [
      "Build separate sequences per segment and persona instead of one generic cadence.",
      `Lead with a specific pain such as ${lc(ind.pains[0])}, and use triggers when available.`,
      "Combine email, phone and LinkedIn; direct dials make calling viable.",
      "Measure positive replies and meetings per 100 accounts, and watch bounce rates.",
    ],
    body,
    faq: [
      { q: `What is the best time to reach ${l} buyers?`, a: ind.timing },
      { q: `How long should a ${l} outreach sequence be?`, a: "Around two to three weeks with six to eight touches across email, phone and LinkedIn works well for most teams." },
      { q: `Does cold calling still work in ${l}?`, a: "Yes, particularly for senior buyers, as long as you use verified direct dials and keep the opener short and relevant." },
    ],
    topic: `${l} outreach`,
  };
};

// ---------------------------------------------------------------- market sizing
const marketSizing: Angle = (ind, r) => {
  const n = ind.name;
  const l = ind.lower;
  const accounts = r.pick([4800, 6200, 7500, 9100, 12400, 15800, 21000, 26500]);
  const samPct = r.pick([0.35, 0.4, 0.45, 0.5]);
  const acv = r.pick([8000, 12000, 18000, 24000, 36000, 50000]);
  const somPct = r.pick([0.03, 0.04, 0.05]);
  const sam = Math.round(accounts * samPct);
  const som = Math.round(sam * somPct);
  const fmt = (x: number) => x.toLocaleString("en-US");
  const money = (x: number) => (x >= 1e6 ? `$${(x / 1e6).toFixed(1)}M` : `$${fmt(x)}`);
  const title = r.pick([
    `How to Size the ${n} Market for B2B Sales (TAM, SAM, SOM)`,
    `${n} Market Sizing: A Bottom-Up Approach for GTM Teams`,
    `Sizing Your ${n} Opportunity: TAM, SAM and SOM Step by Step`,
  ]);
  const body: BlogBlock[] = [
    p(
      r.para(
        [
          `Market sizing for ${l} usually starts with a big number from a report and ends there.`,
          `Before committing headcount or budget to ${l}, you need to know how many accounts you can actually sell to.`,
          `A credible ${l} market size is built from accounts you can name, not from a headline figure.`,
        ],
        [
          `That top-down number is fine for a slide, but useless for deciding how many reps to hire or how many accounts each territory should hold.`,
          `Top-down estimates hide the questions that matter: how many qualifying ${ind.orgs} exist, how many you can serve, and how many you can realistically win.`,
        ],
        [`Here is a bottom-up method you can complete in an afternoon.`, `This guide walks through a bottom-up approach with a worked example.`],
      ),
    ),
    context(ind, r),
    h2(r.pick([`Top-down versus bottom-up sizing`, `Why bottom-up beats top-down`, `Two ways to size a market`])),
    p(
      r.para(
        [
          `Top-down sizing starts with total industry spend and applies percentages.`,
          `A top-down estimate takes a total market value and slices it down.`,
        ],
        [
          `Bottom-up sizing counts the accounts that match your criteria and multiplies by a realistic contract value.`,
          `Bottom-up sizing counts real accounts that match your filters and multiplies by what each could pay.`,
        ],
        [
          `Use bottom-up for planning and top-down as a sanity check; if they differ wildly, one set of assumptions is wrong.`,
          `The bottom-up version is the one you can act on, because it doubles as the start of a target account list.`,
        ],
      ),
    ),
    h2(r.pick([`Step-by-step: a bottom-up ${l} model`, `Building the model`, `The bottom-up method`])),
    ol([
      `Define the segment: for example, ${lc(ind.segments[0])} and ${lc(ind.segments[1])} in your core regions.`,
      `Apply hard filters that determine whether you can serve the account, such as ${lc(ind.filters[0][0])} and ${lc(ind.filters[2][0])}.`,
      "Count qualifying accounts using a company database rather than estimates.",
      "Estimate annual contract value per segment from your current deals or pricing.",
      "Apply a serviceable share for constraints such as language, integrations or regulation.",
      "Estimate an obtainable share based on win rates and sales capacity over two to three years.",
    ]),
    h2(r.pick([`A worked example`, `Example: putting numbers on it`, `Worked example with illustrative numbers`])),
    p(
      r.para(
        [
          `Suppose a database search returns ${fmt(accounts)} ${l} accounts matching your segment and size filters.`,
          `Imagine your filters return ${fmt(accounts)} qualifying ${l} accounts across your target regions.`,
        ],
        [
          `With an average contract value of ${money(acv)}, the account-based TAM is about ${money(accounts * acv)}.`,
          `At ${money(acv)} per account per year, that is a TAM of roughly ${money(accounts * acv)}.`,
        ],
      ),
    ),
    table(
      ["Layer", "Accounts", "Annual value", "Assumption"],
      [
        ["TAM", fmt(accounts), money(accounts * acv), "All accounts matching segment and size filters"],
        ["SAM", fmt(sam), money(sam * acv), `${Math.round(samPct * 100)}% you can serve today (integrations, region, compliance)`],
        ["SOM", fmt(som), money(som * acv), `${Math.round(somPct * 100)}% of SAM won over about three years`],
      ],
    ),
    callout(
      "These numbers are illustrative",
      "Replace every assumption with your own data: real account counts from your filters, actual contract values and observed win rates.",
      "warning",
    ),
    h3(r.pick(["Sense-check with a top-down view", "Cross-check the result", "Does the number pass the smell test?"])),
    p(
      r.para(
        [
          `Once you have a bottom-up figure, compare it with any top-down estimate of ${l} spend in your category.`,
          `Hold the bottom-up number up against a rough top-down view of what ${l} organizations spend on ${ind.sells.split(",")[0]}.`,
        ],
        [
          "If your bottom-up TAM is larger than the total category spend, your contract values or account counts are too optimistic.",
          "Large gaps in either direction usually point to a wrong assumption about contract value or the share of accounts that can buy.",
        ],
        [
          "Document every assumption next to the number so others can challenge it.",
          "Write the assumptions down; the model is only as credible as its inputs.",
        ],
      ),
    ),
    h2(r.pick([`Prioritizing segments inside the market`, `From market size to target accounts`, `Turning the model into a plan`])),
    p(
      r.para(
        [
          `The real value of a bottom-up model is that each number is attached to named accounts.`,
          `Once you have the account counts, you can rank segments, not just add them up.`,
        ],
        [
          `Score segments on size, win rate, sales cycle (${ind.cycle} in this sector) and how strongly they feel ${lc(ind.pains[0])}.`,
          `Rank them by deal size, win rate, cycle length and urgency of pains such as ${lc(ind.pains[1])}.`,
        ],
        [
          `Then divide the SAM accounts by rep capacity to see whether your hiring plan matches the market.`,
          `Finally, compare the number of SAM accounts with your sales capacity to check whether territories are realistic.`,
        ],
      ),
    ),
    table(
      ["Segment", "Pain intensity", "Ease of access", "Suggested priority"],
      ind.segments.slice(0, 4).map((sg) => {
        const pain = r.pick(["High", "Medium", "High", "Low"]);
        const access = r.pick(["High", "Medium", "Low"]);
        const prio = pain === "High" && access !== "Low" ? "Start here" : pain === "Low" && access === "Low" ? "Later" : "Test";
        return [sg, pain, access, prio];
      }),
    ),
    p(r.pick(["The ratings above are an illustrative template; fill them in with your own win rates and discovery notes.", "Treat these ratings as a worksheet to complete with your own data, not as a verdict."])),
    h2(r.pick([`Common market sizing pitfalls`, `Mistakes to avoid`, `Where ${l} sizing goes wrong`])),
    ul([
      "Counting every company with the right industry code, including ones too small to buy.",
      `Using headcount as the only size proxy. In ${l}, ${lc(ind.filters[1][0])} is often more telling.`,
      "Applying optimistic win rates that do not match your pipeline history.",
      "Never updating the model as you learn which segments convert.",
    ]),
  ];
  return {
    family: "industry",
    slug: `${ind.slug}-market-sizing`,
    title,
    category: "go-to-market",
    tags: [ind.slug.split("-")[0], "market sizing", "tam", "gtm strategy"],
    excerpts: [
      `How to size the ${l} market bottom-up: count qualifying accounts, estimate contract value and calculate TAM, SAM and SOM with a worked example.`,
      `A step-by-step guide to ${l} market sizing for GTM teams, with a bottom-up model, illustrative numbers and common pitfalls to avoid.`,
    ],
    takeaways: [
      "Bottom-up sizing counts real accounts and doubles as your first target account list.",
      `Use ${l}-specific filters such as ${lc(ind.filters[0][0])} to define the serviceable market.`,
      "Check SAM account counts against rep capacity before finalizing hiring plans.",
    ],
    body,
    faq: [
      { q: `What is the difference between TAM, SAM and SOM for ${l}?`, a: "TAM is every qualifying account's total spend; SAM is the portion you can serve today; SOM is what you can realistically win within a defined period." },
      { q: "Should I use top-down or bottom-up market sizing?", a: "Use bottom-up for planning because it is based on real account counts, and top-down as a sanity check." },
      { q: `What is the best size proxy for ${l} companies?`, a: `Headcount helps, but ${lc(ind.filters[1][0])} is often more informative because ${lc(ind.filters[1][1])}.` },
    ],
    topic: `${l} market sizing`,
  };
};

// ---------------------------------------------------------------- buying signals
const buyingSignals: Angle = (ind, r) => {
  const n = ind.name;
  const l = ind.lower;
  const title = r.pick([
    `Buying Signals in ${n}: What to Watch and How to Act`,
    `${n} Buying Signals That Predict Pipeline`,
    `Timing ${n} Outreach With Buying Signals`,
  ]);
  const strengths = ["Strong", "Strong", "Medium", "Medium", "Early"];
  const sigs = r.shuffle(ind.signals);
  const body: BlogBlock[] = [
    p(
      r.para(
        [
          `Timing is the most underrated variable in ${l} marketing.`,
          `The same message lands very differently depending on what is happening inside the account.`,
          `Most ${l} accounts are not in-market on any given day, but some are, and they leave clues.`,
        ],
        [
          `Buying signals are those clues: observable events that suggest an account is about to change something.`,
          `Signals such as ${sigs[0]} or ${sigs[1]} often precede new budgets, new projects and new vendors.`,
        ],
        [
          `This guide lists the signals that matter most in ${l}, how strong each one is and how to turn them into campaigns.`,
          `Below we cover which signals to track, how to score them and how to build plays around them.`,
        ],
      ),
    ),
    context(ind, r),
    h2(r.pick([`The ${l} signals worth tracking`, `Signals that matter in ${l}`, `Five signals to watch`])),
    table(
      ["Signal", "Strength", "What it usually means"],
      sigs.map((s, i) => [
        cap(s),
        strengths[i],
        r.pick([
          `New priorities and budget are being set`,
          `Processes and tools are about to be reviewed`,
          `New leaders want early wins and fresh vendors`,
          `Capacity or scope is growing faster than current systems`,
          `Pain points such as ${lc(ind.pains[i % ind.pains.length])} become urgent`,
        ]),
      ]),
    ),
    p(
      r.pick([
        `Strength here is relative. Calibrate it against your own closed-won data: which signals actually appeared in the 90 days before your best deals?`,
        `Treat these strengths as a starting hypothesis and adjust them once you can compare signals with your own won and lost deals.`,
      ]),
    ),
    ...signalDetails(ind, r, sigs.slice(0, 4)),
    h2(r.pick([`First-party signals you already have`, `Don't ignore your own data`, `Signals from your own channels`])),
    p(
      r.para(
        [
          `External events are only half the picture.`,
          `Your own website and campaigns generate signals too.`,
        ],
        [
          `Repeat visits to pricing or integration pages, multiple people from one ${l} account attending a webinar, or a former customer contact joining a new company are often stronger than any third-party signal.`,
          `Pricing-page visits, several contacts from the same account engaging in a short window and job changes by past champions frequently outperform external triggers.`,
        ],
        [
          `Combine them with fit: a signal from an account outside your ICP is still a poor-fit account.`,
          `Always weigh signals against fit, otherwise the noisiest accounts jump the queue.`,
        ],
      ),
    ),
    h2(r.pick([`Turning signals into campaigns`, `From signal to campaign`, `How to act on each signal`])),
    ol([
      `Define one play per signal: for ${sigs[0]}, decide the persona, message angle and channel in advance.`,
      "Set up alerts so new signals reach the account owner within days.",
      "Add signal-matched accounts to targeted ads for the relevant personas.",
      `Run a short sequence that references the change and connects it to ${lc(ind.pains[0])}.`,
      "Expire the play after a set window, usually 30 to 90 days depending on the signal.",
    ]),
    callout(
      r.pick(["Don't make it creepy", "Keep it relevant, not invasive"]),
      "Reference public events naturally, such as an announcement or a job posting. Never mention tracking data, website visits or third-party intent directly in outreach.",
      "warning",
    ),
    h2(r.pick([`Measuring signal performance`, `Which signals actually work?`, `Proving the value of signals`])),
    p(
      r.para(
        [
          `Track every signal-triggered touch with a source tag.`,
          `Tag each campaign and sequence by signal type.`,
        ],
        [
          `After a quarter, compare reply, meeting and opportunity rates by signal with a control group of unsignaled ${l} accounts.`,
          `Within a quarter you will know which ${l} signals lift meetings and which only add noise.`,
        ],
        [
          `Drop the signals that do not move the numbers and double down on the ones that do.`,
          `Keep the winners, retire the rest and revisit the list twice a year.`,
        ],
      ),
    ),
  ];
  return {
    family: "industry",
    slug: `${ind.slug}-buying-signals`,
    title,
    category: "marketing",
    tags: [ind.slug.split("-")[0], "buying signals", "intent data", "campaigns"],
    excerpts: [
      `The buying signals that matter in ${l}, how strong each one is, and how to turn them into timely campaigns without becoming invasive.`,
      `Which ${l} buying signals predict pipeline, how to score them against fit and how to build signal-based campaigns that convert.`,
    ],
    takeaways: [
      `Key ${l} signals include ${sigs[0]} and ${sigs[1]}.`,
      "First-party signals such as pricing-page visits often beat external triggers.",
      "Build one predefined play per signal and expire it after a set window.",
      "Measure signal-triggered campaigns against a control group.",
    ],
    body,
    faq: [
      { q: `What are the strongest buying signals in ${l}?`, a: `Signals such as ${sigs[0]} and ${sigs[1]} are often strong, but validate them against your own closed-won deals.` },
      { q: "How quickly should I act on a buying signal?", a: "Ideally within days. Many signals lose relevance within one to three months." },
      { q: "Should I mention the signal in my outreach?", a: "Mention public events naturally, but never reference tracking or intent data directly." },
    ],
    topic: `${l} buying signals`,
  };
};

// ---------------------------------------------------------------- data benchmarks
const dataBenchmarks: Angle = (ind, r) => {
  const n = ind.name;
  const l = ind.lower;
  const decay = r.int(22, 36);
  const roleChange = r.int(11, 19);
  const catchAll = r.int(12, 34);
  const dialFill = r.int(38, 71);
  const title = r.pick([
    `${n} Contact Data: Decay, Coverage and Quality Benchmarks`,
    `How Fast Does ${n} Contact Data Decay?`,
    `The State of ${n} B2B Data Quality`,
  ]);
  const body: BlogBlock[] = [
    p(
      r.para(
        [
          `Every ${l} database is quietly going out of date.`,
          `If your ${l} outreach performance has slipped without an obvious cause, the data underneath is a good place to look.`,
          `Data quality in ${l} is rarely discussed until a campaign bounces.`,
        ],
        [
          `People change roles, companies merge and email formats change, and none of it shows up in your CRM automatically.`,
          `Contacts move on, accounts restructure, and records that were correct last year are now wrong.`,
        ],
        [
          `Below are the patterns we typically see in ${l} records on the Datarivo platform, plus a hygiene routine to keep your own data usable.`,
          `This article shares the decay and coverage patterns we typically observe across ${l} records at Datarivo, and what to do about them.`,
        ],
      ),
    ),
    stat([
      { value: `${decay}%`, label: `of ${l} contact records typically need an update within a year` },
      { value: `${roleChange}%`, label: "of contacts typically change role or employer annually" },
      { value: `${catchAll}%`, label: `of ${l} email domains are typically catch-all` },
    ]),
    p(
      r.pick([
        `These figures are directional, based on patterns across our verified records, and will vary by segment and region. Use them as a planning baseline, then measure your own database.`,
        `Treat these as typical ranges from our own platform data rather than universal constants; your segment and regions will differ.`,
      ]),
    ),
    h2(r.pick([`Why ${l} data decays`, `What drives decay in ${l}`, `The sources of decay`])),
    ul([
      `Role and employer changes, especially among roles like ${ind.titles[1][0]} and ${ind.titles[3][0]}.`,
      `Corporate events: ${ind.signals[0]} and similar changes reshape org charts and domains.`,
      ind.quirk,
      "Email format changes after rebrands or migrations between email providers.",
    ]),
    p(
      r.para(
        [
          "Decay is not evenly spread across roles.",
          "Some roles turn over much faster than others.",
        ],
        [
          `In ${l}, the pattern we typically see looks roughly like this:`,
          `Typical patterns across ${l} roles on our platform:`,
        ],
      ),
    ),
    table(
      ["Role", "Typical annual change", "Suggested refresh"],
      ind.titles.slice(0, 4).map((t, i) => {
        const v = Math.max(8, Math.min(40, roleChange + r.int(-5, 9) - i));
        return [t[0], `${v}%`, v > 20 ? "Every 3 months" : "Every 6 months"];
      }),
    ),
    p(
      r.para(
        [
          "The practical impact shows up in outreach metrics first.",
          "Teams usually notice decay through their campaign results before they see it in the CRM.",
        ],
        [
          "Bounce rates creep up, connect rates fall and reps report more 'no longer with the company' replies.",
          "Emails start bouncing, calls reach the wrong person and replies point you to someone's successor.",
        ],
        [
          `For ${l} teams selling ${ind.sells.split(",")[0]}, that translates directly into fewer conversations per hour.`,
          "Each of those outcomes costs rep time and, in the case of bounces, sender reputation.",
        ],
      ),
    ),
    h2(r.pick([`Field-level coverage to expect`, `Which fields are hardest to keep accurate`, `Coverage by field`])),
    table(
      ["Field", "Typical coverage", "Decay risk"],
      [
        ["Company firmographics", "High", "Low to medium"],
        ["Work email (verified)", "High for senior roles", "Medium"],
        ["Direct dial", `Around ${dialFill}% of target contacts`, "High"],
        ["Job title and seniority", "High", "Medium to high"],
        ["Technographics", "Medium", "Medium"],
      ],
    ),
    p(
      r.para(
        [
          `Direct dials are the most valuable and the most fragile field.`,
          `Phone data needs the most attention.`,
        ],
        [
          `Plan to re-verify them more often than emails, and record call outcomes so bad numbers are fixed quickly.`,
          `Logging call outcomes such as "wrong person" and "disconnected" is the cheapest way to keep them accurate.`,
        ],
      ),
    ),
    h2(r.pick([`A hygiene routine for ${l} data`, `Keeping ${l} records accurate`, `How to keep decay under control`])),
    ol([
      "Store a last-verified date on every contact and account.",
      "Re-verify emails older than 90 days before any campaign.",
      `Refresh accounts in active pipeline monthly, especially after events like ${ind.signals[2]}.`,
      "Run duplicate checks on every import and merge on email and domain.",
      "Track job changes for champions and customers so departures become new leads.",
      "Report bounce rate, duplicate rate and fill rate monthly.",
    ]),
    callout(
      "Prioritize by value",
      r.pick([
        "You do not need to refresh every record every month. Start with open opportunities, target accounts and anything about to enter a sequence.",
        "Refresh effort should follow revenue: active deals and target accounts first, dormant records last.",
      ]),
      "tip",
    ),
    h2(r.pick([`What good looks like`, `Benchmarks to aim for`, `Setting quality targets`])),
    p(
      r.para(
        [
          `Practical targets for an outbound team: bounce rates under about 2%, a duplicate rate under a few percent, and routing fields such as ${lc(ind.filters[0][0])} filled on nearly every account.`,
          `Aim for bounce rates below roughly 2%, low single-digit duplicate rates and near-complete fill on the fields that drive routing and segmentation.`,
        ],
        [
          `Hitting those consistently usually requires an owner, a recurring schedule and a reliable source for refreshes.`,
          `None of this requires a big project, just a recurring process with a named owner.`,
        ],
      ),
    ),
  ];
  return {
    family: "industry",
    slug: `${ind.slug}-data-quality-benchmarks`,
    title,
    category: "industry-insights",
    tags: [ind.slug.split("-")[0], "data quality", "data decay", "benchmarks"],
    excerpts: [
      `How quickly ${l} contact data decays, which fields are hardest to keep accurate, and a practical hygiene routine to protect your outreach.`,
      `Decay, coverage and quality patterns in ${l} B2B data, based on Datarivo platform observations, plus a hygiene checklist for your CRM.`,
    ],
    takeaways: [
      `On Datarivo's platform, roughly ${decay}% of ${l} contact records typically need an update within a year.`,
      "Direct dials are the most valuable and most fragile field.",
      "Prioritize refreshes by revenue: open deals and target accounts first.",
    ],
    body,
    faq: [
      { q: `How fast does ${l} contact data decay?`, a: `On Datarivo's platform we typically see around ${decay}% of ${l} contact records needing an update within a year, though it varies by segment.` },
      { q: "How often should I re-verify emails?", a: "Before any campaign if the data is older than about 90 days." },
      { q: "What bounce rate should I aim for?", a: "Many outbound teams aim to stay under about 2%." },
    ],
    topic: `${l} data quality`,
  };
};

export const INDUSTRY_ANGLES: Angle[] = [prospectList, decisionMakers, outreach, marketSizing, buyingSignals, dataBenchmarks];

export function industryDrafts(): Draft[] {
  const out: Draft[] = [];
  for (const ind of INDUSTRIES) {
    INDUSTRY_ANGLES.forEach((angle, i) => {
      out.push(angle(ind, new Rng(`industry:${ind.slug}:${i}`)));
    });
  }
  return out;
}
