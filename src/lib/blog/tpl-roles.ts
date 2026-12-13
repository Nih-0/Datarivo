import type { BlogBlock } from "../types";
import { Draft, Rng, h2, h3, p, ul, ol, table, callout, lc, cap, list, an, lname, titleCase } from "./core";
import { ROLES, type RoleInfo } from "./data-roles";

type Topic = (role: RoleInfo, r: Rng) => Draft;

const base = (role: RoleInfo, key: string) => ({
  family: "role",
  slug: `${role.slug}-${key}`,
  category: role.category,
});

const roleTag = (role: RoleInfo) => role.slug.replace(/-/g, " ");

// ---------------------------------------------------------------- data stack
const dataStack: Topic = (role, r) => {
  const body: BlogBlock[] = [
    p(
      r.para(
        [
          `Ask ten ${lname(role.plural)} what their stack looks like and you will hear about a dozen tools.`,
          `The average ${lname(role.name)} has more software than ever and, often, less usable data.`,
          `Tools are easy to buy. A stack that actually helps ${role.long} ${role.goals[0]} is harder to build.`,
        ],
        [
          `What matters is not the number of tools but whether the data flowing through them is accurate, connected and used.`,
          `The useful question is simpler: what data do you need, where does it live, and does it reach you at the moment you need it?`,
        ],
        [`This guide breaks the stack down by job to be done.`, `Below is a practical, tool-agnostic view of the stack.`],
      ),
    ),
    h2(r.pick([`What the stack needs to do`, `Start from the job, not the tool`, `The jobs your stack must handle`])),
    p(
      r.para(
        [
          `For ${role.long}, the stack exists to ${role.goals[0]}, ${role.goals[1]} and ${role.goals[2]}.`,
          `Everything in the stack should serve three goals: ${list(role.goals)}.`,
        ],
        [
          `If a tool does not clearly support one of those, it is probably adding cost and context-switching rather than results.`,
          `Anything that does not support those goals deserves scrutiny at renewal time.`,
        ],
      ),
    ),
    h2(r.pick([`The core components`, `The essential layers`, `What belongs in the stack`])),
    table(["Component", "What it does for you"], role.tools.map((t) => [t[0], t[1]])),
    p(
      r.pick([
        `Notice that data appears in several layers. The CRM stores it, enrichment fills it, signals prioritize it and engagement tools act on it. If any layer has bad data, every layer downstream inherits the problem.`,
        `The data layer is what ties these together. A beautifully configured engagement tool still fails if it is loaded with stale contacts.`,
      ]),
    ),
    h2(r.pick([`Where the data comes from`, `Data quality is the foundation`, `Getting the data layer right`])),
    p(
      r.para(
        [
          `The most common complaints from ${role.long} are ${lc(role.pains[0])} and ${lc(role.pains[1])}.`,
          `Most stack frustrations trace back to data, especially ${lc(role.pains[1])}.`,
        ],
        [
          `Both are symptoms of a weak data layer: records that are incomplete, out of date or duplicated across tools.`,
          `Fixing them usually means a reliable source of verified data, clear rules for how it enters the CRM, and a recurring refresh.`,
        ],
      ),
    ),
    ul([
      "One system of record, with other tools syncing to it rather than holding their own copies.",
      "Verified contact data with a last-verified date on every record.",
      "Enrichment at the point of entry so records arrive complete.",
      "A suppression list shared across every tool that contacts people.",
    ]),
    h2(r.pick([`How to evaluate a new tool`, `Before you add another tool`, `Questions to ask before buying`])),
    ol([
      `Which of the goals (${role.goals[0]}, for example) does it measurably improve?`,
      "Does it integrate with the CRM, or will it create another data silo?",
      "Where does its data come from, and how often is it refreshed?",
      "Who will own it, and how will you measure adoption after 90 days?",
      "What can you switch off if you add it?",
    ]),
    callout(
      "Keep it lean",
      r.pick([
        `The best stacks we see among ${role.long} are smaller than average, not larger. Fewer tools, better data, higher adoption.`,
        `A smaller stack with accurate data beats a large stack with gaps. Consolidate before you add.`,
      ]),
      "tip",
    ),
  ];
  return {
    ...base(role, "data-stack"),
    title: r.pick([`The ${role.name} Data Stack: Tools and Data That Actually Matter`, `Building the Right Data Stack for ${role.plural}`, `What Belongs in ${an(role.name)}'s Tech and Data Stack`]),
    tags: [roleTag(role), "tech stack", "data", "tools"],
    excerpts: [
      `A practical guide to the ${lname(role.name)} data stack: the core components, where data comes from, and how to evaluate new tools before buying.`,
      `What ${role.long} actually need in their tech and data stack, why data quality is the foundation, and the questions to ask before adding tools.`,
    ],
    takeaways: [
      `Build the stack around jobs: ${role.goals[0]}, ${role.goals[1]} and ${role.goals[2]}.`,
      "Data quality is the foundation; every downstream tool inherits its problems.",
      "Evaluate new tools on integration, data source and measurable impact.",
      "Consolidate before adding; smaller stacks often get higher adoption.",
    ],
    body,
    faq: [
      { q: `What tools does ${an(lname(role.name))} need?`, a: `At minimum: ${list(role.tools.slice(0, 3).map((t) => lname(t[0])))}, connected to a single system of record.` },
      { q: "How do I know if a tool is worth it?", a: "Measure adoption and impact on a specific goal after 90 days, and check what you can switch off in return." },
      { q: "Why is data quality so important?", a: "Every tool in the stack relies on the same records. Stale or duplicated data undermines all of them at once." },
    ],
    topic: `the ${lname(role.name)} stack`,
  };
};

