"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { AlertCircle, Check, Info, Loader2, Search, Server, TriangleAlert, X } from "lucide-react";

type Status = "pass" | "warn" | "fail";
type DohAnswer = { name: string; type: number; TTL: number; data: string };
type DohResponse = { Status: number; Answer?: DohAnswer[] };
type MxRow = { priority: number; host: string; ttl: number };
type Finding = { status: Status; title: string; detail: string; record?: string };
type Report = {
  domain: string;
  mx: MxRow[];
  provider: string | null;
  mxFinding: Finding;
  spf: Finding;
  dmarc: Finding;
  score: number;
  summary: string;
};

const PROVIDERS: [RegExp, string][] = [
  [/(google\.com|googlemail\.com)$/, "Google Workspace"],
  [/(protection\.outlook\.com|outlook\.com|hotmail\.com)$/, "Microsoft 365"],
  [/zoho\.(com|eu|in|com\.au|jp)$/, "Zoho Mail"],
  [/mimecast\.(com|co\.za)$/, "Mimecast"],
  [/(pphosted\.com|ppe-hosted\.com)$/, "Proofpoint"],
  [/messagelabs\.com$/, "Broadcom (Symantec) Email Security"],
  [/barracudanetworks\.com$/, "Barracuda"],
  [/(iphmx\.com|ces\.cisco\.com)$/, "Cisco Secure Email"],
  [/trendmicro\.(com|eu)$/, "Trend Micro Email Security"],
  [/secureserver\.net$/, "GoDaddy Email"],
  [/(protonmail\.ch|proton\.me)$/, "Proton Mail"],
  [/icloud\.com$/, "Apple iCloud Mail"],
  [/yahoodns\.net$/, "Yahoo Mail"],
  [/amazonaws\.com$/, "Amazon SES / WorkMail"],
  [/mailgun\.org$/, "Mailgun"],
  [/sendgrid\.net$/, "SendGrid"],
  [/titan\.email$/, "Titan Email"],
  [/registrar-servers\.com$/, "Namecheap Private Email"],
  [/(fastmail\.com|messagingengine\.com)$/, "Fastmail"],
  [/mx\.cloudflare\.net$/, "Cloudflare Email Routing"],
  [/(ionos\.(com|de|co\.uk)|1and1\.)/, "IONOS"],
  [/ovh\.net$/, "OVHcloud"],
  [/yandex\.(net|ru)$/, "Yandex 360"],
  [/hostinger\.com$/, "Hostinger Email"],
  [/improvmx\.com$/, "ImprovMX"],
  [/forwardemail\.net$/, "Forward Email"],
];

