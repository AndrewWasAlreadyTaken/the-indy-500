"use client";

import type { FormationType } from "@/types/game";
import { FORMATIONS } from "@/lib/formations";

interface FormationPickerProps {
  active: FormationType;
  onChange: (formation: FormationType) => void;
  disabled?: boolean;
}

export function FormationPicker({
  active,
  onChange,
  disabled = false,
}: FormationPickerProps) {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {FORMATIONS.map((formation) => {
        const isActive = formation.type === active;
        return (
          <button
            key={formation.type}
            type="button"
            disabled={disabled}
            title={formation.description}
            onClick={() => onChange(formation.type)}
            className={[
              "rounded-full border px-3 py-1.5 font-arcade text-[9px] uppercase tracking-wider transition-all sm:text-[10px]",
              isActive
                ? "border-cyan-300 bg-cyan-400/20 text-cyan-100 shadow-[0_0_14px_rgba(34,211,238,0.4)]"
                : "border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-zinc-200",
              disabled ? "cursor-not-allowed opacity-40" : "cursor-pointer",
            ].join(" ")}
          >
            {formation.label}
          </button>
        );
      })}
    </div>
  );
}
