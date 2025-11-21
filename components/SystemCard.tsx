import { ReactNode } from "react";

interface SystemCardProps {
  title: string;
  description: string;
  items: string[];
  footer?: ReactNode;
}

export function SystemCard({ title, description, items, footer }: SystemCardProps) {
  return (
    <article className="rounded-3xl border border-white/10 bg-white/5/10 p-6 backdrop-blur transition hover:border-neon/40 hover:bg-white/10">
      <h3 className="text-xl font-semibold text-white">{title}</h3>
      <p className="mt-3 text-sm text-zinc-300">{description}</p>
      <ul className="mt-4 space-y-2 text-sm text-zinc-200">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neon" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      {footer ? <div className="mt-4 text-xs text-zinc-400">{footer}</div> : null}
    </article>
  );
}
