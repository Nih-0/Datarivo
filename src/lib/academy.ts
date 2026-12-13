/**
 * Datarivo Academy — course content, scoring and certificate helpers.
 *
 * Certificates are "self-verifying": the ID encodes the track, issue date and
 * score plus a checksum, so /academy/verify can validate an ID without a backend.
 * TODO: replace with server-side certificate registry
 */
import { SITE } from "./site";

export type TrackId = "cef" | "bdl" | "ocw";
export type TrackCode = "CEF" | "BDL" | "OCW";

export type Question = {
  q: string;
  options: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  explain: string;
};

export type Track = {
  id: TrackId;
  code: TrackCode;
  title: string;
  tagline: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  minutes: number;
  xp: number;
  accent: string;
  learn: string[];
  questions: Question[];
};

export const PASS_MARK = 7;
export const QUESTION_SECONDS = 30;
export const XP_CORRECT = 100;
export const XP_STREAK = 50;
export const XP_FAST = 25;
export const FAST_SECONDS = 10;
export const STORAGE_KEY = "datarivo_academy_certs";
export const UPDATE_EVENT = "datarivo-academy-update";
export const OPEN_EVENT = "datarivo-academy-open";

export const TRACKS: Track[] = [
  {
    id: "cef",
    code: "CEF",
    title: "Cold Email Fundamentals",
    tagline: "Authentication, warm-up and the sending habits that keep you out of spam.",
    difficulty: "Beginner",
    minutes: 8,
    xp: 1650,
    accent: "#4a2cf5",
    learn: [
      "What SPF, DKIM and DMARC each do — and why alignment matters",
      "How to warm up new domains and mailboxes safely",
      "Per-inbox sending limits and how to scale horizontally",
      "Bounce and spam-complaint thresholds that protect reputation",
      "Why outbound runs on secondary domains",
    ],
    questions: [
      {
        q: "What does an SPF record actually tell a receiving mail server?",
        options: [
          "Which public key to use to check the message's signature",
          "Which servers and IP addresses are authorised to send mail for your domain",
          "What to do with mail that fails authentication",
          "Whether the message was encrypted in transit",
        ],
        answer: 1,
        explain:
          "SPF is a DNS TXT record listing the hosts allowed to send for a domain, checked against the envelope sender (Return-Path). Signatures are DKIM's job and failure policy is DMARC's.",
      },
      {
        q: "Where does a receiver find the key it uses to validate a DKIM signature?",
        options: [
          "In a hidden attachment added by your sending platform",
          "In the include: mechanism of your SPF record",
          "In a DNS TXT record at <selector>._domainkey.<your domain>",
          "In your DMARC aggregate reports",
        ],
        answer: 2,
        explain:
          "The DKIM-Signature header names a selector (s=) and signing domain (d=). The receiver fetches the public key from <selector>._domainkey.<domain> and verifies the signature over headers and body.",
      },
      {
        q: "Your DMARC record is \"v=DMARC1; p=none; rua=mailto:dmarc@yourdomain.com\". What does it do?",
        options: [
          "Monitors only: receivers take no policy action but send you aggregate reports",
          "Quarantines every message that fails DMARC",
          "Rejects every message that fails SPF",
          "Turns off SPF and DKIM checks for your domain",
        ],
        answer: 0,
        explain:
          "p=none is monitoring mode. Receivers apply no DMARC enforcement but send aggregate (rua) reports, so you can find every legitimate source before moving to quarantine or reject.",
      },
      {
        q: "A cold email passes SPF and DKIM, but both pass on your sending tool's domain — not the domain in your From: address. What's the DMARC result?",
        options: [
          "Pass — two passing checks are always enough",
          "Pass, because DKIM outranks SPF",
          "It depends on the subject line",
          "Fail — DMARC needs at least one passing check that aligns with the From: domain",
        ],
        answer: 3,
        explain:
          "DMARC requires identifier alignment: the SPF Return-Path domain or the DKIM d= domain must match the visible From: domain. Set up custom DKIM signing (and ideally a custom return path) on your own domain.",
      },
      {
        q: "Your SPF record now includes Google Workspace, two sending tools, a CRM and a helpdesk. What's the main technical risk?",
        options: [
          "SPF records can only list one provider",
          "Exceeding SPF's 10 DNS-lookup limit, which returns a permerror and fails SPF",
          "Receivers will publish your sending IPs",
          "Your DKIM keys will be revoked",
        ],
        answer: 1,
        explain:
          "RFC 7208 caps SPF evaluation at 10 DNS-querying mechanisms (include, a, mx, exists, redirect…). Going over returns permerror, which most receivers treat as a failure. Prune unused includes or move tools to subdomains.",
      },
      {
        q: "You've just registered a new domain and mailbox for outbound. What's the safest way to start?",
        options: [
          "Send your full 500-contact campaign on day one to build history fast",
          "Skip warm-up — SPF, DKIM and DMARC are enough",
          "Ramp gradually: start around 5–20 emails a day and increase over 2–4 weeks while watching placement",
          "Send only to a freshly purchased list for the first week",
        ],
        answer: 2,
        explain:
          "Mailbox providers extend trust to new domains slowly. A gradual ramp with real, engaged conversations builds reputation; authentication is necessary but doesn't replace sending history.",
      },
      {
        q: "You need to reach about 1,500 prospects a day. Which setup is the most deliverability-safe?",
        options: [
          "One mailbox on your main domain sending 1,500 a day",
          "Roughly 30–50 cold emails per mailbox per day, spread across many warmed mailboxes on secondary domains",
          "Three mailboxes sending 500 each",
          "One mailbox sending everything at midnight when filters are quieter",
        ],
        answer: 1,
        explain:
          "Per-mailbox volume is a strong reputation signal. Teams typically cap cold sends at a few dozen per inbox per day and scale horizontally with more warmed inboxes and domains.",
      },
      {
        q: "Halfway through a campaign your hard bounce rate hits 4%. What should you do?",
        options: [
          "Keep going — anything under 10% is normal",
          "Switch to a fresh domain and keep mailing the same list",
          "Add extra follow-ups to the bounced contacts",
          "Pause, re-verify the remaining list and remove invalid addresses — aim to stay under 2%",
        ],
        answer: 3,
        explain:
          "Hard bounces tell providers you're mailing people you don't know. Keep them under 2% (ideally under 1%); above that, stop and fix the data before your reputation drops.",
      },
      {
        q: "Under Google's and Yahoo's 2024 sender requirements, what user-reported spam rate should you stay below?",
        options: [
          "0.3% — and ideally under 0.1%",
          "3%",
          "5%",
          "There's no limit if your domain is authenticated",
        ],
        answer: 0,
        explain:
          "Google asks senders to keep the spam rate shown in Postmaster Tools below 0.3% and recommends under 0.1%. Bulk senders also need SPF, DKIM, DMARC and one-click unsubscribe.",
      },
      {
        q: "Why do most outbound teams send cold email from secondary domains (e.g. getacme.com) instead of acme.com?",
        options: [
          "Secondary domains bypass spam filters automatically",
          "It isolates reputation risk, so the primary domain used for invoices, support and team mail stays protected",
          "CAN-SPAM requires a separate domain for cold email",
          "Secondary domains don't need SPF or DKIM",
        ],
        answer: 1,
        explain:
          "Cold outreach carries more bounce and complaint risk. Running it on separate, fully authenticated domains that redirect to your site protects the domain your business depends on.",
      },
    ],
  },
  {
    id: "bdl",
    code: "BDL",
    title: "B2B Data & List Building",
    tagline: "ICPs, verification, enrichment, intent and the compliance basics.",
    difficulty: "Intermediate",
    minutes: 10,
    xp: 1650,
    accent: "#0ea5c6",
    learn: [
      "Turning your best customers into a sharp ICP and personas",
      "How email verification works — MX, SMTP and catch-all domains",
      "Enrichment, technographics and why data decays",
      "First-party vs third-party intent signals",
      "GDPR legitimate interests, CAN-SPAM and suppression lists",
    ],
    questions: [
      {
        q: "What's the difference between an Ideal Customer Profile (ICP) and a buyer persona?",
        options: [
          "An ICP describes the type of company that gets the most value (industry, size, tech, region); a persona describes the people inside it you sell to",
          "They're two names for the same thing",
          "ICPs are for B2C and personas are for B2B",
          "A persona is a list of email addresses",
        ],
        answer: 0,
        explain:
          "Build the ICP at the account level from your best-fit, highest-value customers, then map the personas — roles, seniority, pains — within those accounts.",
      },
      {
        q: "Your verifier flags 18% of a list as \"catch-all\". What does that mean?",
        options: [
          "Those addresses are definitely invalid",
          "Those addresses are guaranteed to be valid",
          "The domain accepts mail for any address, so SMTP checks can't confirm the specific mailbox exists",
          "Those contacts have already unsubscribed",
        ],
        answer: 2,
        explain:
          "Accept-all servers say yes to every address at the SMTP stage, so the result is 'unknown'. Treat them as risky: send in small batches, use extra signals, or hold them back from new domains.",
      },
      {
        q: "Roughly how quickly does B2B contact data go stale?",
        options: [
          "About 1–2% a year",
          "Around 20–30% a year, as people change jobs, titles and companies",
          "Around 70% every month",
          "It doesn't — work emails are permanent",
        ],
        answer: 1,
        explain:
          "Job changes, promotions, layoffs and company changes mean a large share of any B2B database decays each year. That's why lists should be re-verified right before sending.",
      },
      {
        q: "What is data enrichment?",
        options: [
          "Deleting duplicate CRM records",
          "Buying a brand-new list every quarter",
          "Encrypting contact data at rest",
          "Appending missing attributes — firmographics, technographics, titles, phone numbers — to records you already have",
        ],
        answer: 3,
        explain:
          "Enrichment fills in and refreshes fields on existing records (often from just a domain or email), so you can segment, route and personalise more accurately.",
      },
      {
        q: "Which of these is third-party intent data?",
        options: [
          "A prospect downloading an ebook from your website",
          "A spike in a company researching \"email deliverability tools\" across a network of B2B publisher sites",
          "A reply to your cold email",
          "A demo request logged in your CRM",
        ],
        answer: 1,
        explain:
          "First-party intent comes from your own properties (site, emails, product). Third-party intent is research behaviour observed elsewhere — publisher networks, review sites — aggregated at the account level.",
      },
      {
        q: "You sell an add-on for HubSpot. Which filter will sharpen your list the most?",
        options: [
          "Companies with \"marketing\" in their name",
          "Every company founded after 2015",
          "A technographic filter: companies whose tech stack includes HubSpot",
          "Companies with more than 10,000 employees",
        ],
        answer: 2,
        explain:
          "Technographics reveal the software a company runs. For integrations and add-ons, already using the host platform is the strongest fit signal you can filter on.",
      },
      {
        q: "In an email-verification waterfall, what does the MX record check confirm?",
        options: [
          "That the domain is configured to receive email",
          "That the person still works at the company",
          "That the person will open your email",
          "That the address is a personal Gmail account",
        ],
        answer: 0,
        explain:
          "MX records list a domain's mail servers; without them nothing can be delivered. Next come SMTP mailbox checks and catch-all detection.",
      },
      {
        q: "Under GDPR, which lawful basis do most B2B cold outreach programmes rely on?",
        options: [
          "Contractual necessity",
          "Vital interests",
          "Legitimate interests, backed by a documented balancing test and an easy opt-out",
          "None — business emails are outside GDPR",
        ],
        answer: 2,
        explain:
          "Legitimate interests (Art. 6(1)(f)) can cover relevant B2B outreach if you document an assessment, are transparent about your data source and honour objections. National ePrivacy rules (like PECR in the UK) add conditions.",
      },
      {
        q: "Which is required by the US CAN-SPAM Act for commercial email?",
        options: [
          "Prior opt-in consent from every recipient",
          "A valid physical postal address and a working opt-out honoured within 10 business days",
          "Double opt-in confirmation",
          "A maximum of three emails per prospect",
        ],
        answer: 1,
        explain:
          "CAN-SPAM is opt-out based: no prior consent is needed, but you need honest headers and subject lines, a postal address, a clear unsubscribe and opt-outs processed within 10 business days.",
      },
      {
        q: "A prospect replies \"please remove me\". What's the right way to handle their data?",
        options: [
          "Delete every trace of them so they can be re-imported later",
          "Ignore it — they're a business contact",
          "Move them into a different sequence",
          "Add them to a global suppression list across every tool, keeping only what's needed to honour it",
        ],
        answer: 3,
        explain:
          "Deleting outright risks re-importing them from the next list pull. A global suppression list (email and, if asked, domain) is how you reliably honour opt-outs and GDPR objections.",
      },
    ],
  },
  {
    id: "ocw",
    code: "OCW",
    title: "Outbound Copywriting",
    tagline: "Subject lines, personalisation, CTAs and follow-ups that get replies.",
    difficulty: "Intermediate",
    minutes: 9,
    xp: 1650,
    accent: "#7c5cff",
    learn: [
      "Subject lines that look like a real 1:1 email",
      "Personalisation that connects a trigger to the problem you solve",
      "Low-friction CTAs and concrete social proof",
      "Follow-up cadences that add value instead of 'bumping'",
      "Formatting and wording that keep you out of spam filters",
    ],
    questions: [
      {
        q: "Which subject line best fits cold-email best practice?",
        options: [
          "🔥 LIMITED OFFER: 50% off lead data!!!",
          "Re: our call",
          "hiring SDRs at Northwind",
          "Introducing the revolutionary, best-in-class data platform",
        ],
        answer: 2,
        explain:
          "Short, specific, lowercase subjects look like a normal 1:1 email. Hype and caps trigger filters, and a fake 'Re:' is deceptive — and a CAN-SPAM problem.",
      },
      {
        q: "Which opening line is the strongest personalisation?",
        options: [
          "Hope this email finds you well!",
          "Saw you're hiring 4 SDRs in Austin — usually means pipeline targets just went up.",
          "I noticed we both went to college.",
          "Hi {first_name}, I came across your profile.",
        ],
        answer: 1,
        explain:
          "Good personalisation is a relevant trigger that connects to the problem you solve. Pleasantries or irrelevant details signal a template.",
      },
      {
        q: "For a first-touch cold email, which call-to-action usually performs best?",
        options: [
          "Can you jump on a 45-minute demo Thursday at 2pm?",
          "Book straight into my calendar: [link]",
          "Please reply with your budget and timeline.",
          "Worth me sharing how we did this for a similar team?",
        ],
        answer: 3,
        explain:
          "Low-friction, interest-based CTAs ask for a tiny yes. Big time commitments and calendar links in email one feel presumptuous coming from a stranger.",
      },
      {
        q: "What makes a strong follow-up email?",
        options: [
          "\"Just bumping this to the top of your inbox.\"",
          "A short reply in the same thread that adds a new angle — a relevant case study, insight or question",
          "Resending the first email word-for-word",
          "Five follow-ups in the first 48 hours",
        ],
        answer: 1,
        explain:
          "Many replies come from follow-ups, but each touch should earn its place with new value. Spacing them a few business days apart avoids feeling spammy.",
      },
      {
        q: "What's a good target length for a first cold email?",
        options: [
          "Under roughly 100 words — readable on a phone in seconds",
          "400–600 words so every feature is covered",
          "Exactly one sentence, always",
          "A PDF attachment instead of body text",
        ],
        answer: 0,
        explain: "Short emails respect the reader's time and are easy to answer on mobile. Save the detail for the conversation.",
      },
      {
        q: "Which change most reduces spam-filter risk in a first-touch email?",
        options: [
          "Adding your logo and a designed HTML template",
          "Attaching a PDF brochure",
          "Plain text with no attachments or images and at most one link",
          "Putting the key offer in ALL CAPS",
        ],
        answer: 2,
        explain:
          "Heavy HTML, images, attachments, multiple links and shouty formatting look like a marketing blast. Plain, personal-looking text mimics normal 1:1 email.",
      },
      {
        q: "Which phrase is most likely to hurt both deliverability and credibility?",
        options: [
          "\"100% free, guaranteed results — act now!!!\"",
          "\"Noticed your team just launched in Germany.\"",
          "\"Open to a quick chat next week?\"",
          "\"Happy to send the case study over.\"",
        ],
        answer: 0,
        explain:
          "Classic spam language ('free', 'guaranteed', 'act now', stacked punctuation) is a weak signal on its own but adds up with other factors — and buyers read it as hype.",
      },
      {
        q: "You're A/B testing two subject lines. Which metric should decide the winner?",
        options: [
          "Open rate, because it's the fastest signal",
          "Reply rate (ideally positive replies), since opens are inflated by Apple Mail Privacy Protection and image blocking",
          "Total links clicked",
          "Whichever variant was sent first",
        ],
        answer: 1,
        explain:
          "Apple's Mail Privacy Protection pre-loads tracking pixels, so opens are unreliable. Test one variable at a time with enough volume and judge on replies and meetings.",
      },
      {
        q: "Which social-proof line is most persuasive?",
        options: [
          "We're the industry-leading, best-in-class provider.",
          "Thousands of companies love us.",
          "We work with lots of great brands.",
          "Helped Northwind, a 40-person logistics SaaS, cut bounce rate from 9% to 1.2% in six weeks.",
        ],
        answer: 3,
        explain:
          "Specific, relevant proof — a similar company, a concrete metric and a timeframe — is believable. Superlatives without evidence get ignored.",
      },
      {
        q: "Which sequence structure is most reasonable for cold outbound?",
        options: [
          "One email, then never again",
          "3–5 touches spaced a few business days apart, with widening gaps and a polite final 'close the loop' email",
          "A new email every day until they reply",
          "Ten emails on the same day from different inboxes",
        ],
        answer: 1,
        explain:
          "A short, spaced sequence gives busy buyers several chances to respond without harassment. A respectful breakup email often prompts a reply and keeps the door open.",
      },
    ],
  },
];

