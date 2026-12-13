"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AtSign,
  Check,
  Download,
  Info,
  ListChecks,
  Loader2,
  MailCheck,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  ShieldX,
  TriangleAlert,
  X,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Reference data                                                      */
/* ------------------------------------------------------------------ */

const DISPOSABLE = new Set([
  "mailinator.com", "guerrillamail.com", "guerrillamail.net", "guerrillamailblock.com", "sharklasers.com",
  "10minutemail.com", "10minutemail.net", "tempmail.com", "temp-mail.org", "temp-mail.io", "tempmailo.com",
  "throwawaymail.com", "yopmail.com", "yopmail.net", "getnada.com", "nada.email", "trashmail.com",
  "trashmail.de", "maildrop.cc", "dispostable.com", "fakeinbox.com", "mailnesia.com", "mintemail.com",
  "mohmal.com", "emailondeck.com", "spamgourmet.com", "mytemp.email", "tempinbox.com", "burnermail.io",
  "mailcatch.com", "spambox.us", "getairmail.com", "inboxkitten.com", "moakt.com", "tempr.email",
  "discard.email", "mailpoof.com", "33mail.com", "harakirimail.com", "1secmail.com", "emailfake.com",
  "tmail.ws", "byom.de",
]);

const FREE = new Set([
  "gmail.com", "googlemail.com", "outlook.com", "hotmail.com", "hotmail.co.uk", "live.com", "msn.com",
  "yahoo.com", "yahoo.co.uk", "yahoo.co.in", "ymail.com", "rocketmail.com", "icloud.com", "me.com",
  "mac.com", "aol.com", "proton.me", "protonmail.com", "pm.me", "zoho.com", "zohomail.com", "gmx.com",
  "gmx.de", "gmx.net", "mail.com", "yandex.com", "yandex.ru", "tutanota.com", "tuta.io", "fastmail.com",
  "hey.com", "rediffmail.com", "qq.com", "163.com", "web.de",
]);

const ROLE = new Set([
  "info", "sales", "admin", "administrator", "support", "help", "contact", "hello", "hi", "office",
  "team", "marketing", "billing", "accounts", "accounting", "finance", "hr", "jobs", "careers", "recruiting",
  "press", "media", "pr", "noreply", "no-reply", "donotreply", "webmaster", "postmaster", "hostmaster",
  "abuse", "security", "privacy", "legal", "compliance", "enquiries", "inquiries", "orders", "service",
  "customerservice", "feedback", "newsletter", "partners", "ops", "it", "dev", "all", "everyone",
]);

const TYPOS: Record<string, string> = {
  "gmial.com": "gmail.com", "gmal.com": "gmail.com", "gmai.com": "gmail.com", "gamil.com": "gmail.com",
  "gnail.com": "gmail.com", "gmaill.com": "gmail.com", "gmail.co": "gmail.com", "gmail.con": "gmail.com",
  "gmail.cm": "gmail.com", "gmail.om": "gmail.com", "gmali.com": "gmail.com", "gmeil.com": "gmail.com",
  "hotmial.com": "hotmail.com", "hotmal.com": "hotmail.com", "hotmai.com": "hotmail.com", "hotmail.co": "hotmail.com",
  "hotmail.con": "hotmail.com", "homail.com": "hotmail.com", "outlok.com": "outlook.com", "outllook.com": "outlook.com",
  "outlook.co": "outlook.com", "outlook.con": "outlook.com", "otlook.com": "outlook.com", "yahooo.com": "yahoo.com",
  "yaho.com": "yahoo.com", "yahoo.con": "yahoo.com", "yhoo.com": "yahoo.com", "yahho.com": "yahoo.com",
  "iclod.com": "icloud.com", "icloud.co": "icloud.com", "icoud.com": "icloud.com", "icluod.com": "icloud.com",
  "protonmail.co": "protonmail.com", "protonmal.com": "protonmail.com", "aol.co": "aol.com", "aoll.com": "aol.com",
};

