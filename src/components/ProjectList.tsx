"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export type Project = {
  title: string;
  description: string;
  year: string;
  href: string;
  tags: string[];
};

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

export function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      className="mt-8 flex flex-col divide-y divide-white/10"
    >
      {projects.map((project) => {
        const isExternal = project.href.startsWith("http");
        return (
          <motion.a
            key={project.title}
            variants={item}
            whileHover={{ x: 6 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            href={project.href}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            className="group flex flex-col gap-2 py-6 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-medium text-base-content transition-colors group-hover:text-primary">
                  {project.title}
                </h3>
                <ArrowUpRight className="h-4 w-4 text-base-content/30 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
              </div>
              <p className="max-w-lg text-sm text-base-content/55">{project.description}</p>
              <div className="flex flex-wrap gap-2 pt-1">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 px-2.5 py-0.5 text-xs text-base-content/50"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <span className="shrink-0 text-sm text-base-content/35">{project.year}</span>
          </motion.a>
        );
      })}
    </motion.div>
  );
}