// ---------------------------------------------------------------- weekly routine
const weeklyRoutine: Topic = (role, r) => {
  const body: BlogBlock[] = [
    p(
      r.para(
        [
          `Consistency beats intensity for ${role.long}.`,
          `The most effective ${lname(role.plural)} we work with are not busier than everyone else. They are more deliberate about how they spend the week.`,
          `Without a structure, the week fills itself with urgent but low-value work.`,
        ],
        [
          `A simple weekly rhythm protects time for the work that matters, such as the effort to ${role.goals[0]}, and keeps admin from crowding it out.`,
          `A repeatable weekly rhythm makes sure the high-value work happens every week, not just when things are quiet.`,
        ],
      ),
    ),
    h2(r.pick([`Why a weekly rhythm matters`, `The case for structure`, `Why routines outperform heroics`])),
    p(
      r.para(
        [
          `Common pains such as ${lc(role.pains[2])} and ${lc(role.pains[3])} are often symptoms of an unstructured week.`,
          `When the week has no shape, ${lc(role.pains[2])} gets worse and ${lc(role.pains[3])} takes over.`,
        ],
        [
          `A rhythm turns good intentions into habits, and habits into results you can measure.`,
          `Blocking time in advance is the simplest fix, and it works surprisingly well.`,
        ],
      ),
    ),
    h2(r.pick([`A sample week`, `The week, day by day`, `A weekly template you can copy`])),
    table(["Day", "Focus"], role.routine.map((d) => [d[0], d[1]])),
    p(
      r.pick([
        "Adapt the days to your calendar and time zones, but keep the principle: each type of work gets a protected block.",
        "The exact days matter less than the blocks. Move them around, but protect them.",
      ]),
    ),
    h2(r.pick([`Daily habits that compound`, `Small daily habits`, `What to do every day`])),
    ul([
      "Start with the highest-value task before checking messages.",
      "Update records as you go instead of saving it for Friday.",
      `Spend 15 minutes on ${role.signalNoun}: what changed since yesterday?`,
      "End the day by writing tomorrow's top three priorities.",
    ]),
    h2(r.pick([`Using data to plan the week`, `Let data set the priorities`, `Prioritize with data`])),
    p(
      r.para(
        [
          `The Monday planning block is only as good as the information behind it.`,
          `Weekly planning depends on knowing which accounts, deals or people deserve attention.`,
        ],
        [
          `Use ${role.signalNoun} such as ${role.signals[0]} and ${role.signals[1]} to decide where to focus, and make sure the underlying records are accurate before you commit time to them.`,
          `Signals such as ${role.signals[0]} or ${role.signals[2]} are good prompts, but only if the contact data attached to them is current.`,
        ],
      ),
    ),
    callout(
      "Protect the review block",
      r.pick([
        "The end-of-week review is the block most people skip. It is also the one that makes next week better. Look at your metrics, note what worked and adjust.",
        "Do not skip the weekly review. Fifteen minutes of reflection on what worked saves hours of repeated mistakes.",
      ]),
      "tip",
    ),
    h2(r.pick([`Measuring whether the rhythm works`, `How to tell if it's working`, `Track the outcome, not the schedule`])),
    p(
      r.para(
        [
          `Judge the routine by outcomes, not by how busy the calendar looks.`,
          `The point of the rhythm is results.`,
        ],
        [
          `Track ${lc(role.metrics[0][0])} and ${lc(role.metrics[1][0])} week over week; if they improve over a month, the structure is working.`,
          `Watch ${lc(role.metrics[0][0])} and ${lc(role.metrics[2][0])} over four to six weeks and adjust the blocks based on what moves them.`,
        ],
      ),
    ),
  ];
  return {
    ...base(role, "weekly-routine"),
    title: r.pick([`A Weekly Operating Rhythm for ${role.plural}`, `How High-Performing ${role.plural} Structure Their Week`, `The ${role.name} Weekly Routine: A Practical Template`]),
    tags: [roleTag(role), "productivity", "routines", "planning"],
    excerpts: [
      `A practical weekly routine for ${role.long}: a day-by-day template, daily habits, how to plan with data and how to measure whether it works.`,
      `How effective ${role.long} structure their week, with a copyable template, daily habits and tips for prioritizing with accurate data.`,
    ],
    takeaways: [
      "Protect blocks for each type of work instead of reacting all week.",
      `Use ${role.signalNoun} and accurate data to set Monday's priorities.`,
      "Keep the end-of-week review; it makes the next week better.",
      `Judge the routine by ${lc(role.metrics[0][0])}, not calendar density.`,
    ],
    body,
    faq: [
      { q: `How should ${an(lname(role.name))} plan the week?`, a: `Start Monday with a review of priorities and ${role.signalNoun}, protect blocks for core work midweek, and end Friday with a short review.` },
      { q: "What if my week keeps getting interrupted?", a: "Block the most important work early in the day and treat those blocks like meetings." },
      { q: "How long before a new routine shows results?", a: "Give it four to six weeks and compare your key metrics before and after." },
    ],
    topic: `the ${lname(role.name)} routine`,
  };
};

