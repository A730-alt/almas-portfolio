import { siteConfig } from "@/lib/site-config";
import { HeroContent } from "@/components/HeroContent";
import { HeroGlow } from "@/components/HeroGlow";
import { Marquee } from "@/components/Marquee";
import { Reveal } from "@/components/motion/Reveal";
import { ProjectList, type Project } from "@/components/ProjectList";
import { SkillsGrid, type SkillGroup } from "@/components/SkillsGrid";

// TODO(Almas): these are generic placeholder projects, not real ones.
// Replace title, description, year, link, and tags with your actual work.
const projects: Project[] = [
  {
    title: "AI Support Agent Platform",
    description:
      "An autonomous customer-support agent that resolves tickets end to end, escalating to humans only when confidence is low.",
    year: "2026",
    href: "#",
    tags: ["Next.js", "LangGraph", "TypeScript"],
  },
  {
    title: "Autonomous Research Agent",
    description:
      "A retrieval-augmented agent that plans multi-step research tasks, cites sources, and summarizes findings on demand.",
    year: "2025",
    href: "#",
    tags: ["Python", "RAG", "Vector DB"],
  },
  {
    title: "E-Commerce Analytics Dashboard",
    description:
      "A real-time dashboard for tracking sales, inventory, and customer behavior across multiple storefronts.",
    year: "2025",
    href: "#",
    tags: ["React", "Node.js", "PostgreSQL"],
  },
  {
    title: "Real-Time Collaboration App",
    description:
      "A multiplayer workspace with live cursors, shared documents, and instant sync across clients.",
    year: "2024",
    href: "#",
    tags: ["Next.js", "WebSockets", "Redis"],
  },
];

const skillGroups: SkillGroup[] = [
  { label: "Languages", items: ["TypeScript", "JavaScript", "Python"] },
  { label: "Frontend", items: ["React", "Next.js", "Tailwind CSS"] },
  { label: "Backend", items: ["Node.js", "PostgreSQL", "REST APIs"] },
  { label: "Agentic AI", items: ["LangChain / LangGraph", "LLM APIs", "Vector Databases"] },
];

export default function Home() {
  return (
    <main id="top" className="mx-auto w-full max-w-4xl px-4 sm:px-6">
      <section className="relative flex min-h-screen flex-col justify-center gap-6 pb-20 pt-32">
        <HeroGlow />
        <HeroContent />
      </section>

      <Marquee />

      <section id="work" className="scroll-mt-28 border-t border-white/10 py-20">
        <Reveal>
          <h2 className="text-sm font-medium uppercase tracking-wider text-base-content/40">
            Selected work
          </h2>
        </Reveal>
        <ProjectList projects={projects} />
      </section>

      <section id="about" className="scroll-mt-28 border-t border-white/10 py-20">
        <Reveal>
          <h2 className="text-sm font-medium uppercase tracking-wider text-base-content/40">
            About
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-base-content/65">
            I&apos;m a full stack developer and agentic AI developer focused on building
            products end to end — comfortable moving between interface, application,
            infrastructure, and the AI agents that sit on top of them. I care about clarity:
            in code, in interfaces, and in how a product communicates what it does.
          </p>
        </Reveal>
      </section>

      <section id="skills" className="scroll-mt-28 border-t border-white/10 py-20">
        <Reveal>
          <h2 className="text-sm font-medium uppercase tracking-wider text-base-content/40">
            Skills
          </h2>
        </Reveal>
        <SkillsGrid groups={skillGroups} />
      </section>

      <footer className="flex flex-col items-start justify-between gap-4 border-t border-white/10 py-10 text-sm text-base-content/40 sm:flex-row sm:items-center">
        <span>
          © {new Date().getFullYear()} {siteConfig.name}
        </span>
        <div className="flex items-center gap-4">
          {siteConfig.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-base-content"
            >
              {social.label}
            </a>
          ))}
        </div>
      </footer>
    </main>
  );
}