export const MASTER_BADGE = {
  title: "Outbound Master",
  tagline: "Earn all three certificates",
};

export function getTrack(id: string): Track | undefined {
  return TRACKS.find((t) => t.id === id);
}

export function getTrackByCode(code: string): Track | undefined {
  return TRACKS.find((t) => t.code === code.toUpperCase());
}

export type Rank = "Rookie" | "Pro" | "Expert";

export function rankFor(score: number): Rank | null {
  if (score >= 10) return "Expert";
  if (score >= 8) return "Pro";
  if (score >= PASS_MARK) return "Rookie";
  return null;
}

/* ------------------------------------------------------------------ */
/* Certificate IDs                                                     */
/* Format: DRV-<TRACK>-<DDDS>-<HHHH>-<CC>                              */
/*   DDD  = issue day (days since 2024-01-01, base32, 3 chars)         */
/*   S    = score out of 10 (base32 digit)                             */
/*   HHHH = 20 bits of a hash of name + track + timestamp (uniqueness) */
/*   CC   = 10-bit checksum over track + DDDS + HHHH                   */
/* ------------------------------------------------------------------ */

/** Base32 alphabet without ambiguous characters (no 0/O, 1/I). */
export const B32 = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
const EPOCH_UTC = Date.UTC(2024, 0, 1);
const DAY_MS = 86_400_000;

