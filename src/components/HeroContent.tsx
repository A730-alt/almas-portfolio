"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.15 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export function HeroContent() {
  const mailHref = siteConfig.socials.find((s) => s.icon === "mail")?.href ?? "#";

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="relative flex flex-col gap-6"
    >
      <motion.p variants={item} className="text-sm font-medium text-base-content/50">
        {siteConfig.role}
      </motion.p>
      <motion.h1
        variants={item}
        className="max-w-2xl text-4xl font-semibold tracking-tight text-base-content sm:text-5xl"
      >
        {siteConfig.name}
      </motion.h1>
      <motion.p variants={item} className="max-w-xl text-base leading-relaxed text-base-content/60">
        I build full-stack products and autonomous AI agents — from interface details to
        the systems and models running underneath them.
      </motion.p>
      <motion.div variants={item} className="mt-4 flex items-center gap-6">
        <a
          href="#work"
          className="group inline-flex items-center gap-1 text-sm font-medium text-base-content transition-colors hover:text-primary"
        >
          View work
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
        <a
          href={mailHref}
          className="inline-flex items-center gap-1 text-sm font-medium text-base-content/60 transition-colors hover:text-base-content"
        >
          Get in touch
        </a>
      </motion.div>
    </motion.div>
  );
}
