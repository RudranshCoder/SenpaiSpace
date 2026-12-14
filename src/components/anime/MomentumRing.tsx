import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { allTitles } from "@/data/catalog";
import PosterImage from "@/components/common/PosterImage";
import { displayTitle, formatYear, seriesKey, typeLabel } from "@/lib/title";
import type { Title } from "@/types";

/** Shuffle the catalogue, then keep one title per series name. */
function pickRingTitles(limit: number): Title[] {
  const pool = [...allTitles];

  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  const seen = new Set<string>();
  const picks: Title[] = [];

  for (const title of pool) {
    const key = seriesKey(title);
    if (seen.has(key)) continue;
    seen.add(key);
    picks.push(title);
    if (picks.length === limit) break;
  }

  return picks;
}

const RING_SIZE = 10;

/**
 * Ring of covers on a cylinder. Drag to spin it, release to let it coast, and
 * it clicks onto the nearest cover as it slows. Cards blur with speed, and the
 * caption names the cover that faces you.
 */
export default function MomentumRing() {
  const navigate = useNavigate();
  // New covers on every page load, so a refresh opens a new random set.
  const items = useMemo(() => pickRingTitles(RING_SIZE), []);
  const step = 360 / Math.max(items.length, 1);

  const ringRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  const rotation = useRef(0);
  const velocity = useRef(0);
  const dragging = useRef(false);
  const moved = useRef(false);
  const lastX = useRef(0);
  const lastTime = useRef(0);
  const [front, setFront] = useState(0);
  const reduceMotion = useRef(
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  const nearestStop = useCallback((value: number) => Math.round(value / step) * step, [step]);

  useEffect(() => {
    let frame = 0;
    let previous = performance.now();

    const paint = (now: number) => {
      const dt = Math.min((now - previous) / 1000, 0.05);
      previous = now;

      if (!dragging.current) {
        rotation.current += velocity.current * dt;
        velocity.current *= Math.exp(-2.4 * dt);

        if (Math.abs(velocity.current) < 14) {
          const target = nearestStop(rotation.current);
          rotation.current += (target - rotation.current) * Math.min(1, dt * 9);
          if (Math.abs(target - rotation.current) < 0.05) {
            rotation.current = target;
            velocity.current = 0;
          }
        }
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `rotateY(${rotation.current}deg)`;
      }

      const blur = reduceMotion.current ? 0 : Math.min(5, Math.abs(velocity.current) / 55);
      for (const card of cardRefs.current) {
        if (card) card.style.filter = blur > 0.1 ? `blur(${blur.toFixed(2)}px)` : "none";
      }

      const count = items.length;
      const index = ((Math.round(-rotation.current / step) % count) + count) % count;
      setFront((current) => (current === index ? current : index));

      frame = requestAnimationFrame(paint);
    };

    frame = requestAnimationFrame(paint);
    return () => cancelAnimationFrame(frame);
  }, [items.length, nearestStop, step]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    moved.current = false;
    lastX.current = event.clientX;
    lastTime.current = performance.now();
    velocity.current = 0;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    const now = performance.now();
    const dx = event.clientX - lastX.current;
    const dt = Math.max((now - lastTime.current) / 1000, 0.016);
    if (Math.abs(dx) > 3) moved.current = true;

    rotation.current += dx * 0.35;
    velocity.current = (dx * 0.35) / dt;

    lastX.current = event.clientX;
    lastTime.current = now;
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    dragging.current = false;
    event.currentTarget.releasePointerCapture(event.pointerId);
    if (reduceMotion.current) {
      rotation.current = nearestStop(rotation.current);
      velocity.current = 0;
    }
    if (moved.current) return;

    // Pointer capture sends the click to this container, so the cover link under
    // the pointer never gets it. Open that cover here when the pointer did not drag.
    const node = document.elementFromPoint(event.clientX, event.clientY);
    const link = node?.closest<HTMLElement>("[data-ring-href]");
    const href = link?.dataset.ringHref;
    if (href) navigate(href);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? -1 : 1;
    velocity.current = direction * 140;
  };

  if (items.length === 0) return null;

  const frontTitle = items[front];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Momentum ring of covers"
      className="relative overflow-hidden border-b border-border/60"
    >
      <div className="container pt-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm text-muted-foreground">
              Drag to spin. It settles on a cover.
            </p>
          </div>
          <p className="type-meta tabular-nums" aria-live="polite">
            {String(front + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
          </p>
        </div>
      </div>

      <div
        tabIndex={0}
        role="group"
        aria-roledescription="slides"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        className="relative mt-4 h-[260px] cursor-grab touch-pan-y select-none outline-none active:cursor-grabbing focus-visible:ring-1 focus-visible:ring-primary/60 sm:h-[330px] [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] [--ring-r:220px] sm:[--ring-r:320px]"
        style={{ perspective: "1300px" }}
      >
        <div
          ref={ringRef}
          className="absolute inset-0 [transform-style:preserve-3d]"
          style={{ transform: "rotateY(0deg)" }}
        >
          {items.map((item, index) => (
            <div
              key={`${item.type}-${item.id}`}
              ref={(node) => {
                cardRefs.current[index] = node;
              }}
              className="absolute left-1/2 top-1/2 w-[100px] sm:w-[136px]"
              style={{
                transform: `translate(-50%, -50%) rotateY(${index * step}deg) translateZ(var(--ring-r))`,
                backfaceVisibility: "hidden",
                transition: "none",
              }}
            >
              <div
                data-ring-href={`/${item.type}/${item.id}`}
                className="block cursor-pointer overflow-hidden rounded-sm border border-border/70 bg-card"
                style={{ aspectRatio: "2 / 3" }}
              >
                <PosterImage
                  src={item.image}
                  fallbacks={item.imageFallbacks}
                  alt=""
                  className="h-full w-full"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="container pb-10 pt-1">
        <p className="type-meta">
          {typeLabel(frontTitle.type)} · {formatYear(frontTitle.year)}
        </p>
        <Link
          to={`/${frontTitle.type}/${frontTitle.id}`}
          className="inline-block max-w-full truncate font-display text-xl font-semibold text-foreground transition-colors hover:text-primary"
        >
          {displayTitle(frontTitle)}
        </Link>
      </div>
    </section>
  );
}
