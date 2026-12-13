"use client";

import { useRef, useState, type Ref } from "react";
import { Download, Printer, Link2, Check, ShieldCheck, Loader2 } from "lucide-react";
import { getTrack, verifyUrl, verifyUrlDisplay, type EarnedCert } from "@/lib/academy";

/* Web-safe font stacks only, so the SVG renders identically when drawn onto a canvas. */
const SERIF = "Georgia, 'Times New Roman', Times, serif";
const SANS = "Arial, Helvetica, sans-serif";
const MONO = "'Courier New', Courier, monospace";

const W = 1600;
const H = 1130;

function wave(x1: number, y1: number, x2: number, y2: number, amp: number, period: number, phase: number) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const ux = (x2 - x1) / len;
  const uy = (y2 - y1) / len;
  const pts: string[] = [];
  for (let s = 0; s <= len; s += 4) {
    const off = amp * Math.sin((2 * Math.PI * s) / period + phase);
    pts.push(`${(x1 + ux * s - uy * off).toFixed(1)},${(y1 + uy * s + ux * off).toFixed(1)}`);
  }
  return `M${pts.join("L")}`;
}

function rosette(cx: number, cy: number, r: number, amp: number, petals: number, phase: number) {
  const pts: string[] = [];
  const steps = 540;
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    const rr = r + amp * Math.sin(petals * t + phase);
    pts.push(`${(cx + rr * Math.cos(t)).toFixed(1)},${(cy + rr * Math.sin(t)).toFixed(1)}`);
  }
  return `M${pts.join("L")}Z`;
}

// Precomputed decorative geometry (pure, deterministic)
const BAND = 64;
const BORDER_WAVES = [0, Math.PI / 2, Math.PI].flatMap((ph, k) => {
  const amp = 13 - k * 3;
  return [
    wave(BAND, BAND, W - BAND, BAND, amp, 46, ph),
    wave(W - BAND, BAND, W - BAND, H - BAND, amp, 46, ph),
    wave(W - BAND, H - BAND, BAND, H - BAND, amp, 46, ph),
    wave(BAND, H - BAND, BAND, BAND, amp, 46, ph),
  ];
});
const SEAL = { cx: 800, cy: 860 };
const SEAL_RINGS = [
  rosette(SEAL.cx, SEAL.cy, 96, 8, 36, 0),
  rosette(SEAL.cx, SEAL.cy, 92, 7, 36, Math.PI),
  rosette(SEAL.cx, SEAL.cy, 82, 5, 24, Math.PI / 3),
];
const CORNERS = [
  [BAND, BAND],
  [W - BAND, BAND],
  [W - BAND, H - BAND],
  [BAND, H - BAND],
].map(([x, y]) => [rosette(x, y, 20, 4, 12, 0), rosette(x, y, 18, 4, 12, Math.PI)]);