async function doh(name: string, type: "MX" | "TXT"): Promise<DohResponse> {
  const res = await fetch(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(name)}&type=${type}`, {
    headers: { accept: "application/dns-json" },
  });
  if (!res.ok) throw new Error(`DNS resolver returned HTTP ${res.status}`);
  return (await res.json()) as DohResponse;
}

function txtValues(r: DohResponse) {
  return (r.Answer ?? [])
    .filter((a) => a.type === 16)
    .map((a) => a.data.replace(/^"|"$/g, "").replace(/"\s*"/g, "").replace(/\\"/g, '"'));
}

function cleanDomain(s: string) {
  return s
    .trim()
    .toLowerCase()
    .replace(/^[a-z]+:\/\//, "")
    .replace(/^www\./, "")
    .replace(/[/?#:].*$/, "")
    .replace(/^.*@/, "")
    .replace(/\.$/, "");
}

function evalSpf(txt: string[]): Finding {
  const recs = txt.filter((t) => /^v=spf1(\s|$)/i.test(t));
  if (recs.length === 0) return { status: "fail", title: "No SPF record", detail: "Receivers can't tell which servers may send for this domain. Publish a TXT record starting with v=spf1." };
  if (recs.length > 1) return { status: "fail", title: "Multiple SPF records", detail: "More than one v=spf1 record causes a PermError — merge them into a single record.", record: recs.join("\n") };
  const rec = recs[0];
  const lookups = (rec.match(/\b(include:|a\b|a:|mx\b|mx:|ptr|exists:|redirect=)/gi) ?? []).length;
  const all = rec.match(/([-~?+]?)all\s*$/i);
  const lookupNote = lookups > 10 ? ` Uses ~${lookups.toLocaleString("en-US")} DNS lookups (limit is 10).` : "";
  if (/redirect=/i.test(rec) && !all) return { status: lookups > 10 ? "warn" : "pass", title: "SPF delegated via redirect", detail: `Policy is inherited from the redirect target.${lookupNote}`, record: rec };
  if (!all) return { status: "warn", title: "SPF has no “all” mechanism", detail: `Unlisted senders get a neutral result. End the record with ~all or -all.${lookupNote}`, record: rec };
  const q = all[1] || "+";
  if (q === "+") return { status: "fail", title: "SPF allows any sender (+all)", detail: "+all authorises the entire internet to send as this domain. Replace it with ~all or -all.", record: rec };
  if (q === "?") return { status: "warn", title: "SPF is neutral (?all)", detail: `?all gives no protection against spoofing. Move to ~all or -all.${lookupNote}`, record: rec };
  if (lookups > 10) return { status: "warn", title: "SPF exceeds lookup limit", detail: `Valid policy (${q}all) but${lookupNote.toLowerCase()} Flatten or trim includes.`, record: rec };
  return { status: "pass", title: q === "-" ? "SPF hard-fail policy (-all)" : "SPF soft-fail policy (~all)", detail: q === "-" ? "Unauthorised senders are rejected." : "Unauthorised senders are flagged; pair with DMARC enforcement.", record: rec };
}

function evalDmarc(txt: string[]): Finding {
  const recs = txt.filter((t) => /^v=DMARC1/i.test(t));
  if (recs.length === 0) return { status: "fail", title: "No DMARC record", detail: "Without DMARC, receivers have no policy for spoofed mail and you get no reports. Gmail and Yahoo now require it for bulk senders." };
  if (recs.length > 1) return { status: "fail", title: "Multiple DMARC records", detail: "Receivers ignore DMARC when more than one record exists. Keep exactly one.", record: recs.join("\n") };
  const rec = recs[0];
  const tags: Record<string, string> = {};
  rec.split(";").forEach((p) => {
    const [k, ...v] = p.split("=");
    if (k && v.length) tags[k.trim().toLowerCase()] = v.join("=").trim();
  });
  const p = (tags.p ?? "").toLowerCase();
  const pct = tags.pct ? Number(tags.pct) : 100;
  const rua = tags.rua ? "" : " No rua= address, so you won't receive aggregate reports.";
  if (p === "reject") return { status: pct < 100 ? "warn" : "pass", title: `DMARC enforced: p=reject${pct < 100 ? ` (pct=${pct})` : ""}`, detail: `Spoofed mail is rejected.${pct < 100 ? " Raise pct to 100 for full coverage." : ""}${rua}`, record: rec };
  if (p === "quarantine") return { status: pct < 100 ? "warn" : "pass", title: `DMARC enforced: p=quarantine${pct < 100 ? ` (pct=${pct})` : ""}`, detail: `Failing mail goes to spam. Consider moving to p=reject once reports are clean.${rua}`, record: rec };
  if (p === "none") return { status: "warn", title: "DMARC in monitoring mode (p=none)", detail: `Reports are collected but spoofed mail is still delivered.${rua}`, record: rec };
  return { status: "fail", title: "DMARC record is malformed", detail: "The p= tag is missing or invalid.", record: rec };
}

async function check(domain: string): Promise<Report> {
  const [mxRes, txtRes, dmarcRes] = await Promise.all([doh(domain, "MX"), doh(domain, "TXT"), doh(`_dmarc.${domain}`, "TXT")]);
  if (mxRes.Status === 3) throw new Error(`NXDOMAIN — ${domain} does not exist in DNS. Check the spelling.`);
  if (mxRes.Status !== 0) throw new Error(`DNS lookup failed (resolver status ${mxRes.Status}). Try again shortly.`);

  const mx = (mxRes.Answer ?? [])
    .filter((a) => a.type === 15)
    .map((a) => {
      const [prio, ...host] = a.data.split(" ");
      return { priority: Number(prio), host: host.join(" ").replace(/\.$/, "") || ".", ttl: a.TTL };
    })
    .sort((a, b) => a.priority - b.priority);

  const nullMx = mx.length === 1 && (mx[0].host === "." || mx[0].host === "");
  let mxFinding: Finding;
  if (nullMx) mxFinding = { status: "fail", title: "Null MX — domain refuses mail", detail: "The domain explicitly declares it does not accept email (RFC 7505)." };
  else if (!mx.length) mxFinding = { status: "fail", title: "No MX records", detail: "Mail to this domain can't be routed (some senders fall back to the A record, but most B2B mail will bounce)." };
  else if (mx.length === 1) mxFinding = { status: "warn", title: "Single MX host", detail: "Mail is routable, but there's no backup MX. Fine for Google/Microsoft, risky for self-hosted servers." };
  else mxFinding = { status: "pass", title: `${mx.length.toLocaleString("en-US")} MX hosts found`, detail: "Mail is routable with redundancy across multiple hosts." };

  let provider: string | null = null;
  for (const row of mx) {
    const hit = PROVIDERS.find(([re]) => re.test(row.host));
    if (hit) {
      provider = hit[1];
      break;
    }
  }
  if (!provider && mx.length && !nullMx) provider = "Self-hosted or unrecognised provider";

  const spf = evalSpf(txtValues(txtRes));
  const dmarc = evalDmarc(dmarcRes.Status === 0 ? txtValues(dmarcRes) : []);

  const pts = { pass: 2, warn: 1, fail: 0 } as const;
  const score = Math.round(((pts[mxFinding.status] + pts[spf.status] + pts[dmarc.status]) / 6) * 100);
  const fails = [mxFinding, spf, dmarc].filter((f) => f.status === "fail").length;
  const summary =
    mxFinding.status === "fail"
      ? `${domain} cannot reliably receive email. Contacts at this domain should be treated as undeliverable.`
      : score === 100
        ? `${domain} is in great shape: mail routes correctly, SPF is valid and DMARC is enforced. Mail from this domain is well protected against spoofing.`
        : fails > 0
          ? `${domain} receives mail, but is missing core authentication. Its outbound mail is easier to spoof and more likely to land in spam.`
          : `${domain} receives mail and has authentication in place, but there's room to tighten policies toward full enforcement.`;

  return { domain, mx, provider, mxFinding, spf, dmarc, score, summary };
}

