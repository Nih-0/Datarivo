"use client";

import { motion } from "framer-motion";
import { Mail, Database, PenLine, Crown, Lock, Zap } from "lucide-react";
import { TRACKS, MASTER_BADGE, OPEN_EVENT, bestByTrack, type TrackId } from "@/lib/academy";
import { useEarnedCerts } from "./useCerts";

export const TRACK_ICONS: Record<TrackId, typeof Mail> = { cef: Mail, bdl: Database, ocw: PenLine };

export function AchievementsShelf() {
  const certs = useEarnedCerts();
  const best = bestByTrack(certs);
  const done = TRACKS.filter((t) => best[t.id]).length;
  const master = done === TRACKS.length;
  const totalXp = TRACKS.reduce((s, t) => s + (best[t.id]?.xp ?? 0), 0);

  function open(id: string) {
    window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: id }));
    document.getElementById("academy-game")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const badges = [
    ...TRACKS.map((t) => ({ key: t.id, title: t.title, sub: best[t.id] ? `${best[t.id]!.rank} · ${best[t.id]!.score}/10` : "Locked", unlocked: !!best[t.id], Icon: TRACK_ICONS[t.id], certId: best[t.id]?.id })),
    { key: "master", title: MASTER_BADGE.title, sub: master ? "All tracks complete" : `${done}/3 certificates`, unlocked: master, Icon: Crown, certId: undefined as string | undefined },
  ];

  return (
    <div className="mt-10 rounded-3xl bg-white/80 p-5 ring-1 ring-line backdrop-blur sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-display text-lg font-bold text-ink">Your achievements</p>
        <p className="flex items-center gap-1.5 text-sm text-muted">
          <Zap className="h-4 w-4 text-brand" />
          <span className="font-semibold text-ink">{totalXp.toLocaleString("en-US")}</span> best-run XP · {done}/3 certificates
        </p>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        {badges.map((b, i) => {
          const Inner = (
            <>
              <div className="relative">
                <motion.div
                  initial={false}
                  animate={b.unlocked ? { rotate: [0, -8, 8, 0], scale: [1, 1.08, 1] } : { rotate: 0, scale: 1 }}
                  transition={{ duration: 0.7, delay: i * 0.08 }}
                  className={`grid h-14 w-14 place-items-center rounded-2xl ${
                    b.unlocked
                      ? b.key === "master"
                        ? "bg-gradient-to-br from-amber-300 via-brand-3 to-brand text-white shadow-[0_10px_30px_-10px_rgba(74,44,245,0.8)]"
                        : "bg-gradient-to-br from-brand to-violet text-white shadow-[0_10px_30px_-10px_rgba(74,44,245,0.8)]"
                      : "bg-mist text-muted/60 ring-1 ring-line"
                  }`}
                >
                  <b.Icon className="h-6 w-6" />
                </motion.div>
                {!b.unlocked && (
                  <span className="absolute -bottom-1 -right-1 grid h-6 w-6 place-items-center rounded-full bg-white text-muted ring-1 ring-line">
                    <Lock className="h-3 w-3" />
                  </span>
                )}
              </div>
              <div className="min-w-0">
                <p className={`text-sm font-semibold leading-tight ${b.unlocked ? "text-ink" : "text-muted"}`}>{b.title}</p>
                <p className={`mt-0.5 text-xs ${b.unlocked ? "text-brand" : "text-muted/80"}`}>{b.sub}</p>
              </div>
            </>
          );
          const cls = `flex items-center gap-3 rounded-2xl p-3 text-left transition-all ${b.unlocked ? "bg-brand-soft/60 ring-1 ring-brand/15" : "bg-white ring-1 ring-line"}`;
          return b.certId ? (
            <button key={b.key} onClick={() => open(b.certId!)} className={`${cls} hover:-translate-y-0.5 hover:ring-brand/40`} title="View certificate">
              {Inner}
            </button>
          ) : (
            <div key={b.key} className={cls}>
              {Inner}
            </div>
          );
        })}
      </div>
    </div>
  );
}