// ---------------------------------------------------------------- metrics
const metrics: Topic = (role, r) => {
  const body: BlogBlock[] = [
    p(
      r.para(
        [
          `What gets measured gets managed, and what gets measured badly gets gamed.`,
          `Most ${lname(role.plural)} track too many numbers and act on too few.`,
          `Dashboards for ${role.long} tend to grow until nobody reads them.`,
        ],
        [
          `The right metrics make it obvious whether you are making progress toward the core goals: ${list(role.goals)}.`,
          `A short list of outcome metrics, reviewed consistently, beats a sprawling dashboard every time.`,
        ],
      ),
    ),
    h2(r.pick([`The metrics that matter`, `Five metrics worth tracking`, `Outcome metrics to focus on`])),
    table(["Metric", "Why it matters"], role.metrics.map((m) => [m[0], m[1]])),
    h2(r.pick([`Metrics to stop obsessing over`, `Vanity metrics to ignore`, `The numbers that mislead`])),
    p(
      r.pick([
        "These numbers are easy to collect and feel productive, but they rarely predict results on their own:",
        "Watch these if you like, but do not manage to them:",
      ]),
    ),
    ul(role.vanity),
    p(
      r.pick([
        "Activity metrics can be useful as diagnostics, for example to explain why an outcome metric dropped, but they should not be the goal.",
        "Inputs matter only insofar as they move outcomes. Treat them as diagnostic tools, not targets.",
      ]),
    ),
    h2(r.pick([`How data quality distorts your metrics`, `When bad data breaks the dashboard`, `The data behind the numbers`])),
    p(
      r.para(
        [
          `Every metric inherits the quality of the data behind it.`,
          `Metrics are only as honest as the records feeding them.`,
        ],
        [
          `Duplicate records inflate counts, missing fields break segmentation, and stale contacts drag down rates in ways that look like performance problems.`,
          `If ${lc(role.metrics[0][0])} drops, check bounce rates, duplicates and field completeness before concluding that the team is underperforming.`,
        ],
      ),
    ),
    callout(
      "Diagnose before you react",
      r.pick([
        "A sudden drop in a rate metric is often a data issue, such as a bad import or an outdated list, rather than a skill issue.",
        "Before you change strategy because a metric dipped, check whether the data changed first.",
      ]),
      "info",
    ),
    h2(r.pick([`Building a simple review cadence`, `How to review metrics`, `Turning metrics into decisions`])),
    ol([
      `Review ${lc(role.metrics[0][0])} and ${lc(role.metrics[1][0])} weekly.`,
      `Review ${lc(role.metrics[2][0])} and ${lc(role.metrics[3][0])} monthly, broken down by segment.`,
      `Review ${lc(role.metrics[4][0])} quarterly alongside strategy.`,
      "For every metric, write down the action you will take if it moves up or down.",
    ]),
  ];
  return {
    ...base(role, "metrics"),
    title: r.pick([`${role.name} Metrics That Matter (and the Ones to Ignore)`, `The KPIs Every ${role.name} Should Track`, `How to Measure ${role.name} Performance Without Vanity Metrics`]),
    tags: [roleTag(role), "metrics", "kpis", "performance"],
    excerpts: [
      `The metrics that matter for ${role.long}, the vanity numbers to ignore, how bad data distorts results and a simple cadence for reviewing them.`,
      `Which KPIs should ${role.long} track? Outcome metrics, misleading vanity metrics and how data quality affects every number on your dashboard.`,
    ],
    takeaways: [
      `Focus on outcome metrics such as ${lc(role.metrics[0][0])} and ${lc(role.metrics[1][0])}.`,
      "Treat activity metrics as diagnostics, not goals.",
      "Check data quality before reacting to a drop in any rate metric.",
    ],
    body,
    faq: [
      { q: `What is the most important metric for ${role.long}?`, a: `${role.metrics[0][0]} is usually the best starting point because ${lc(role.metrics[0][1])}.` },
      { q: "Should I track activity metrics at all?", a: "Yes, as diagnostics. They help explain changes in outcome metrics but should not be targets on their own." },
      { q: "How often should metrics be reviewed?", a: "Weekly for leading indicators, monthly for conversion rates and quarterly for strategic metrics." },
    ],
    topic: `${lname(role.name)} metrics`,
  };
};

// ---------------------------------------------------------------- signals
const signals: Topic = (role, r) => {
  const sig = r.shuffle(role.signals);
  const body: BlogBlock[] = [
    p(
      r.para(
        [
          `${cap(role.signalNoun)} promise to tell ${role.long} where to focus. Used badly, they just add noise.`,
          `Most ${lname(role.plural)} have access to more ${role.signalNoun} than they can act on.`,
          `The problem with ${role.signalNoun} is rarely a lack of data. It is turning data into action.`,
        ],
        [
          `This guide covers which signals matter for your role, how to prioritize them and how to build them into a weekly workflow.`,
          `Here is a practical approach to using them without drowning in alerts.`,
        ],
      ),
    ),
    h2(r.pick([`Signals worth tracking`, `Which signals matter`, `The short list of useful signals`])),
    ul(sig.map((s) => cap(s))),
    p(
      r.para(
        [
          `Not all of these will matter equally in your market.`,
          `Treat this list as a starting hypothesis.`,
        ],
        [
          `Look back at your last 20 wins and note which signals appeared beforehand; keep the ones that show up repeatedly.`,
          `Check which of them appeared before your best recent outcomes and drop the rest.`,
        ],
      ),
    ),
    h2(r.pick([`Fit first, then signals`, `Combine signals with fit`, `Why fit still comes first`])),
    p(
      r.pick([
        `A signal from a poor-fit account or candidate is still a poor fit. Filter by fit first, then use signals to decide timing and priority within that pool.`,
        `Signals answer "when", not "who". Decide who fits first, then let signals reorder the queue.`,
      ]),
    ),
    table(
      ["Fit", "Signal", "What to do"],
      [
        ["High", "Strong", "Act within days with a tailored approach"],
        ["High", "None", "Keep in a steady, lower-intensity program"],
        ["Low", "Strong", "Review manually; usually deprioritize"],
        ["Low", "None", "Exclude"],
      ],
    ),
    h2(r.pick([`Building signals into your workflow`, `A simple signal workflow`, `From alert to action`])),
    ol([
      `Choose three signals to start with, such as ${sig[0]} and ${sig[1]}.`,
      "Define the action for each one in advance: who to contact, with what angle, through which channel.",
      "Review new signals at a fixed time each day rather than reacting to every alert.",
      "Act within a short window; most signals lose value within weeks.",
      "Tag every action by signal so you can measure what works.",
    ]),
    callout(
      "Don't mention the tracking",
      "Reference public events naturally, but never tell someone you saw them visit your website or that a tool flagged their research.",
      "warning",
    ),
    h2(r.pick([`Measuring signal ROI`, `Are signals paying off?`, `Proving the value`])),
    p(
      r.para(
        [
          `After a quarter, compare outcomes for signal-driven work against your baseline.`,
          `Measure the results of signal-driven actions separately.`,
        ],
        [
          `If ${lc(role.metrics[0][0])} is meaningfully better for signal-driven work, invest more; if not, change the signals or the actions attached to them.`,
          `Keep the signals that lift ${lc(role.metrics[0][0])} and retire the ones that only generate alerts.`,
        ],
      ),
    ),
  ];
  return {
    ...base(role, "signals"),
    title: r.pick([`How ${role.plural} Can Use ${titleCase(role.signalNoun)} Without Wasting Them`, `A Practical Guide to ${titleCase(role.signalNoun)} for ${role.plural}`, `${titleCase(role.signalNoun)} for ${role.plural}: What to Track and How to Act`]),
    tags: [roleTag(role), "signals", "intent data", "prioritization"],
    excerpts: [
      `How ${role.long} can use ${role.signalNoun} well: which to track, how to combine them with fit, a simple workflow and how to measure the payoff.`,
      `A practical guide to ${role.signalNoun} for ${role.long}, from choosing the right signals to building them into a daily workflow that converts.`,
    ],
    takeaways: [
      `Start with three signals, such as ${sig[0]} and ${sig[1]}.`,
      "Filter by fit first; signals decide timing, not targeting.",
      "Predefine an action for every signal and act within days.",
      "Measure signal-driven work against a baseline each quarter.",
    ],
    body,
    faq: [
      { q: `Which ${role.signalNoun} matter most?`, a: `Common examples include ${list(sig.slice(0, 3))}, but validate them against your own results.` },
      { q: "How fast should I act on a signal?", a: "Within days where possible; most signals lose value within a few weeks." },
      { q: "Can I mention the signal in outreach?", a: "Mention public events naturally, but never reference tracking or website visits." },
    ],
    topic: role.signalNoun,
  };
};

