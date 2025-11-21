interface Milestone {
  title: string;
  description: string;
  phase: string;
  duration: string;
}

const milestones: Milestone[] = [
  {
    phase: "Foundation",
    title: "Vertical Slice",
    description:
      "Establish core locomotion, driving, combat, and systemic AI in a dense city district with full build automation.",
    duration: "6-8 months"
  },
  {
    phase: "Expansion",
    title: "Open City Alpha",
    description:
      "Scale streaming world, mission scripting, dynamic events, economy loops, and content creation workflow.",
    duration: "8-12 months"
  },
  {
    phase: "Polish",
    title: "Content Complete Beta",
    description:
      "Finalize narrative acts, optimize for consoles/PC, integrate live ops tooling, and regression test systemic features.",
    duration: "6 months"
  },
  {
    phase: "Live",
    title: "Launch + Live Ops",
    description:
      "Ship Day 1 build, enable telemetry-driven balancing, seasonal content cadence, and long-term progression systems.",
    duration: "Ongoing"
  }
];

export function Timeline() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {milestones.map((milestone) => (
        <article
          key={milestone.title}
          className="rounded-3xl border border-white/10 bg-white/5/10 p-6 backdrop-blur transition hover:border-neon/40 hover:bg-white/10"
        >
          <p className="text-xs uppercase tracking-[0.35em] text-zinc-400">{milestone.phase}</p>
          <h3 className="mt-3 text-xl font-semibold text-white">{milestone.title}</h3>
          <p className="mt-3 text-sm text-zinc-300">{milestone.description}</p>
          <p className="mt-4 text-xs font-medium uppercase tracking-wide text-neon">{milestone.duration}</p>
        </article>
      ))}
    </div>
  );
}
