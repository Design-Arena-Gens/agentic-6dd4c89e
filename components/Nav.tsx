import Link from "next/link";

const sections: { id: string; label: string }[] = [
  { id: "vision", label: "Vision" },
  { id: "tech", label: "Technology" },
  { id: "world", label: "World Systems" },
  { id: "gameplay", label: "Gameplay Systems" },
  { id: "ai", label: "AI Architecture" },
  { id: "missions", label: "Missions" },
  { id: "content", label: "Content Pipeline" },
  { id: "roadmap", label: "Roadmap" },
  { id: "samples", label: "Sample Code" }
];

export function Nav() {
  return (
    <nav className="sticky top-0 z-20 w-full border-b border-white/10 bg-night-sky/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="#vision" className="text-lg font-semibold text-neon">
          Agentic // VAST
        </Link>
        <div className="hidden gap-4 text-sm font-medium text-zinc-300 md:flex">
          {sections.map((section) => (
            <Link
              key={section.id}
              href={`#${section.id}`}
              className="rounded-full px-4 py-1 transition hover:bg-white/10 hover:text-white"
            >
              {section.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-3 text-xs uppercase tracking-wide text-zinc-400 md:text-sm">
          <span>Scalable Blueprint</span>
        </div>
      </div>
    </nav>
  );
}
