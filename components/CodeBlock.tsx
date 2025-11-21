import { ReactNode } from "react";
import clsx from "clsx";

interface CodeBlockProps {
  language?: string;
  children: ReactNode;
}

export function CodeBlock({ language = "ts", children }: CodeBlockProps) {
  return (
    <pre className={clsx("overflow-x-auto rounded-2xl border border-white/10 bg-black/60 p-5 text-sm leading-relaxed text-slate-100 shadow-inner shadow-black/50")}
    >
      <code className={`language-${language}`}>{children}</code>
    </pre>
  );
}
