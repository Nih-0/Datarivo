import Image from "next/image";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative grid min-h-[80vh] place-items-center overflow-hidden px-5 pt-32 text-center">
      <div className="bg-grid mask-radial pointer-events-none absolute inset-0" />
      <div className="relative">
        <Image src="/mark.png" alt="" width={120} height={114} className="mx-auto animate-spin-slow" />
        <p className="font-display mt-8 text-8xl font-extrabold text-gradient">404</p>
        <h1 className="font-display mt-2 text-3xl font-bold text-ink">This record bounced.</h1>
        <p className="mt-3 text-muted">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Button href="/">Back home</Button>
          <Button href="/blog" variant="ghost" arrow={false}>Read the blog</Button>
        </div>
      </div>
    </section>
  );
}
