"use client";

import { motion, type Variants } from "framer-motion";

export type SkillGroup = { label: string; items: string[] };

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

export function SkillsGrid({ groups }: { groups: SkillGroup[] }) {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
    >
      {groups.map((group) => (
        <motion.div key={group.label} variants={item} className="flex flex-col gap-3">
          <h3 className="text-sm font-medium text-base-content/45">{group.label}</h3>
          <ul className="flex flex-col gap-2">
            {group.items.map((skill) => (
              <li key={skill} className="text-sm text-base-content/70">
                {skill}
              </li>
            ))}
          </ul>
        </motion.div>
      ))}
    </motion.div>
  );
}
