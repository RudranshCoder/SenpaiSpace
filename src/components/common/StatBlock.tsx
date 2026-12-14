import type { ReactNode } from "react";

interface StatBlockProps {
  label: string;
  value: ReactNode;
  hint?: string;
}

export default function StatBlock({ label, value, hint }: StatBlockProps) {
  return (
    <div className="border-t border-border/70 pt-3">
      <p className="type-meta">{label}</p>
      <p className="mt-2 font-display text-2xl font-bold tabular-nums text-foreground sm:text-3xl">
        {value}
      </p>
      {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}
