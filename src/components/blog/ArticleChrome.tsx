"use client";

import { useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

/** Reading-progress bar + TOC scroll-spy for articles. */
export function ArticleChrome() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  useEffect(() => {
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".toc a"));
    const heads = links.map((l) => document.getElementById(l.dataset.toc!)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          links.forEach((l) => {
            const on = l.dataset.toc === e.target.id;
            l.classList.toggle("!border-brand", on);
            l.classList.toggle("!text-brand", on);
            l.classList.toggle("font-semibold", on);
          });
        });
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    heads.forEach((h) => io.observe(h));
    return () => io.disconnect();
  }, []);

  return <motion.div style={{ scaleX: x }} className="fixed inset-x-0 top-0 z-[80] h-1 origin-left bg-gradient-to-r from-brand via-violet to-cyan" />;
}