// ---------------------------------------------------------------- first 90 days
const first90: Topic = (role, r) => {
  const [a, b, c] = role.first90;
  const body: BlogBlock[] = [
    p(
      r.para(
        [
          `The first 90 days in a new ${lname(role.name)} role set the tone for everything after.`,
          `Starting a new role as ${an(lname(role.name))} comes with pressure to show results quickly.`,
          `New ${lname(role.plural)} often try to change everything at once.`,
        ],
        [
          `The most successful starts follow a simple pattern: learn, fix, then scale, with data quality as a thread running through all three.`,
          `A structured plan helps you build credibility early without making changes you will regret.`,
        ],
      ),
    ),
    h2(r.pick([`Days 1 to 30: learn`, `The first month: listen and learn`, `Month one: build context`])),
    p(
      r.pick([
        "Resist the urge to fix things immediately. Use the first month to understand the people, the data and what has been tried before.",
        "Your first job is to understand the landscape well enough that your later decisions are grounded in reality.",
      ]),
    ),
    ul(a),
    h2(r.pick([`Days 31 to 60: fix`, `The second month: fix what's broken`, `Month two: early wins`])),
    p(
      r.pick([
        `By now you know where the friction is. Common culprits are ${lc(role.pains[0])} and ${lc(role.pains[1])}. Pick the fixes with the biggest impact and lowest effort.`,
        `Use what you learned to fix the most painful problems, usually starting with ${lc(role.pains[0])}.`,
      ]),
    ),
    ul(b),
    h2(r.pick([`Days 61 to 90: scale`, `The third month: scale what works`, `Month three: build momentum`])),
    p(
      r.pick([
        "With foundations in place, double down on what is working and start building for the next quarter.",
        "Now it is time to turn early wins into a repeatable approach.",
      ]),
    ),
    ul(c),
    callout(
      "Audit the data early",
      r.pick([
        `Whatever your role, check the quality of the data you inherit in the first month. Problems like ${lc(role.pains[1])} are much easier to fix before you build plans on top of them.`,
        "Inherited data is rarely as clean as it looks. A quick audit of completeness, duplicates and freshness in month one saves months of confusion later.",
      ]),
      "tip",
    ),
    h2(r.pick([`How to measure your first 90 days`, `What success looks like at day 90`, `Benchmarks for the first quarter`])),
    p(
      r.para(
        [
          `Agree with your manager up front on what success looks like.`,
          `Define success measures before you start, not after.`,
        ],
        [
          `For ${role.long}, sensible markers include progress on ${lc(role.metrics[0][0])} and ${lc(role.metrics[1][0])}, plus at least one visible improvement to how the team works.`,
          `Good day-90 markers are trends in ${lc(role.metrics[0][0])} and ${lc(role.metrics[2][0])}, plus documented improvements others can see.`,
        ],
      ),
    ),
  ];
  return {
    ...base(role, "first-90-days"),
    title: r.pick([`The First 90 Days as ${an(role.name)}: A Data-First Plan`, `A 30-60-90 Day Plan for New ${role.plural}`, `Starting a New ${role.name} Role: Your First 90 Days`]),
    tags: [roleTag(role), "onboarding", "30-60-90 plan", "career"],
    excerpts: [
      `A practical 30-60-90 day plan for new ${role.long}: what to learn, what to fix, how to scale and how to measure success by day 90.`,
      `Starting as ${an(lname(role.name))}? A data-first plan for your first 90 days, from learning the landscape to scaling what works.`,
    ],
    takeaways: [
      "Spend the first month learning before changing things.",
      `Fix high-impact problems such as ${lc(role.pains[0])} in month two.`,
      "Audit inherited data early; it underpins every plan.",
      "Agree on day-90 success measures with your manager up front.",
    ],
    body,
    faq: [
      { q: `What should ${an(lname(role.name))} focus on in the first 30 days?`, a: `Learning: ${lc(list(a))}.` },
      { q: "When should I start making changes?", a: "After you understand the landscape, typically in the second month, starting with the highest-impact fixes." },
      { q: "How do I show results quickly?", a: "Pick one or two visible improvements in month two and report on them with clear before-and-after metrics." },
    ],
    topic: `starting as ${an(lname(role.name))}`,
  };
};

