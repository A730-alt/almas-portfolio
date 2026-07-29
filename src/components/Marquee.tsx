const items = [
  "Full Stack Development",
  "Agentic AI Systems",
  "React & Next.js",
  "LangChain / LangGraph",
  "TypeScript",
  "LLM Integrations",
  "REST & GraphQL APIs",
  "PostgreSQL",
];

export function Marquee() {
  return (
    <div className="relative left-1/2 right-1/2 -mx-[50vw] w-screen overflow-hidden border-y border-zinc-900/10 bg-zinc-100 py-4">
      <div className="flex w-max animate-marquee items-center">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
            {items.map((label) => (
              <li
                key={label}
                className="flex items-center gap-8 whitespace-nowrap px-8 text-sm font-medium uppercase tracking-wider text-zinc-900"
              >
                {label}
                <span className="text-zinc-400">•</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