const POPULAR = ["gmail.com", "outlook.com", "hotmail.com", "yahoo.com", "icloud.com", "aol.com", "protonmail.com"];

const STEPS = [
  "Checking RFC syntax",
  "Resolving MX records (live DNS)",
  "Screening disposable domains",
  "Detecting role-based mailbox",
  "Checking free provider & typos",
  "SMTP mailbox handshake (simulated)",
];

/* ------------------------------------------------------------------ */
/* Logic                                                               */
/* ------------------------------------------------------------------ */

type Status = "pass" | "warn" | "fail" | "info";
type Verdict = "Valid" | "Risky" | "Invalid";
type Check = { label: string; status: Status; detail: string };
type Result = { email: string; verdict: Verdict; score: number; checks: Check[]; reasons: string[]; suggestion?: string };
type MxLookup = { state: "ok" | "none" | "nxdomain" | "servfail" | "error"; hosts: string[] };

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function editDistance(a: string, b: string) {
  const dp: number[] = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = dp[j];
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = tmp;
    }
  }
  return dp[b.length];
}

function checkSyntax(email: string): string | null {
  if (email.length > 254) return "Address is longer than 254 characters";
  const at = email.lastIndexOf("@");
  if (at < 1 || email.indexOf("@") !== at) return "Address must contain exactly one @";
  const local = email.slice(0, at);
  const domain = email.slice(at + 1);
  if (local.length > 64) return "Local part is longer than 64 characters";
  if (!/^[A-Za-z0-9!#$%&'*+/=?^_`{|}~.-]+$/.test(local)) return "Local part contains invalid characters";
  if (local.startsWith(".") || local.endsWith(".") || local.includes("..")) return "Misplaced dot in local part";
  if (!/^(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}$/.test(domain)) return "Domain is not valid";
  return null;
}

function suggestDomain(domain: string): string | undefined {
  if (TYPOS[domain]) return TYPOS[domain];
  if (FREE.has(domain)) return undefined;
  const tld = domain.match(/\.(con|cmo|comm|vom|xom|cpm)$/);
  if (tld) return domain.replace(/\.(con|cmo|comm|vom|xom|cpm)$/, ".com");
  for (const p of POPULAR) {
    const d = editDistance(domain, p);
    if (d > 0 && d <= 1) return p;
  }
  return undefined;
}

async function lookupMx(domain: string): Promise<MxLookup> {
  try {
    const res = await fetch(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(domain)}&type=MX`, {
      headers: { accept: "application/dns-json" },
    });
    if (!res.ok) return { state: "error", hosts: [] };
    const json = (await res.json()) as { Status: number; Answer?: { type: number; data: string }[] };
    if (json.Status === 3) return { state: "nxdomain", hosts: [] };
    if (json.Status === 2) return { state: "servfail", hosts: [] };
    if (json.Status !== 0) return { state: "error", hosts: [] };
    const hosts = (json.Answer ?? [])
      .filter((a) => a.type === 15)
      .map((a) => a.data.split(" ").slice(1).join(" ").replace(/\.$/, ""))
      .filter((h) => h && h !== ".");
    return { state: hosts.length ? "ok" : "none", hosts };
  } catch {
    return { state: "error", hosts: [] };
  }
}

async function verifyEmail(raw: string, cache: Map<string, Promise<MxLookup>>): Promise<Result> {
  const email = raw.trim().toLowerCase();
  const syntaxErr = checkSyntax(email);
  if (syntaxErr) {
    return {
      email,
      verdict: "Invalid",
      score: 0,
      reasons: [syntaxErr],
      checks: [
        { label: "Syntax", status: "fail", detail: syntaxErr },
        ...["MX records", "Disposable domain", "Role-based", "Free provider", "Typo check", "Mailbox (simulated)"].map(
          (label) => ({ label, status: "info" as Status, detail: "Skipped — syntax failed" }),
        ),
      ],
    };
  }

  const [local, domain] = email.split("@");
  if (!cache.has(domain)) cache.set(domain, lookupMx(domain));
  const mx = await cache.get(domain)!;

  let score = 100;
  let hard = false;
  const reasons: string[] = [];
  const checks: Check[] = [{ label: "Syntax", status: "pass", detail: "Well-formed address" }];

  // MX
  if (mx.state === "ok") {
    checks.push({ label: "MX records", status: "pass", detail: `${mx.hosts.length.toLocaleString("en-US")} found · ${mx.hosts[0]}` });
  } else if (mx.state === "servfail") {
    score -= 40;
    reasons.push("Domain's DNS servers are unreachable (SERVFAIL) — mail is unlikely to be delivered");
    checks.push({ label: "MX records", status: "warn", detail: "SERVFAIL — authoritative DNS not responding" });
  } else if (mx.state === "error") {
    score -= 15;
    reasons.push("DNS lookup unavailable — MX could not be confirmed");
    checks.push({ label: "MX records", status: "warn", detail: "Lookup failed (network or DNS resolver blocked)" });
  } else {
    hard = true;
    score -= 85;
    const msg = mx.state === "nxdomain" ? "Domain does not exist (NXDOMAIN)" : "Domain has no MX records";
    reasons.push(msg);
    checks.push({ label: "MX records", status: "fail", detail: msg });
  }

  // Disposable
  const disposable = DISPOSABLE.has(domain);
  if (disposable) {
    hard = true;
    score -= 70;
    reasons.push("Disposable / temporary inbox provider");
  }
  checks.push({ label: "Disposable domain", status: disposable ? "fail" : "pass", detail: disposable ? "Known throwaway provider" : "Not on disposable list" });

  // Role
  const role = ROLE.has(local.split("+")[0]);
  if (role) {
    score -= 25;
    reasons.push(`Role-based address (${local}@) — usually a shared inbox`);
  }
  checks.push({ label: "Role-based", status: role ? "warn" : "pass", detail: role ? "Shared/team mailbox" : "Looks like a person" });

  // Free
  const free = FREE.has(domain);
  if (free) {
    score -= 5;
    reasons.push("Free webmail address, not a company domain");
  }
  checks.push({ label: "Free provider", status: free ? "info" : "pass", detail: free ? "Consumer webmail" : "Business domain" });

  // Typo
  const suggestion = suggestDomain(domain);
  if (suggestion) {
    score -= 35;
    reasons.push(`Possible typo — did you mean ${local}@${suggestion}?`);
  }
  checks.push({ label: "Typo check", status: suggestion ? "warn" : "pass", detail: suggestion ? `Did you mean ${suggestion}?` : "No common typos detected" });

  // Simulated SMTP
  if (mx.state === "ok" && !disposable) {
    const catchAll = !free && hash(domain) % 100 < 22;
    const missing = hash(email) % 100 < 7;
    if (missing) {
      hard = true;
      score -= 80;
      reasons.push("Mailbox not found (simulated SMTP 550)");
      checks.push({ label: "Mailbox (simulated)", status: "fail", detail: "550 — user unknown" });
    } else if (catchAll) {
      score -= 30;
      reasons.push("Domain is catch-all — accepts any address (simulated)");
      checks.push({ label: "Mailbox (simulated)", status: "warn", detail: "Accept-all server, mailbox unconfirmable" });
    } else {
      checks.push({ label: "Mailbox (simulated)", status: "pass", detail: "250 — recipient accepted" });
    }
  } else {
    checks.push({ label: "Mailbox (simulated)", status: "info", detail: "Skipped" });
  }

  score = Math.max(0, Math.min(100, score));
  let verdict: Verdict;
  if (hard) {
    verdict = "Invalid";
    score = Math.min(score, 20);
  } else verdict = score >= 80 ? "Valid" : "Risky";
  if (!reasons.length) reasons.push("All checks passed");
  return { email, verdict, score, checks, reasons, suggestion: suggestion ? `${local}@${suggestion}` : undefined };
}

function csvCell(v: string | number) {
  const s = String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

function downloadCsv(rows: Result[]) {
  const header = ["email", "verdict", "score", "reasons", ...rows[0].checks.map((c) => c.label)];
  const lines = rows.map((r) =>
    [r.email, r.verdict, r.score, r.reasons.join("; "), ...r.checks.map((c) => `${c.status}: ${c.detail}`)].map(csvCell).join(","),
  );
  const blob = new Blob([[header.map(csvCell).join(","), ...lines].join("\n")], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "datarivo-email-verification.csv";
  a.click();
  URL.revokeObjectURL(url);
}

/* ------------------------------------------------------------------ */
/* UI                                                                  */
/* ------------------------------------------------------------------ */

const verdictStyle: Record<Verdict, { chip: string; ring: string; bar: string; Icon: typeof ShieldCheck }> = {
  Valid: { chip: "bg-emerald-50 text-emerald-700 ring-emerald-200", ring: "ring-emerald-200", bar: "bg-emerald-500", Icon: ShieldCheck },
  Risky: { chip: "bg-amber-50 text-amber-700 ring-amber-200", ring: "ring-amber-200", bar: "bg-amber-500", Icon: ShieldAlert },
  Invalid: { chip: "bg-rose-50 text-rose-700 ring-rose-200", ring: "ring-rose-200", bar: "bg-rose-500", Icon: ShieldX },
};

function StatusIcon({ s }: { s: Status }) {
  if (s === "pass") return <span className="grid h-6 w-6 place-items-center rounded-full bg-emerald-100 text-emerald-600"><Check className="h-3.5 w-3.5" /></span>;
  if (s === "warn") return <span className="grid h-6 w-6 place-items-center rounded-full bg-amber-100 text-amber-600"><TriangleAlert className="h-3.5 w-3.5" /></span>;
  if (s === "fail") return <span className="grid h-6 w-6 place-items-center rounded-full bg-rose-100 text-rose-600"><X className="h-3.5 w-3.5" /></span>;
  return <span className="grid h-6 w-6 place-items-center rounded-full bg-mist text-muted"><Info className="h-3.5 w-3.5" /></span>;
}

function VerdictChip({ v }: { v: Verdict }) {
  const st = verdictStyle[v];
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${st.chip}`}><st.Icon className="h-3.5 w-3.5" />{v}</span>;
}

const inputCls =
  "h-12 w-full rounded-xl border border-line bg-white px-4 text-sm text-ink outline-none focus:border-brand focus:ring-4 focus:ring-brand/10";
const btnCls =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition hover:bg-[#3f22e6] disabled:cursor-not-allowed disabled:opacity-60";

export function EmailVerifier() {
  const [tab, setTab] = useState<"single" | "bulk">("single");
  const cache = useRef(new Map<string, Promise<MxLookup>>());

  return (
    <div className="rounded-[2rem] bg-white p-6 shadow-[0_40px_100px_-40px_rgba(74,44,245,0.45)] ring-1 ring-black/5 sm:p-8">
      <div className="mb-6 inline-flex rounded-full bg-mist p-1 ring-1 ring-line">
        {([
          ["single", "Single email", AtSign],
          ["bulk", "Bulk (paste up to 25)", ListChecks],
        ] as const).map(([k, label, Icon]) => (
          <button
            key={k}
            type="button"
            onClick={() => setTab(k)}
            className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${tab === k ? "text-white" : "text-muted hover:text-ink"}`}
          >
            {tab === k && <motion.span layoutId="ev-tab" className="absolute inset-0 rounded-full bg-brand" />}
            <Icon className="relative h-4 w-4" />
            <span className="relative">{label}</span>
          </button>
        ))}
      </div>
      {tab === "single" ? <Single cache={cache.current} /> : <Bulk cache={cache.current} />}
      <p className="mt-6 flex items-start gap-2 text-xs text-muted">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        Syntax, MX (live DNS-over-HTTPS via Cloudflare), disposable, role and typo checks run for real in your browser. SMTP mailbox check
        simulated in demo — the mailbox / catch-all result is deterministic sample data, not a live handshake.
      </p>
    </div>
  );
}

function Single({ cache }: { cache: Map<string, Promise<MxLookup>> }) {
  const [email, setEmail] = useState("");
  const [step, setStep] = useState(-1);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  async function run(value: string) {
    if (!value.trim() || running) return;
    setRunning(true);
    setResult(null);
    const pending = verifyEmail(value, cache);
    for (let i = 0; i < STEPS.length; i++) {
      setStep(i);
      await sleep(360);
    }
    const r = await pending;
    setStep(STEPS.length);
    setResult(r);
    setRunning(false);
  }

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          run(email);
        }}
        className="flex flex-col gap-3 sm:flex-row"
      >
        <input
          type="text"
          inputMode="email"
          autoComplete="off"
          spellCheck={false}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="e.g. jane.doe@company.com"
          aria-label="Email address to verify"
          className={inputCls}
        />
        <button type="submit" disabled={running || !email.trim()} className={btnCls}>
          {running ? <Loader2 className="h-4 w-4 animate-spin" /> : <MailCheck className="h-4 w-4" />}
          {running ? "Verifying…" : "Verify email"}
        </button>
      </form>

      <AnimatePresence mode="wait">
        {step >= 0 && !result && (
          <motion.ol key="steps" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-6 grid gap-2 sm:grid-cols-2">
            {STEPS.map((s, i) => {
              const done = i < step;
              const active = i === step;
              return (
                <li key={s} className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm ring-1 transition ${active ? "bg-brand-soft text-ink ring-brand/20" : done ? "bg-white text-ink ring-line" : "bg-mist text-muted ring-line"}`}>
                  {done ? (
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-brand text-white"><Check className="h-3.5 w-3.5" /></span>
                  ) : active ? (
                    <Loader2 className="h-6 w-6 animate-spin text-brand" />
                  ) : (
                    <span className="h-6 w-6 rounded-full border-2 border-line" />
                  )}
                  {s}
                </li>
              );
            })}
          </motion.ol>
        )}
        {result && (
          <motion.div key="result" initial={{ opacity: 0, y: 12, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} className={`mt-6 rounded-3xl bg-white p-6 ring-2 ${verdictStyle[result.verdict].ring}`}>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="truncate font-mono text-sm text-muted">{result.email}</p>
                <div className="mt-2 flex items-center gap-3">
                  <p className="font-display text-3xl font-extrabold text-ink">{result.verdict}</p>
                  <VerdictChip v={result.verdict} />
                </div>
              </div>
              <div className="text-right">
                <p className="font-display text-4xl font-extrabold text-ink">{result.score.toLocaleString("en-US")}<span className="text-lg text-muted">/100</span></p>
                <p className="text-xs uppercase tracking-wider text-muted">Deliverability score</p>
              </div>
            </div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-mist">
              <motion.div initial={{ width: 0 }} animate={{ width: `${result.score}%` }} transition={{ duration: 0.8, ease: "easeOut" }} className={`h-full rounded-full ${verdictStyle[result.verdict].bar}`} />
            </div>

            {result.suggestion && (
              <button
                type="button"
                onClick={() => {
                  setEmail(result.suggestion!);
                  run(result.suggestion!);
                }}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-800 ring-1 ring-amber-200 hover:bg-amber-100"
              >
                <RotateCcw className="h-4 w-4" /> Did you mean {result.suggestion}? Verify that instead
              </button>
            )}

            <div className="mt-6 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
              <ul className="divide-y divide-line rounded-2xl ring-1 ring-line">
                {result.checks.map((c) => (
                  <li key={c.label} className="flex items-center gap-3 px-4 py-3">
                    <StatusIcon s={c.status} />
                    <span className="w-40 shrink-0 text-sm font-semibold text-ink">{c.label}</span>
                    <span className="min-w-0 text-sm text-muted">{c.detail}</span>
                  </li>
                ))}
              </ul>
              <div className="rounded-2xl bg-mist p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">Why this verdict</p>
                <ul className="mt-3 space-y-2">
                  {result.reasons.map((r) => (
                    <li key={r} className="flex gap-2 text-sm text-ink"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />{r}</li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Bulk({ cache }: { cache: Map<string, Promise<MxLookup>> }) {
  const [text, setText] = useState("");
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(0);
  const [results, setResults] = useState<Result[]>([]);

  const all = Array.from(new Set(text.split(/[\s,;]+/).map((s) => s.trim()).filter(Boolean)));
  const list = all.slice(0, 25);

  async function run() {
    if (!list.length || running) return;
    setRunning(true);
    setResults([]);
    setDone(0);
    const out = await Promise.all(
      list.map(async (e) => {
        const r = await verifyEmail(e, cache);
        setDone((d) => d + 1);
        return r;
      }),
    );
    await sleep(300);
    setResults(out);
    setRunning(false);
  }

  const counts = { Valid: 0, Risky: 0, Invalid: 0 } as Record<Verdict, number>;
  results.forEach((r) => (counts[r.verdict] += 1));

  return (
    <div>
      <textarea
        rows={7}
        value={text}
        onChange={(e) => setText(e.target.value)}
        spellCheck={false}
        placeholder={"One email per line (or comma separated)\njane.doe@company.com\nsales@acme.io\nmark@gmial.com"}
        aria-label="Emails to verify"
        className="w-full rounded-xl border border-line bg-white px-4 py-3 font-mono text-sm text-ink outline-none focus:border-brand focus:ring-4 focus:ring-brand/10"
      />
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted">
          {list.length.toLocaleString("en-US")} / 25 addresses
          {all.length > 25 && <span className="ml-2 text-amber-700">· only the first 25 will be checked</span>}
        </p>
        <button type="button" onClick={run} disabled={running || !list.length} className={btnCls}>
          {running ? <Loader2 className="h-4 w-4 animate-spin" /> : <ListChecks className="h-4 w-4" />}
          {running ? `Verifying ${done.toLocaleString("en-US")} of ${list.length.toLocaleString("en-US")}…` : "Verify list"}
        </button>
      </div>

      {running && (
        <div className="mt-5 h-2 overflow-hidden rounded-full bg-mist">
          <motion.div animate={{ width: `${list.length ? (done / list.length) * 100 : 0}%` }} className="h-full rounded-full bg-brand" />
        </div>
      )}

      {results.length > 0 && !running && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-3">
              {(["Valid", "Risky", "Invalid"] as Verdict[]).map((v) => (
                <div key={v} className={`rounded-2xl px-4 py-2 ring-1 ${verdictStyle[v].chip}`}>
                  <span className="font-display text-xl font-extrabold">{counts[v].toLocaleString("en-US")}</span>
                  <span className="ml-2 text-sm font-semibold">{v}</span>
                </div>
              ))}
            </div>
            <button type="button" onClick={() => downloadCsv(results)} className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-white hover:bg-ink-3">
              <Download className="h-4 w-4" /> Download CSV
            </button>
          </div>
          <div className="mt-4 overflow-x-auto rounded-2xl ring-1 ring-line">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-mist text-xs uppercase tracking-wider text-muted">
                <tr>
                  <th className="px-4 py-3 font-semibold">Email</th>
                  <th className="px-4 py-3 font-semibold">Verdict</th>
                  <th className="px-4 py-3 font-semibold">Score</th>
                  <th className="px-4 py-3 font-semibold">Main reason</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {results.map((r) => (
                  <tr key={r.email}>
                    <td className="px-4 py-3 font-mono text-xs text-ink">{r.email}</td>
                    <td className="px-4 py-3"><VerdictChip v={r.verdict} /></td>
                    <td className="px-4 py-3 font-semibold text-ink">{r.score.toLocaleString("en-US")}</td>
                    <td className="px-4 py-3 text-muted">{r.reasons[0]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}
    </div>
  );
}
