import type { ReactNode } from "react";

interface SectionHeaderProps {
  title: string;
  description?: string;
  action?: ReactNode;
  id?: string;
}

export default function SectionHeader({
  title,
  description,
  action,
  id,
}: SectionHeaderProps) {
  return (
    <div
      className="flex flex-wrap items-end justify-between gap-4 pb-4 mb-6 border-b border-border/50"
      id={id}
    >
      <div>
        <h2 className="type-section">
          {title}
        </h2>
        {description && (
          <p className="mt-1.5 max-w-xl text-sm text-muted-foreground">
            {description}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}
