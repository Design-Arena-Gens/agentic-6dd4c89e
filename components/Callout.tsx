import { ReactNode } from "react";
import clsx from "clsx";

interface CalloutProps {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
  tone?: "info" | "success" | "warning";
}

const toneStyles: Record<NonNullable<CalloutProps["tone"]>, string> = {
  info: "border-neon/40 bg-neon/5 text-neon",
  success: "border-emerald-400/40 bg-emerald-400/10 text-emerald-200",
  warning: "border-orange-400/30 bg-orange-400/10 text-orange-200"
};

export function Callout({ title, children, icon, tone = "info" }: CalloutProps) {
  return (
    <div className={clsx("rounded-2xl border px-6 py-5 text-sm", toneStyles[tone])}>
      <div className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.25em]">
        {icon}
        {title}
      </div>
      <div className="mt-3 text-sm text-white/90">{children}</div>
    </div>
  );
}