// ---------------------------------------------------------------- mistakes
const mistakes: Topic = (role, r) => {
  const n = role.mistakes.length;
  const body: BlogBlock[] = [
    p(
      r.para(
        [
          `Most ${lname(role.plural)} do not fail because of one big error. They slowly lose ground to a handful of avoidable habits.`,
          `Some mistakes are obvious. The expensive ones are the habits that look reasonable day to day.`,
          `We see the same patterns again and again among ${role.long}.`,
        ],
        [
          `Several of them are data problems in disguise.`,
          `Many of them come down to how data is gathered, trusted and used.`,
        ],
        [`Here are ${n} of the most common, and how to fix each one.`, `Below are ${n} mistakes worth checking for, with practical fixes.`],
      ),
    ),
  ];
  role.mistakes.forEach((m, i) => {
    if (i < 4) body.push(h2(`${i + 1}. ${m[0]}`));
    else body.push(p(`${i + 1}. ${m[0]}.`));
    body.push(
      p(
        r.para(
          [
            `This is one of the most common patterns we see, and it usually starts with good intentions.`,
            `It feels efficient in the moment, but it costs more than it saves.`,
            `It is easy to fall into, especially under pressure to ${role.goals[0]}.`,
            `This one often goes unnoticed because the cost shows up later.`,
          ],
          [`The fix: ${lc(m[1])}.`, `Instead, ${lc(m[1])}.`, `A better approach: ${lc(m[1])}.`],
        ),
      ),
    );
  });
  body.push(
    callout(
      "The common thread",
      r.pick([
        `Most of these mistakes come back to the same thing: decisions made on incomplete or outdated information. Fix the data, and several of them become much easier to avoid.`,
        "Look closely and many of these are data issues. Accurate, current records make the right behavior the easy behavior.",
      ]),
      "info",
    ),
  );
  body.push(
    ul([
      `Review your own workflow against this list once a quarter.`,
      `Ask a peer to review one of your weeks and spot patterns you cannot see yourself.`,
      `Track ${lc(role.metrics[0][0])} before and after each change you make.`,
    ]),
  );
  return {
    ...base(role, "common-mistakes"),
    title: r.pick([`${n} Mistakes ${role.plural} Make (and How to Fix Them)`, `Common ${role.name} Mistakes That Quietly Hurt Results`, `${n} Habits Holding ${role.plural} Back`]),
    tags: [roleTag(role), "mistakes", "best practices", "data quality"],
    excerpts: [
      `${n} common mistakes ${role.long} make, why they happen and practical fixes, from data habits to prioritization and process.`,
      `The habits that quietly hurt ${lname(role.name)} performance, and how to fix them with better data, clearer priorities and simple processes.`,
    ],
    takeaways: [
      `${role.mistakes[0][0]} is one of the most common and costly habits.`,
      `Fix: ${lc(role.mistakes[0][1])}.`,
      "Many of these mistakes are data problems in disguise.",
      "Review your workflow against this list quarterly.",
    ],
    body,
    faq: [
      { q: `What is the most common mistake ${role.long} make?`, a: `${role.mistakes[0][0]}. The fix is to ${lc(role.mistakes[0][1])}.` },
      { q: "How can I spot these mistakes in my own work?", a: "Review a typical week against the list, and ask a peer or manager for an outside view." },
      { q: "Do data problems really cause performance issues?", a: "Often, yes. Stale or incomplete data leads to wasted effort that looks like a skill problem." },
    ],
    topic: `${lname(role.name)} mistakes`,
  };
};

// ---------------------------------------------------------------- list building
const listBuilding: Topic = (role, r) => {
  const body: BlogBlock[] = [
    p(
      r.para(
        [
          `Good ${role.listNoun} are the starting point for almost everything ${role.long} do.`,
          `A great list makes average messaging work. A poor list makes great messaging fail.`,
          `${cap(role.listNoun)} rarely get the attention they deserve.`,
        ],
        [
          `Yet many teams still build them by hand, from outdated exports or from whatever a tool returns by default.`,
          `Building them well is a skill, and it is one of the highest-leverage things you can improve.`,
        ],
        [`Here is a step-by-step process.`, `This guide walks through a repeatable approach.`],
      ),
    ),
    h2(r.pick([`Start with a clear definition`, `Define who belongs on the list`, `Step zero: define the target`])),
    p(
      r.para(
        [
          `Before you open any tool, write down who belongs on the list and who does not.`,
          `Every good list starts with written criteria.`,
        ],
        [
          `Turn that definition into filters a database can apply: industries, sizes, regions, titles and any disqualifiers.`,
          `Vague criteria such as "mid-size companies that might need us" produce vague lists. Use filterable attributes instead.`,
        ],
      ),
    ),
    h2(r.pick([`The step-by-step process`, `How to build the list`, `Building it, step by step`])),
    ol(role.listSteps),
    h2(r.pick([`Quality checks before you use it`, `Check quality before launch`, `Don't skip quality control`])),
    ul([
      "Verify emails, and handle catch-all addresses separately.",
      "Deduplicate against your CRM so you do not contact existing customers or open deals by accident.",
      "Check a random sample of 20 records by hand.",
      "Apply your suppression list and any regional compliance rules.",
    ]),
    callout(
      "Small batches win",
      r.pick([
        "Load lists in batches of a few hundred records so you can learn from early results before committing the whole list.",
        "Test a small slice of the list first. Early reply and bounce rates tell you whether the rest is worth working.",
      ]),
      "tip",
    ),
    h2(r.pick([`Keeping lists fresh`, `Maintenance after launch`, `Lists decay. Plan for it.`])),
    p(
      r.para(
        [
          `Lists start decaying the day you build them.`,
          `No list stays accurate for long.`,
        ],
        [
          `Re-verify before reusing, log bad-data outcomes so they get fixed, and add new records as ${role.signalNoun} such as ${role.signals[0]} appear.`,
          `Refresh records older than about 90 days before reuse, and keep adding new records based on ${role.signalNoun} like ${role.signals[1]}.`,
        ],
      ),
    ),
  ];
  return {
    ...base(role, "list-building"),
    title: r.pick([`List Building for ${role.plural}: A Step-by-Step Guide`, `How ${role.plural} Build Better ${titleCase(role.listNoun)}`, `The ${role.name} Guide to Building ${titleCase(role.listNoun)}`]),
    tags: [roleTag(role), "list building", "targeting", "data quality"],
    excerpts: [
      `A step-by-step guide to building ${role.listNoun} for ${role.long}: define the target, build the list, check quality and keep it fresh.`,
      `How ${role.long} can build accurate ${role.listNoun}, with a repeatable process, quality checks before launch and tips for ongoing maintenance.`,
    ],
    takeaways: [
      "Write the target definition as filterable criteria before opening any tool.",
      "Verify, deduplicate and apply suppression before using a list.",
      "Load lists in small batches and learn from early results.",
      "Re-verify records older than about 90 days before reuse.",
    ],
    body,
    faq: [
      { q: `How big should ${role.listNoun} be?`, a: "Big enough to test meaningfully, but small enough to work well. A few hundred records per batch is a good starting point." },
      { q: "How do I check list quality?", a: "Verify emails, deduplicate against your CRM, apply suppression and spot-check a sample by hand." },
      { q: "How often should lists be refreshed?", a: "Before every reuse if the data is older than about 90 days." },
    ],
    topic: role.listNoun,
  };
};

