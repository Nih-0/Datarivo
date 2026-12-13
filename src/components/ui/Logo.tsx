import Image from "next/image";
import Link from "next/link";

export function Logo({ dark = false, className = "" }: { dark?: boolean; className?: string }) {
  return (
    <Link href="/" aria-label="Datarivo Intelligence — home" className={`group flex items-center gap-2.5 ${className}`}>
      <Image
        src="/mark.png"
        alt=""
        width={40}
        height={38}
        priority
        className="h-9 w-auto transition-transform duration-700 ease-out group-hover:rotate-[180deg]"
      />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[1.35rem] font-extrabold tracking-tight ${dark ? "text-white" : "text-ink"}`}>
          Datarivo
        </span>
        <span className="font-display -mt-0.5 self-end text-[0.62rem] font-bold tracking-[0.02em] text-brand-2">
          Intelligence
        </span>
      </span>
    </Link>
  );
}
