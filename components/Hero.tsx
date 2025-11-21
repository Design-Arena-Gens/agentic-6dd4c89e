import { ArrowLongRightIcon } from "@heroicons/react/24/outline";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-white/0 px-6 py-20 shadow-lg shadow-black/40">
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-neon/80">Project Codename: VAST</p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
          Open-World Action Sandbox Blueprint
        </h1>
        <p className="mt-6 text-lg text-zinc-300">
          A production-ready plan, modular architecture, and starter code for building a multi-platform sandbox
          experience inspired by GTA while enabling next-gen simulation, systemic gameplay, and live content updates.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="#tech"
            className="group inline-flex items-center gap-2 rounded-full bg-neon px-6 py-3 text-sm font-semibold uppercase tracking-wide text-night-sky transition hover:bg-white"
          >
            Explore Architecture
            <ArrowLongRightIcon className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
          <Link
            href="#samples"
            className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:border-white/40 hover:bg-white/5"
          >
            Review Sample Systems
          </Link>
        </div>
      </div>
      <div className="absolute -left-10 top-10 h-80 w-80 rounded-full bg-neon/10 blur-3xl" aria-hidden />
      <div className="absolute -bottom-10 right-0 h-64 w-64 rounded-full bg-dawn/20 blur-3xl" aria-hidden />
    </section>
  );
}