// ---------------------------------------------------------------- AI workflows
const aiWorkflows: Topic = (role, r) => {
  const body: BlogBlock[] = [
    p(
      r.para(
        [
          `AI has moved from novelty to daily tool for many ${role.long}.`,
          `There is plenty of hype about AI replacing ${lname(role.plural)}. The reality is more useful and less dramatic.`,
          `The most practical AI wins for ${role.long} are small, repeatable and unglamorous.`,
        ],
        [
          `Used well, it removes hours of repetitive work. Used carelessly, it produces confident mistakes at scale.`,
          `The difference between the two usually comes down to the quality of the data and the review step.`,
        ],
      ),
    ),
    h2(r.pick([`Workflows that work today`, `Where AI helps most`, `Practical AI use cases`])),
    table(["Workflow", "What it does"], role.ai.map((a) => [a[0], a[1]])),
    h2(r.pick([`Garbage in, garbage out`, `Why data quality matters even more with AI`, `AI is only as good as its inputs`])),
    p(
      r.para(
        [
          `AI tools amplify whatever you feed them.`,
          `An AI assistant working from an outdated record will confidently write to the wrong person about the wrong thing.`,
        ],
        [
          `Accurate, current data about companies and people is the difference between useful personalization and embarrassing errors.`,
          `That is why verified data, recent firmographics and dated signals matter more, not less, as AI takes on more of the work.`,
        ],
      ),
    ),
    h2(r.pick([`Guardrails to put in place`, `How to use AI responsibly`, `Keep humans in the loop`])),
    ul([
      "Review anything AI writes before it reaches a customer, candidate or prospect.",
      "Do not paste sensitive personal data into tools that are not approved by your company.",
      "Check facts that AI states about people and companies against a reliable source.",
      "Keep a library of approved prompts so quality is consistent across the team.",
    ]),
    callout(
      "Start small",
      r.pick([
        `Pick one workflow, such as ${lc(role.ai[0][0])}, and measure the time saved and quality over a month before expanding.`,
        `Begin with ${lc(role.ai[0][0])}. It is low-risk, easy to review and saves time immediately.`,
      ]),
      "tip",
    ),
    h2(r.pick([`Measuring the impact`, `Is it actually helping?`, `Proving AI is worth it`])),
    p(
      r.para(
        [
          `Track two things: time saved and outcome quality.`,
          `Measure both efficiency and effectiveness.`,
        ],
        [
          `If AI saves time but ${lc(role.metrics[0][0])} drops, the workflow needs more review or better inputs.`,
          `The goal is better ${lc(role.metrics[0][0])}, not just more output.`,
        ],
      ),
    ),
  ];
  return {
    ...base(role, "ai-workflows"),
    title: r.pick([`AI Workflows for ${role.plural}: What Actually Works`, `How ${role.plural} Use AI Without Sacrificing Quality`, `Practical AI for ${role.plural}: Workflows and Guardrails`]),
    tags: [roleTag(role), "ai", "automation", "productivity"],
    excerpts: [
      `Practical AI workflows for ${role.long}: where AI helps most, why data quality matters even more, the guardrails to set and how to measure impact.`,
      `How ${role.long} can use AI to save time without sacrificing quality, with specific workflows, sensible guardrails and ways to measure results.`,
    ],
    takeaways: [
      `Start with low-risk workflows such as ${lc(role.ai[0][0])}.`,
      "AI amplifies data quality, good or bad.",
      "Review AI output before it reaches anyone outside the team.",
      `Measure time saved and impact on ${lc(role.metrics[0][0])}.`,
    ],
    body,
    faq: [
      { q: `Will AI replace ${role.long}?`, a: "It is far more likely to change the work than replace it, taking over repetitive tasks while people focus on judgment and relationships." },
      { q: "What is the best first AI workflow?", a: `${role.ai[0][0]} is a good start: low risk, easy to review and immediately time-saving.` },
      { q: "How do I keep AI output accurate?", a: "Feed it verified data, review everything before sending and check facts against reliable sources." },
    ],
    topic: `AI for ${role.long}`,
  };
};

