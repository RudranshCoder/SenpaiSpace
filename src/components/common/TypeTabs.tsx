import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import type { TitleType } from "@/types";

const tabs: Array<{ type: TitleType | "all"; label: string; href: string }> = [
  { type: "all", label: "All Formats", href: "/browse" },
  { type: "anime", label: "Anime", href: "/anime" },
  { type: "manga", label: "Manga", href: "/manga" },
  { type: "manhwa", label: "Manhwa", href: "/manhwa" },
  { type: "manhua", label: "Manhua", href: "/manhua" },
  { type: "novel", label: "Light Novels", href: "/novels" },
];

interface TypeTabsProps {
  active?: TitleType | "all";
}

export default function TypeTabs({ active = "all" }: TypeTabsProps) {
  return (
    <div
      className="flex items-center gap-1 overflow-x-auto no-scrollbar border-b border-border"
      role="tablist"
      aria-label="Content type"
    >
      {tabs.map((tab) => {
        const isSelected = active === tab.type;
        return (
          <Link
            key={tab.href}
            to={tab.href}
            role="tab"
            aria-selected={isSelected}
            className={cn(
              "relative whitespace-nowrap px-4 py-2.5 text-sm font-medium transition-colors",
              isSelected
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {tab.label}
            {isSelected && (
              <span
                className="absolute inset-x-0 -bottom-px h-[2px] bg-primary"
                aria-hidden="true"
              />
            )}
          </Link>
        );
      })}
    </div>
  );
}
