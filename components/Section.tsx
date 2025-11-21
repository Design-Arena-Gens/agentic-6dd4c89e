import { ReactNode } from "react";
import clsx from "clsx";

interface SectionProps {
  id: string;
  title: string;
  subtitle?: string;
  className?: string;
  children: ReactNode;
}

export function Section({ id, title, subtitle, className, children }: SectionProps) {
  return (
    <section id={id} className={clsx("scroll-mt-24", className)}>
      <header className="mb-10 max-w-4xl">
        <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>
        {subtitle ? (
          <p className="mt-2 text-base text-zinc-300 sm:text-lg">{subtitle}</p>
        ) : null}
      </header>
      <div className="space-y-6 text-zinc-200">{children}</div>
    </section>
  );
}