export function fnv1a(str: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

function toB32(n: number, len: number): string {
  let out = "";
  for (let i = 0; i < len; i++) {
    out = B32[n % 32] + out;
    n = Math.floor(n / 32);
  }
  return out;
}

function fromB32(s: string): number {
  let n = 0;
  for (const ch of s) {
    const v = B32.indexOf(ch);
    if (v < 0) return NaN;
    n = n * 32 + v;
  }
  return n;
}

function checksum(code: string, g1: string, g2: string): string {
  return toB32(fnv1a(`DRV|${code}|${g1}|${g2}`) % 1024, 2);
}

/** Days since 2024-01-01 for the user's local calendar date. */
export function issueDay(d: Date): number {
  return Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - EPOCH_UTC) / DAY_MS);
}

export function makeCertId(track: Track, name: string, score: number, timestamp: number): string {
  const day = Math.max(0, issueDay(new Date(timestamp)));
  const g1 = toB32(day, 3) + toB32(Math.min(Math.max(score, 0), 31), 1);
  const g2 = toB32(fnv1a(`${name.trim().toLowerCase()}|${track.code}|${timestamp}`) & 0xfffff, 4);
  return `DRV-${track.code}-${g1}-${g2}-${checksum(track.code, g1, g2)}`;
}

export type ParsedCert =
  | { valid: true; id: string; track: Track; issued: Date; issuedLabel: string; score: number }
  | { valid: false; id: string; reason: string };

