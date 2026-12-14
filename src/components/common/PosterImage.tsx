import { useEffect, useMemo, useState } from "react";
import { ImageOff } from "lucide-react";
import { cn } from "@/lib/utils";

interface PosterImageProps {
  src?: string | null;
  fallbacks?: string[] | null;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: "lazy" | "eager";
}

function isUsableSource(source: string | null | undefined): source is string {
  return Boolean(source && /^https?:\/\//i.test(source.trim()));
}

export default function PosterImage({
  src,
  fallbacks,
  alt,
  className,
  imgClassName,
  loading = "lazy",
}: PosterImageProps) {
  const sources = useMemo(
    () => Array.from(new Set([src, ...(fallbacks || [])].filter(isUsableSource))),
    [fallbacks, src]
  );
  const sourceKey = sources.join("|");
  const [failedSources, setFailedSources] = useState<string[]>([]);

  useEffect(() => {
    setFailedSources([]);
  }, [sourceKey]);

  const currentIndex = Math.min(failedSources.length, Math.max(sources.length - 1, 0));
  const currentSource = sources[currentIndex];
  const exhausted = sources.length === 0 || failedSources.length >= sources.length;

  const handleError = () => {
    if (!currentSource || failedSources.includes(currentSource)) return;
    setFailedSources((previous) => [...previous, currentSource]);
  };

  return (
    <div className={cn("relative overflow-hidden bg-secondary", className)}>
      {exhausted ? (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-secondary text-muted-foreground p-2 text-center"
          aria-label={`${alt} poster unavailable`}
        >
          <ImageOff className="h-6 w-6 opacity-60" />
          <span className="type-meta">No cover</span>
        </div>
      ) : (
        <img
          key={currentSource}
          src={currentSource}
          alt={alt}
          loading={loading}
          decoding="async"
          onError={handleError}
          className={cn("h-full w-full object-cover", imgClassName)}
        />
      )}
    </div>
  );
}