export const ROLE_TOPICS: Topic[] = [dataStack, weeklyRoutine, metrics, signals, first90, mistakes, listBuilding, aiWorkflows];

function roleContext(role: RoleInfo, r: Rng): BlogBlock {
  return p(
    r.para(
      [
        `For context: ${role.long} are typically measured on their ability to ${role.goals[0]} and ${role.goals[1]}.`,
        `The job of ${role.long} comes down to a few things: ${list(role.goals)}.`,
        `Whatever the company, ${role.long} are expected to ${role.goals[0]}, usually while also trying to ${role.goals[2]}.`,
      ],
      [
        `The recurring obstacles are ${lc(role.pains[0])}, ${lc(role.pains[1])} and ${lc(role.pains[2])}.`,
        `What gets in the way is familiar: ${lc(role.pains[0])} and ${lc(role.pains[3])}.`,
      ],
      [
        "Most of the advice below is aimed at removing those obstacles rather than adding more work.",
        "Keep those constraints in mind; the best practices are the ones that fit inside a real week.",
      ],
    ),
  );
}

const EXTRAS: ((role: RoleInfo, r: Rng) => BlogBlock[])[] = [
  // data stack
  (role, r) => [
    h2(r.pick(["How to judge whether the stack works", "Measuring the stack", "Is the stack paying off?"])),
    p(r.pick([`Judge the stack by its effect on the metrics ${role.long} are measured on, not by features or license counts.`, `A stack earns its cost only if it moves outcomes. For ${role.long}, these are the numbers to watch:`])),
    ul(role.metrics.slice(0, 3).map((m) => `${m[0]}: ${lc(m[1])}.`)),
  ],
  // weekly routine
  (role, r) => [
    h2(r.pick(["Tools that support the routine", "Making the routine easier", "Setting up your tools for the week"])),
    p(r.pick(["A routine is easier to keep when the tools are set up to support it. Each component of the stack plays a role:", "The right setup removes friction from each block of the week:"])),
    table(["Tool", "How it supports the week"], role.tools.slice(0, 4).map((t) => [t[0], t[1]])),
  ],
  // metrics
  (role, r) => [
    h3(r.pick(["Leading versus lagging indicators", "Leading and lagging metrics", "Balancing early and late signals"])),
    p(
      r.para(
        [`Some of these metrics move quickly and some take a quarter to show change.`, `Mix fast-moving and slow-moving metrics.`],
        [
          `${role.metrics[2][0]} and ${role.metrics[3][0]} are useful leading indicators; ${role.metrics[0][0]} and ${role.metrics[1][0]} confirm results later.`,
          `Use ${lc(role.metrics[2][0])} as an early warning, and ${lc(role.metrics[0][0])} as the result that ultimately matters.`,
        ],
        [
          "Set targets based on your own history rather than external benchmarks, then adjust each quarter.",
          "Base targets on your own trailing performance and revisit them quarterly.",
        ],
      ),
    ),
    h2(r.pick(["Connecting metrics to goals", "From goals to metrics", "Which metric tracks which goal"])),
    table(["Goal", "Metric to watch"], role.goals.map((g, i) => [cap(g), role.metrics[i % role.metrics.length][0]])),
    p(r.pick(["If a metric does not map to a goal, question whether it belongs on the dashboard.", "Every metric on the dashboard should trace back to one of these goals."])),
  ],
  // signals
  (role, r) => [
    p(
      r.para(
        [`Here is what a signal-driven week can look like for ${role.long}.`, `In practice, signal work fits into a few short blocks.`],
        [
          `On Monday, review new ${role.signalNoun} such as ${role.signals[0]} and pick the five that fit best. Midweek, act on them with tailored outreach. On Friday, note which ones produced responses.`,
          `Spend 15 minutes each morning on new ${role.signalNoun}, act on the best two or three the same day, and review results at the end of the week.`,
        ],
      ),
    ),
    h3(r.pick(["Where signals come from", "Signal sources", "Getting signals into your workflow"])),
    p(
      r.para(
        [`Most ${role.signalNoun} reach ${role.long} through the tools they already use.`, `You probably have access to more signal sources than you think.`],
        [
          `Check what your ${lc(role.tools[0][0])} and ${lc(role.tools[2][0])} already provide before buying anything new.`,
          `Start with ${lc(role.tools[1][0])} and ${lc(role.tools[2][0])}, and add dedicated signal feeds only where there are gaps.`,
        ],
      ),
    ),
  ],
  // first 90
  (role, r) => [
    h2(r.pick(["Tools and metrics to set up early", "Your first-month setup", "Setting up for success"])),
    p(r.pick(["Get access to the core tools in week one and capture baseline metrics before changing anything.", "In the first weeks, make sure you have the tools you need and a clear baseline for the metrics that matter."])),
    table(["Tool", "Why you need it"], role.tools.slice(0, 4).map((t) => [t[0], t[1]])),
    ul(role.metrics.slice(0, 3).map((m) => `Baseline ${lc(m[0])}: ${lc(m[1])}.`)),
  ],
  // mistakes
  (role, r) => [
    h2(r.pick(["What good looks like instead", "The habits of high performers", "What to aim for"])),
    p(r.pick([`High-performing ${role.long} share a few habits: they focus on outcomes, keep their data clean and review their own results regularly.`, `The best ${role.long} we see are not perfect, but they are consistent about a few things.`])),
    ul([
      `They know their numbers, especially ${lc(role.metrics[0][0])}.`,
      `They protect time for the work that drives the goal to ${role.goals[0]}.`,
      "They fix data problems at the source instead of working around them.",
      "They ask for feedback and adjust quickly.",
    ]),
  ],
  // list building
  (role, r) => [
    h2(r.pick(["Where the data comes from", `Sources for ${role.listNoun}`, "Choosing your sources"])),
    table(
      ["Source", "Strength", "Watch out for"],
      [
        ["Your CRM", "History and relationships", "Duplicates and stale records"],
        ["B2B data provider", "Coverage and verified contacts", "Accuracy in your specific segment"],
        ["Events and communities", "Engaged, relevant people", "Small volumes and consent rules"],
        [`${cap(role.signalNoun)}`, "Timing", "Noise without fit filters"],
      ],
    ),
    p(r.pick([`Segment the finished list by the attribute that most changes your message, often industry or persona, so ${role.long} can tailor outreach without rewriting it for every record.`, `Split the list into segments that need different messages. For ${role.long}, that usually means by industry, seniority or ${role.signalNoun}.`])),
    h2(r.pick(["Measuring list quality", "How to know a list is good", "List quality metrics"])),
    p(r.pick(["A list is good if it produces conversations. Track these numbers for every list you build:", "Judge each list by what it produces, not by its size:"])),
    ul(["Bounce rate on first send.", "Share of records with complete key fields.", "Positive response rate.", `Contribution to ${lc(role.metrics[0][0])}.`]),
  ],
  // AI
  (role, r) => [
    h3(r.pick(["Example prompts to start with", "Prompts that work", "Starter prompts"])),
    ul(role.ai.map((a) => `${a[0]}: "Using the notes and data below, ${lc(a[1])}. Flag anything you are unsure about."`)),
    p(r.pick(["Notice the final instruction in each prompt. Asking the tool to flag uncertainty makes review faster and catches more errors.", "Ending prompts with a request to flag uncertainty is a simple habit that makes outputs easier to check."])),
    h2(r.pick(["Where AI should not be used", "Limits to respect", "What to keep human"])),
    ul([
      "Final decisions that affect people, such as qualification or candidate rejection, without human review.",
      "Messages to high-value accounts or candidates that have not been checked.",
      "Anything involving sensitive personal data in unapproved tools.",
      "Facts about people or companies that have not been verified.",
    ]),
    p(r.pick([`For ${role.long}, trust and relationships are the core asset. Protect them first, and let AI speed up the rest.`, "Used inside these limits, AI is a genuine productivity gain."])),
  ],
];

