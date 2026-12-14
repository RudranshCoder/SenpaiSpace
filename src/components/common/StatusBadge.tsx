import { cn } from "@/lib/utils";
import type { LibraryStatus, TitleStatus } from "@/types";

const statusClasses: Record<string, string> = {
  "Currently Airing": "border-primary/40 bg-primary/10 text-foreground",
  "Finished Airing": "border-border bg-card text-muted-foreground",
  "Not yet aired": "border-border bg-card text-muted-foreground",
  Publishing: "border-primary/40 bg-primary/10 text-foreground",
  Completed: "border-border bg-card text-muted-foreground",
  "On Hold": "border-border bg-card text-muted-foreground",
  Dropped: "border-destructive/40 bg-destructive/10 text-destructive-foreground",
};

export function StatusBadge({ status }: { status: TitleStatus | LibraryStatus }) {
  const label = status.replace(/_/g, " ");
  return (
    <span
      className={cn(
        "type-meta inline-flex items-center rounded-sm border px-2 py-0.5",
        statusClasses[status] || "border-border bg-card text-muted-foreground"
      )}
    >
      {label}
    </span>
  );
}
