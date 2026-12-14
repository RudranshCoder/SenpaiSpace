import { SearchX, HeartCrack, Inbox } from "lucide-react";
import { Link } from "react-router-dom";

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  icon?: "search" | "heart" | "inbox";
}

export default function EmptyState({
  title,
  description,
  actionLabel,
  actionHref,
  icon = "inbox",
}: EmptyStateProps) {
  const Icon = icon === "search" ? SearchX : icon === "heart" ? HeartCrack : Inbox;

  return (
    <div className="flex flex-col items-center justify-center text-center py-14 px-6 rounded-md border border-border bg-card/50">
      <div className="flex h-11 w-11 items-center justify-center rounded-md border border-border bg-secondary text-muted-foreground">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="mt-4 font-display text-lg font-bold text-foreground">{title}</h3>
      <p className="mt-1.5 text-sm text-muted-foreground max-w-sm">{description}</p>
      {actionLabel && actionHref && (
        <Link
          to={actionHref}
          className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