const mistakeList = (role: RoleInfo, r: Rng, k: number) => r.sample(role.mistakes, k).map((m) => `${m[0]}. Instead: ${lc(m[1])}.`);

/** Second, role-specific section per topic, drawn from other parts of the role profile. */
const CROSS: ((role: RoleInfo, r: Rng) => BlogBlock[])[] = [
  // data stack -> AI in the stack
  (role, r) => [
    h3(r.pick(["Where AI fits in the stack", "Adding AI to the stack", "AI as a layer, not a silo"])),
    table(["AI use case", "What it does"], role.ai.map((a) => [a[0], a[1]])),
    p(r.pick(["Each of these depends on accurate inputs from the rest of the stack, which is another reason to fix data before adding tools.", "Treat AI as a layer on top of good data rather than a substitute for it."])),
  ],
  // weekly routine -> mistakes that derail the week
  (role, r) => [
    h3(r.pick(["What derails the week", "Habits that break the routine", "Common ways the week goes wrong"])),
    ul(mistakeList(role, r, 3)),
  ],
  // metrics -> mistakes that distort metrics
  (role, r) => [
    h3(r.pick(["Habits that distort the numbers", "When behavior skews the metrics", "Watch for these patterns"])),
    p(r.pick([`Some habits make metrics look better or worse than reality. For ${role.long}, these are the usual suspects:`, `Before trusting the numbers, check for these common habits:`])),
    ul(mistakeList(role, r, 3)),
  ],
  // signals -> tools
  (role, r) => [
    h3(r.pick(["Tools that help", "Where signals live in your stack", "Supporting tools"])),
    table(["Tool", "Role in signal work"], role.tools.slice(0, 4).map((t) => [t[0], t[1]])),
  ],
  // first 90 -> mistakes + AI
  (role, r) => [
    h3(r.pick(["Mistakes to avoid early", "Early-tenure traps", "What new starters get wrong"])),
    ul(mistakeList(role, r, 3)),
    h3(r.pick(["Where AI can speed up your ramp", "Using AI to ramp faster", "AI shortcuts for new starters"])),
    ul(role.ai.slice(0, 3).map((a) => `${a[0]}: ${lc(a[1])}.`)),
  ],
  // mistakes -> tools + metrics
  (role, r) => [
    h3(r.pick(["Tools that make the fixes stick", "Supporting the fixes with tools", "Making good habits the default"])),
    table(["Tool", "How it helps"], role.tools.slice(0, 4).map((t) => [t[0], t[1]])),
    ul(role.metrics.slice(0, 3).map((m) => `Track ${lc(m[0])}: ${lc(m[1])}.`)),
  ],
  // list building -> mistakes + signals
  (role, r) => [
    h3(r.pick(["Signals that should add records", "Keeping the list growing", "Adding accounts over time"])),
    ul(role.signals.map((x) => cap(x))),
    h3(r.pick(["List-building mistakes", "Mistakes to avoid", "Common traps"])),
    ul(mistakeList(role, r, 2)),
  ],
  // AI -> metrics + routine
  (role, r) => [
    h3(r.pick(["Fitting AI into the week", "Where AI fits in your routine", "AI and the weekly rhythm"])),
    table(["Day", "Focus", "Where AI can help"], role.routine.slice(0, 4).map((d, i) => [d[0], d[1], role.ai[i % role.ai.length][0]])),
  ],
];

export function roleDrafts(): Draft[] {
  const out: Draft[] = [];
  for (const role of ROLES) {
    ROLE_TOPICS.forEach((t, i) => {
      const r = new Rng(`role:${role.slug}:${i}`);
      const d = t(role, r);
      d.body.splice(1, 0, roleContext(role, r));
      d.body.push(...EXTRAS[i](role, r), ...CROSS[i](role, r));
      out.push(d);
    });
  }
  return out;
}