/** Normalise user input ("drv cef 2a4b…") to the canonical dashed format. */
export function normaliseCertId(raw: string): string {
  const s = raw.toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (s.length === 16 && s.startsWith("DRV")) {
    return `${s.slice(0, 3)}-${s.slice(3, 6)}-${s.slice(6, 10)}-${s.slice(10, 14)}-${s.slice(14, 16)}`;
  }
  return raw.trim().toUpperCase();
}

export function parseCertId(raw: string): ParsedCert {
  // TODO: replace with server-side certificate registry
  const id = normaliseCertId(raw);
  const m = /^DRV-([A-Z]{3})-([2-9A-Z]{4})-([2-9A-Z]{4})-([2-9A-Z]{2})$/.exec(id);
  if (!m) return { valid: false, id, reason: "That doesn't look like a Datarivo certificate ID." };
  const [, code, g1, g2, cc] = m;
  const track = getTrackByCode(code);
  if (!track) return { valid: false, id, reason: "Unknown course code." };
  if (![...g1, ...g2, ...cc].every((c) => B32.includes(c))) return { valid: false, id, reason: "The ID contains invalid characters." };
  if (checksum(code, g1, g2) !== cc) return { valid: false, id, reason: "Checksum mismatch — the ID may have been mistyped or altered." };
  const day = fromB32(g1.slice(0, 3));
  const score = fromB32(g1.slice(3));
  const issued = new Date(EPOCH_UTC + day * DAY_MS);
  if (score < PASS_MARK || score > 10 || issued.getTime() > Date.now() + DAY_MS) {
    return { valid: false, id, reason: "The ID doesn't decode to a valid certificate." };
  }
  return {
    valid: true,
    id,
    track,
    issued,
    issuedLabel: issued.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }),
    score,
  };
}

