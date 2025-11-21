import { Hero } from "../components/Hero";
import { Nav } from "../components/Nav";
import { Section } from "../components/Section";
import { Timeline } from "../components/Timeline";
import { SystemCard } from "../components/SystemCard";
import { Callout } from "../components/Callout";
import { CodeBlock } from "../components/CodeBlock";
import { engineRecommendations, assetPipeline } from "../lib/architecture";
import { aiSystems, gameplaySystems, missionPillars, worldSystems } from "../lib/systems";
import { behaviorSample, ecsSample, missionSample } from "../lib/code-samples";

export default function Page() {
  return (
    <>
      <Nav />
      <main className="mx-auto flex max-w-6xl flex-col gap-24 px-6 py-16">
        <Hero />

        <Section
          id="vision"
          title="Project Vision"
          subtitle="Deliver a living, reactive metropolis with systemic gameplay depth, cinematic story beats, and live-service scalability."
        >
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/5/5 p-6 backdrop-blur">
              <h3 className="text-xl font-semibold text-white">Experience Pillars</h3>
              <ul className="mt-4 space-y-3 text-sm text-zinc-200">
                <li>Seamless open city spanning downtown, docks, industrial, and suburban biomes.</li>
                <li>High-fidelity driving, traversal, and combat with responsive controls and stylized feedback.</li>
                <li>Dynamic AI ecosystem reacting to player notoriety, time of day, weather, and economy.</li>
                <li>Robust customization and progression bridging single-player narrative and online live ops.</li>
              </ul>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5/5 p-6 backdrop-blur">
              <h3 className="text-xl font-semibold text-white">Production Pillars</h3>
              <ul className="mt-4 space-y-3 text-sm text-zinc-200">
                <li>Modular system architecture enabling parallel development and feature toggles.</li>
                <li>Asset pipeline optimized for world partition streaming and cross-platform performance.</li>
                <li>Live operations infrastructure for seasonal content, telemetry-driven tuning, and A/B testing.</li>
                <li>Automation-first philosophy: continuous integration, deterministic builds, regression bots.</li>
              </ul>
            </div>
          </div>
        </Section>

        <Section id="tech" title="Technology Stack" subtitle="Engine targets, platform goals, and infrastructure building blocks.">
          <div className="grid gap-6 md:grid-cols-3">
            {engineRecommendations.map((engine) => (
              <article key={engine.name} className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                <p className="text-xs uppercase tracking-[0.35em] text-neon">Preferred</p>
                <h3 className="mt-3 text-lg font-semibold text-white">{engine.name}</h3>
                <p className="mt-3 text-sm text-zinc-300">{engine.rationale}</p>
                <p className="mt-4 text-xs font-medium uppercase tracking-wide text-zinc-400">{engine.fit}</p>
              </article>
            ))}
          </div>
          <Callout title="Scalable Infrastructure">
            <ul className="mt-3 space-y-2 text-sm">
              <li><strong>Build Farm:</strong> Unreal Automation Tool (UAT) scripts, distributed cook, artifact storage in S3.</li>
              <li><strong>Online Services:</strong> Dedicated authoritative simulation (Golang/Rust) via Kubernetes, REST/gRPC APIs.</li>
              <li><strong>Telemetry:</strong> Snowflake data warehouse, Looker dashboards, anomaly detection for systemic bugs.</li>
              <li><strong>CI/CD:</strong> GitHub Actions + Buildkite orchestrating nightly regression coverage and smoke tests.</li>
            </ul>
          </Callout>
        </Section>

        <Section id="world" title="World Systems" subtitle="Modular subsystems powering a seamless, reactive metropolis.">
          <div className="grid gap-6 md:grid-cols-3">
            {worldSystems.map((system) => (
              <SystemCard key={system.title} title={system.title} description={system.description} items={system.items} />
            ))}
          </div>
        </Section>

        <Section id="gameplay" title="Gameplay Systems" subtitle="Driving, combat, and progression layered for depth and responsiveness.">
          <div className="grid gap-6 md:grid-cols-3">
            {gameplaySystems.map((system) => (
              <SystemCard key={system.title} title={system.title} description={system.description} items={system.items} />
            ))}
          </div>
        </Section>

        <Section id="ai" title="AI Architecture" subtitle="Crowds, tactical squads, and ambient life orchestrated with ECS, behavior trees, and planners.">
          <div className="grid gap-6 md:grid-cols-3">
            {aiSystems.map((system) => (
              <SystemCard key={system.title} title={system.title} description={system.description} items={system.items} />
            ))}
          </div>
          <Callout title="AI Stack Blueprint">
            <ul className="mt-3 space-y-2 text-sm">
              <li><strong>Crowd Layer:</strong> DOTS/ECS simulated agents with GPU instancing and LOD swapping.</li>
              <li><strong>Tactical Layer:</strong> Hierarchical behavior trees, GOAP planners, squad command graph.</li>
              <li><strong>Director:</strong> Heat/reputation system dispatching reinforcements and dynamic events.</li>
              <li><strong>Authoring:</strong> Visual BT editor (Unreal) backed by JSON exports for automated testing.</li>
            </ul>
          </Callout>
        </Section>

        <Section id="missions" title="Mission & Activity Framework" subtitle="Data-driven mission graphs with systemic hooks and reusable components.">
          <div className="grid gap-6 md:grid-cols-3">
            {missionPillars.map((system) => (
              <SystemCard key={system.title} title={system.title} description={system.description} items={system.items} />
            ))}
          </div>
        </Section>

        <Section id="content" title="Content Pipeline" subtitle="Cross-discipline workflows for assets, animation, audio, and live updates.">
          <div className="grid gap-6 md:grid-cols-2">
            {assetPipeline.map((stage) => (
              <article key={stage.step} className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                <p className="text-xs uppercase tracking-[0.35em] text-zinc-400">{stage.step}</p>
                <h3 className="mt-3 text-lg font-semibold text-white">{stage.tools}</h3>
                <p className="mt-3 text-sm text-zinc-300">{stage.detail}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="roadmap" title="Production Roadmap" subtitle="Phased delivery with clear milestones, validation gates, and risk mitigation.">
          <Timeline />
        </Section>

        <Section id="samples" title="Sample Systems" subtitle="Starter TypeScript modules showcasing ECS, AI, missions, networking, and simulation patterns.">
          <div className="space-y-12">
            <article>
              <h3 className="text-lg font-semibold text-white">Entity Component System Core</h3>
              <p className="mt-2 text-sm text-zinc-300">
                Lightweight ECS scaffold suitable for prototyping systemic gameplay before porting to engine-native implementations.
              </p>
              <CodeBlock>{ecsSample}</CodeBlock>
            </article>

            <article>
              <h3 className="text-lg font-semibold text-white">Behavior Tree Composition</h3>
              <p className="mt-2 text-sm text-zinc-300">
                Modular behavior nodes supporting sequences, selectors, wait conditions, and scripted action callbacks.
              </p>
              <CodeBlock>{behaviorSample}</CodeBlock>
            </article>

            <article>
              <h3 className="text-lg font-semibold text-white">Mission Runner & Data Schema</h3>
              <p className="mt-2 text-sm text-zinc-300">
                Data-driven mission state machine powering branching objectives, rewards, and systemic event hooks.
              </p>
              <CodeBlock>{missionSample}</CodeBlock>
            </article>
          </div>
        </Section>
      </main>
    </>
  );
}