const badge: Record<Status, { cls: string; label: string; Icon: typeof Check }> = {
  pass: { cls: "bg-emerald-50 text-emerald-700 ring-emerald-200", label: "Pass", Icon: Check },
  warn: { cls: "bg-amber-50 text-amber-700 ring-amber-200", label: "Warning", Icon: TriangleAlert },
  fail: { cls: "bg-rose-50 text-rose-700 ring-rose-200", label: "Fail", Icon: X },
};

function Badge({ s }: { s: Status }) {
  const b = badge[s];
  return <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${b.cls}`}><b.Icon className="h-3.5 w-3.5" />{b.label}</span>;
}

export function MxChecker() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<Report | null>(null);

  async function run(raw: string) {
    const domain = cleanDomain(raw);
    if (!domain) return;
    if (!/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(domain)) {
      setError("That doesn't look like a valid domain. Try something like example.com.");
      setReport(null);
      return;
    }
    setInput(domain);
    setLoading(true);
    setError(null);
    setReport(null);
    try {
      setReport(await check(domain));
    } catch (e) {
      setError(e instanceof Error && !/fetch/i.test(e.message) ? e.message : "Couldn't reach the DNS-over-HTTPS resolver. Check your connection or disable any blocker and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-[2rem] bg-white p-6 shadow-[0_40px_100px_-40px_rgba(74,44,245,0.45)] ring-1 ring-black/5 sm:p-8">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          run(input);
        }}
        className="flex flex-col gap-3 sm:flex-row"
      >
        <div className="relative flex-1">
          <Server className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            spellCheck={false}
            autoComplete="off"
            placeholder="company.com"
            aria-label="Domain to check"
            className="h-12 w-full rounded-xl border border-line bg-white pl-11 pr-4 text-sm text-ink outline-none focus:border-brand focus:ring-4 focus:ring-brand/10"
          />
        </div>
        <button type="submit" disabled={loading || !input.trim()} className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition hover:bg-[#3f22e6] disabled:cursor-not-allowed disabled:opacity-60">
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
          {loading ? "Checking DNS…" : "Check domain"}
        </button>
      </form>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted">
        Try:
        {["stripe.com", "hubspot.com", "shopify.com"].map((d) => (
          <button key={d} type="button" onClick={() => run(d)} className="rounded-full bg-mist px-2.5 py-1 font-mono text-ink ring-1 ring-line hover:ring-brand/40">{d}</button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {error && (
          <motion.div key="err" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-6 flex items-start gap-3 rounded-2xl bg-rose-50 p-5 text-sm text-rose-800 ring-1 ring-rose-200">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
            {error}
          </motion.div>
        )}
        {report && (
          <motion.div key={report.domain} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-8 space-y-6">
            <div className="grid gap-6 rounded-3xl bg-mist p-6 ring-1 ring-line md:grid-cols-[auto_1fr] md:items-center">
              <div className="relative grid h-28 w-28 place-items-center">
                <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90">
                  <circle cx="18" cy="18" r="15.5" fill="none" stroke="var(--color-line)" strokeWidth="3" />
                  <motion.circle
                    cx="18" cy="18" r="15.5" fill="none" strokeWidth="3" strokeLinecap="round"
                    stroke={report.score >= 80 ? "#10b981" : report.score >= 50 ? "#f59e0b" : "#f43f5e"}
                    strokeDasharray="97.4"
                    initial={{ strokeDashoffset: 97.4 }}
                    animate={{ strokeDashoffset: 97.4 * (1 - report.score / 100) }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                  />
                </svg>
                <div className="text-center">
                  <p className="font-display text-3xl font-extrabold text-ink">{report.score.toLocaleString("en-US")}</p>
                  <p className="text-[0.65rem] uppercase tracking-wider text-muted">health</p>
                </div>
              </div>
              <div>
                <p className="font-mono text-sm text-muted">{report.domain}</p>
                <p className="font-display mt-1 text-2xl font-extrabold text-ink">Deliverability health</p>
                <p className="mt-2 leading-relaxed text-muted">{report.summary}</p>
                {report.provider && (
                  <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-sm ring-1 ring-line">
                    <span className="text-muted">Mail provider:</span>
                    <span className="font-semibold text-ink">{report.provider}</span>
                  </p>
                )}
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {([
                ["MX", report.mxFinding],
                ["SPF", report.spf],
                ["DMARC", report.dmarc],
              ] as const).map(([k, f]) => (
                <div key={k} className="flex flex-col rounded-2xl bg-white p-5 ring-1 ring-line">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-lg font-extrabold text-ink">{k}</span>
                    <Badge s={f.status} />
                  </div>
                  <p className="mt-3 text-sm font-semibold text-ink">{f.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{f.detail}</p>
                  {f.record && <code className="mt-3 block break-all rounded-lg bg-mist px-3 py-2 font-mono text-xs text-ink">{f.record}</code>}
                  {k === "DMARC" && f.status !== "pass" && (
                    <Link href="/tools/dmarc-generator" className="mt-3 text-sm font-semibold text-brand hover:underline">Generate a DMARC record →</Link>
                  )}
                </div>
              ))}
            </div>

            {report.mx.length > 0 && (
              <div className="overflow-x-auto rounded-2xl ring-1 ring-line">
                <table className="w-full min-w-[480px] text-left text-sm">
                  <thead className="bg-mist text-xs uppercase tracking-wider text-muted">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Priority</th>
                      <th className="px-4 py-3 font-semibold">Mail server (host)</th>
                      <th className="px-4 py-3 font-semibold">TTL</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {report.mx.map((r) => (
                      <tr key={`${r.priority}-${r.host}`}>
                        <td className="px-4 py-3 font-semibold text-ink">{r.priority.toLocaleString("en-US")}</td>
                        <td className="px-4 py-3 font-mono text-xs text-ink">{r.host}</td>
                        <td className="px-4 py-3 text-muted">{r.ttl.toLocaleString("en-US")}s</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <p className="mt-6 flex items-start gap-2 text-xs text-muted">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        Live lookups via Cloudflare DNS-over-HTTPS, run directly from your browser. Results reflect public DNS at the moment you check, including resolver caching.
      </p>
    </div>
  );
}