export function verifyUrl(id: string): string {
  return `${SITE.url}/academy/verify?id=${encodeURIComponent(id)}`;
}

export function verifyUrlDisplay(id: string): string {
  return `${SITE.url.replace(/^https?:\/\//, "")}/academy/verify?id=${id}`;
}

/* ------------------------------------------------------------------ */
/* Local storage                                                       */
/* ------------------------------------------------------------------ */

export type EarnedCert = {
  id: string;
  track: TrackId;
  name: string;
  email?: string;
  company?: string;
  score: number;
  total: number;
  xp: number;
  rank: Rank;
  issuedAt: number;
  issuedLabel: string;
};

export function loadCerts(): EarnedCert[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(parsed) ? (parsed as EarnedCert[]).filter((c) => c && typeof c.id === "string") : [];
  } catch {
    return [];
  }
}

export function saveCert(cert: EarnedCert) {
  if (typeof window === "undefined") return;
  const all = loadCerts().filter((c) => c.id !== cert.id);
  all.push(cert);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } catch {
    /* storage full / disabled — certificate still shown for this session */
  }
  window.dispatchEvent(new Event(UPDATE_EVENT));
}

/** Best certificate per track (highest score, then most recent). */
export function bestByTrack(certs: EarnedCert[]): Partial<Record<TrackId, EarnedCert>> {
  const out: Partial<Record<TrackId, EarnedCert>> = {};
  for (const c of certs) {
    const cur = out[c.track];
    if (!cur || c.score > cur.score || (c.score === cur.score && c.issuedAt > cur.issuedAt)) out[c.track] = c;
  }
  return out;
}

export function formatIssueDate(ts: number): string {
  return new Date(ts).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}