export function CertificateSvg({
  cert,
  svgRef,
  markHref = "/mark.png",
  idPrefix = "c",
}: {
  cert: EarnedCert;
  svgRef?: Ref<SVGSVGElement>;
  markHref?: string;
  idPrefix?: string;
}) {
  const track = getTrack(cert.track);
  const name = cert.name.trim() || "Your Name";
  const nameSize = Math.round(Math.max(46, Math.min(96, (96 * 20) / Math.max(name.length, 20))));
  const pct = Math.round((cert.score / cert.total) * 100);
  const g = (s: string) => `${idPrefix}-${s}`;

  return (
    <svg
      ref={svgRef}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${W} ${H}`}
      width={W}
      height={H}
      role="img"
      aria-label={`Certificate of Completion: ${name}, ${track?.title ?? ""}`}
      style={{ width: "100%", height: "auto", display: "block" }}
    >
      <defs>
        <linearGradient id={g("ink")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#4a2cf5" />
          <stop offset="0.55" stopColor="#6a4ff6" />
          <stop offset="1" stopColor="#7c5cff" />
        </linearGradient>
        <linearGradient id={g("band")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4a2cf5" />
          <stop offset="0.5" stopColor="#8b77ff" />
          <stop offset="1" stopColor="#38d6ff" />
        </linearGradient>
        <radialGradient id={g("glow")} cx="0.5" cy="0.45" r="0.65">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#f3f1ff" />
        </radialGradient>
        <radialGradient id={g("seal")} cx="0.4" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#6a4ff6" />
          <stop offset="1" stopColor="#2a14b8" />
        </radialGradient>
        <path id={g("sealText")} d={`M ${SEAL.cx - 58},${SEAL.cy} a 58,58 0 1,1 116,0 a 58,58 0 1,1 -116,0`} />
      </defs>

      {/* paper */}
      <rect width={W} height={H} fill={`url(#${g("glow")})`} />

      {/* guilloche border band */}
      <rect x={BAND - 26} y={BAND - 26} width={W - 2 * (BAND - 26)} height={H - 2 * (BAND - 26)} fill="none" stroke="#4a2cf5" strokeWidth="3" />
      <g fill="none" stroke={`url(#${g("band")})`} strokeWidth="1.1" opacity="0.75">
        {BORDER_WAVES.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
      <rect x={BAND + 26} y={BAND + 26} width={W - 2 * (BAND + 26)} height={H - 2 * (BAND + 26)} fill="none" stroke="#4a2cf5" strokeWidth="1.5" />
      <rect x={BAND + 36} y={BAND + 36} width={W - 2 * (BAND + 36)} height={H - 2 * (BAND + 36)} fill="none" stroke="#8b77ff" strokeWidth="0.8" />
      {CORNERS.map(([a, b], i) => (
        <g key={i}>
          <path d={a} fill="#ffffff" stroke="#4a2cf5" strokeWidth="1.2" />
          <path d={b} fill="none" stroke="#38d6ff" strokeWidth="1" />
        </g>
      ))}

      {/* watermark */}
      <image href={markHref} data-mark="1" x={560} y={300} width={480} height={456} opacity="0.045" preserveAspectRatio="xMidYMid meet" />

      {/* header: logo */}
      <image href={markHref} data-mark="1" x={150} y={142} width={76} height={72} preserveAspectRatio="xMidYMid meet" />
      <text x={242} y={182} fontFamily={SERIF} fontSize="34" fontWeight="700" fill="#070a1f">
        Datarivo Intelligence
      </text>
      <text x={244} y={210} fontFamily={SANS} fontSize="15" fontWeight="700" letterSpacing="5" fill="#4a2cf5">
        ACADEMY
      </text>

      {/* header: ID */}
      <text x={1450} y={172} textAnchor="end" fontFamily={SANS} fontSize="13" fontWeight="700" letterSpacing="3" fill="#5f6280">
        CERTIFICATE ID
      </text>
      <text x={1450} y={202} textAnchor="end" fontFamily={MONO} fontSize="22" fontWeight="700" fill="#070a1f">
        {cert.id}
      </text>

      {/* title */}
      <text x={800} y={322} textAnchor="middle" fontFamily={SERIF} fontSize="60" fontWeight="700" letterSpacing="6" fill="#070a1f">
        CERTIFICATE OF COMPLETION
      </text>
      <g stroke="#8b77ff" strokeWidth="1.5">
        <line x1={560} y1={358} x2={770} y2={358} />
        <line x1={830} y1={358} x2={1040} y2={358} />
      </g>
      <path d="M800 348 L810 358 L800 368 L790 358 Z" fill="#4a2cf5" />

      <text x={800} y={420} textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontSize="28" fill="#5f6280">
        This certifies that
      </text>
      <text x={800} y={518} textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontWeight="700" fontSize={nameSize} fill={`url(#${g("ink")})`}>
        {name}
      </text>
      <line x1={420} y1={552} x2={1180} y2={552} stroke="#070a1f" strokeOpacity="0.25" strokeWidth="1.5" />
      <text x={800} y={604} textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontSize="26" fill="#5f6280">
        has successfully completed
      </text>
      <text x={800} y={672} textAnchor="middle" fontFamily={SERIF} fontWeight="700" fontSize="50" fill="#070a1f">
        {track?.title ?? "Datarivo Academy"}
      </text>
      <text x={800} y={718} textAnchor="middle" fontFamily={SANS} fontSize="20" letterSpacing="1.5" fill="#5f6280">
        {`Datarivo Academy course  ·  Score ${pct}% (${cert.score}/${cert.total})  ·  ${cert.rank} rank`}
      </text>

      {/* date */}
      <text x={330} y={868} textAnchor="middle" fontFamily={SERIF} fontSize="28" fill="#070a1f">
        {cert.issuedLabel}
      </text>
      <line x1={190} y1={884} x2={470} y2={884} stroke="#070a1f" strokeWidth="1.2" />
      <text x={330} y={912} textAnchor="middle" fontFamily={SANS} fontSize="14" fontWeight="700" letterSpacing="3" fill="#5f6280">
        DATE ISSUED
      </text>

      {/* seal */}
      <g>
        <path d={SEAL_RINGS[0]} fill="#efecff" stroke="#4a2cf5" strokeWidth="1.4" />
        <path d={SEAL_RINGS[1]} fill="none" stroke="#8b77ff" strokeWidth="1" />
        <path d={SEAL_RINGS[2]} fill={`url(#${g("seal")})`} stroke="#38d6ff" strokeWidth="1" />
        <circle cx={SEAL.cx} cy={SEAL.cy} r={70} fill="none" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="1" strokeDasharray="2 4" />
        <text fontFamily={SANS} fontSize="11" fontWeight="700" letterSpacing="3.2" fill="#ffffff">
          <textPath href={`#${g("sealText")}`}>DATARIVO • ACADEMY • CERTIFIED •</textPath>
        </text>
        <path
          d={`M${SEAL.cx} ${SEAL.cy - 26} L${SEAL.cx + 7.6} ${SEAL.cy - 10.5} L${SEAL.cx + 24.7} ${SEAL.cy - 8} L${SEAL.cx + 12.4} ${SEAL.cy + 4} L${SEAL.cx + 15.3} ${SEAL.cy + 21} L${SEAL.cx} ${SEAL.cy + 13} L${SEAL.cx - 15.3} ${SEAL.cy + 21} L${SEAL.cx - 12.4} ${SEAL.cy + 4} L${SEAL.cx - 24.7} ${SEAL.cy - 8} L${SEAL.cx - 7.6} ${SEAL.cy - 10.5} Z`}
          fill="#b6f36a"
        />
        <text x={SEAL.cx} y={SEAL.cy + 42} textAnchor="middle" fontFamily={SANS} fontSize="12" fontWeight="700" letterSpacing="2" fill="#ffffff">
          {track?.code ?? ""}
        </text>
      </g>

      {/* signature */}
      <path
        d="M1150 860 c 14 -40 34 -62 30 -28 s -26 46 4 20 s 30 -48 40 -22 s -14 34 16 12 s 28 -30 36 -10 c 6 14 30 -6 52 -14 c 18 -6 36 -4 60 -8"
        fill="none"
        stroke="#2a14b8"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1={1130} y1={884} x2={1410} y2={884} stroke="#070a1f" strokeWidth="1.2" />
      <text x={1270} y={912} textAnchor="middle" fontFamily={SANS} fontSize="14" fontWeight="700" letterSpacing="3" fill="#5f6280">
        HEAD OF ACADEMY
      </text>
      <text x={1270} y={934} textAnchor="middle" fontFamily={SANS} fontSize="14" fill="#5f6280">
        Datarivo Intelligence
      </text>

      {/* verify line */}
      <text x={800} y={1002} textAnchor="middle" fontFamily={SANS} fontSize="15" fill="#5f6280">
        {`Verify at ${verifyUrlDisplay(cert.id)}`}
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

let markDataUrl: string | null = null;
async function getMarkDataUrl(): Promise<string> {
  if (markDataUrl) return markDataUrl;
  const res = await fetch("/mark.png");
  const blob = await res.blob();
  markDataUrl = await new Promise<string>((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = () => reject(r.error);
    r.readAsDataURL(blob);
  });
  return markDataUrl;
}

async function serializeSvg(svg: SVGSVGElement): Promise<string> {
  const data = await getMarkDataUrl().catch(() => null);
  const clone = svg.cloneNode(true) as SVGSVGElement;
  clone.removeAttribute("style");
  clone.setAttribute("width", String(W));
  clone.setAttribute("height", String(H));
  if (data) clone.querySelectorAll("image[data-mark]").forEach((img) => img.setAttribute("href", data));
  return new XMLSerializer().serializeToString(clone);
}

function fileName(cert: EarnedCert) {
  const slug = cert.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "certificate";
  return `datarivo-${cert.track}-${slug}`;
}

export function CertificateActions({ cert, svgRef }: { cert: EarnedCert; svgRef: React.RefObject<SVGSVGElement | null> }) {
  const [busy, setBusy] = useState<"png" | "print" | null>(null);
  const [copied, setCopied] = useState(false);
  const url = verifyUrl(cert.id);

  async function downloadPng() {
    const svg = svgRef.current;
    if (!svg) return;
    setBusy("png");
    try {
      const str = await serializeSvg(svg);
      const blobUrl = URL.createObjectURL(new Blob([str], { type: "image/svg+xml;charset=utf-8" }));
      const img = new Image();
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error("render failed"));
        img.src = blobUrl;
      });
      const canvas = document.createElement("canvas");
      canvas.width = W * 2;
      canvas.height = H * 2;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("no canvas");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(blobUrl);
      const png = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
      if (!png) throw new Error("no blob");
      const a = document.createElement("a");
      a.href = URL.createObjectURL(png);
      a.download = `${fileName(cert)}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    } catch {
      window.alert("Sorry, the PNG couldn't be generated in this browser. Try Print / Save as PDF instead.");
    } finally {
      setBusy(null);
    }
  }

  async function printPdf() {
    const svg = svgRef.current;
    if (!svg) return;
    // Open synchronously (inside the click) so pop-up blockers allow it, then fill it in.
    const win = window.open("", "_blank", "width=1200,height=900");
    if (!win) {
      window.print();
      return;
    }
    setBusy("print");
    try {
      const str = await serializeSvg(svg);
      win.document.open();
      win.document.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>${fileName(cert)}</title>
<style>@page{size:A4 landscape;margin:0}html,body{margin:0;padding:0;background:#fff}
.wrap{display:flex;align-items:center;justify-content:center;min-height:100vh}
svg{width:100%;height:auto;max-height:100vh}
@media screen{body{background:#eceaf6}.wrap{padding:24px;box-sizing:border-box}svg{box-shadow:0 20px 60px -20px rgba(74,44,245,.4);background:#fff}}</style>
</head><body><div class="wrap">${str}</div></body></html>`);
      win.document.close();
      win.focus();
      setTimeout(() => win.print(), 400);
    } finally {
      setBusy(null);
    }
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      window.prompt("Copy this verification link:", url);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const btn =
    "inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-60";
  return (
    <div className="flex flex-wrap justify-center gap-2.5">
      <button onClick={downloadPng} disabled={busy !== null} className={`${btn} bg-brand text-white shadow-[0_10px_30px_-10px_rgba(74,44,245,0.8)] hover:bg-[#3f22e6]`}>
        {busy === "png" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
        Download PNG
      </button>
      <button onClick={printPdf} disabled={busy !== null} className={`${btn} bg-ink text-white hover:bg-ink-3`}>
        {busy === "print" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Printer className="h-4 w-4" />}
        Print / Save as PDF
      </button>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noopener noreferrer"
        className={`${btn} bg-[#0a66c2] text-white hover:bg-[#0858a8]`}
      >
        <LinkedInIcon />
        Share on LinkedIn
      </a>
      <button onClick={copyLink} className={`${btn} bg-white text-ink ring-1 ring-line hover:bg-brand-soft/60 hover:ring-brand/40`}>
        {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Link2 className="h-4 w-4" />}
        {copied ? "Link copied" : "Copy verification link"}
      </button>
    </div>
  );
}

export function CertificateView({ cert }: { cert: EarnedCert }) {
  const svgRef = useRef<SVGSVGElement>(null);
  return (
    <div>
      {/* Fallback print styles (used if the print pop-up is blocked) */}
      <style>{`@media print{@page{size:landscape;margin:0}body *{visibility:hidden!important}.drv-cert-print,.drv-cert-print *{visibility:visible!important}.drv-cert-print{position:absolute!important;left:0;top:0;width:100%!important;box-shadow:none!important;border-radius:0!important}}`}</style>
      <div className="drv-cert-print overflow-hidden rounded-2xl bg-white shadow-[0_40px_100px_-40px_rgba(74,44,245,0.55)] ring-1 ring-black/5">
        <CertificateSvg cert={cert} svgRef={svgRef} idPrefix={`cert-${cert.id}`} />
      </div>
      <div className="mt-6">
        <CertificateActions cert={cert} svgRef={svgRef} />
      </div>
      <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs text-muted">
        <ShieldCheck className="h-3.5 w-3.5 text-brand" />
        Anyone can check this certificate at <span className="font-mono text-ink">{verifyUrlDisplay(cert.id)}</span>
      </p>
    </div>
  );
}
