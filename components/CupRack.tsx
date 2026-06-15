"use client";

import type { FormationType } from "@/types/game";
import { formationRows } from "@/lib/formations";

type Accent = "fuchsia" | "cyan";

interface CupRackProps {
  formation: FormationType;
  cups: boolean[];
  accent: Accent;
  onHit?: (cupIndex: number) => void;
  size?: "sm" | "md";
}

const ACCENT_RING: Record<Accent, string> = {
  fuchsia:
    "border-fuchsia-400 bg-fuchsia-500/15 text-fuchsia-200 shadow-[0_0_14px_rgba(217,70,239,0.45)] hover:bg-fuchsia-500/30",
  cyan: "border-cyan-400 bg-cyan-400/15 text-cyan-100 shadow-[0_0_14px_rgba(34,211,238,0.45)] hover:bg-cyan-400/30",
};

export function CupRack({
  formation,
  cups,
  accent,
  onHit,
  size = "md",
}: CupRackProps) {
  const rows = formationRows(formation, cups.length);
  const dimension =
    size === "sm" ? "h-7 w-7 text-[10px]" : "h-11 w-11 text-xs sm:h-12 sm:w-12";

  let cursor = 0;

  if (cups.length === 0) {
    return (
      <p className="font-arcade text-[10px] uppercase tracking-widest text-zinc-600">
        Table cleared
      </p>
    );
  }

  return (
    <div className="flex flex-col items-center gap-1.5 sm:gap-2">
      {rows.map((rowCount, rowIndex) => {
        const start = cursor;
        cursor += rowCount;
        return (
          <div key={rowIndex} className="flex gap-1.5 sm:gap-2">
            {Array.from({ length: rowCount }).map((_, i) => {
              const cupIndex = start + i;
              const hit = cups[cupIndex];
              const interactive = Boolean(onHit) && !hit;

              return (
                <button
                  key={cupIndex}
                  type="button"
                  disabled={!interactive}
                  aria-label={hit ? `Cup ${cupIndex + 1} sunk` : `Sink cup ${cupIndex + 1}`}
                  aria-pressed={hit}
                  onClick={interactive ? () => onHit?.(cupIndex) : undefined}
                  className={[
                    "flex items-center justify-center rounded-full border-2 font-arcade leading-none transition-all duration-150",
                    dimension,
                    hit
                      ? "border-zinc-700 bg-zinc-800/70 text-zinc-600 line-through"
                      : ACCENT_RING[accent],
                    interactive
                      ? "cursor-pointer hover:scale-110 active:scale-95"
                      : "cursor-default",
                  ].join(" ")}
                >
                  {cupIndex + 1}
                </button>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
