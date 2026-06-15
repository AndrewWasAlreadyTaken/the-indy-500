import type { FormationType } from "@/types/game";

export interface FormationOption {
  type: FormationType;
  label: string;
  description: string;
}

export const FORMATIONS: FormationOption[] = [
  { type: "triangle", label: "Triangle", description: "Classic pyramid rack" },
  { type: "diamond", label: "Diamond", description: "Centred diamond rack" },
  { type: "line", label: "Line", description: "Single straight row" },
  { type: "custom", label: "Custom", description: "Free-form grid" },
];

export function formationLabel(type: FormationType): string {
  return FORMATIONS.find((f) => f.type === type)?.label ?? type;
}

/**
 * Returns the cups-per-row layout for a formation rendering `count` cups.
 * Cups are assigned sequential indices when the rows are flattened top-to-bottom.
 */
export function formationRows(type: FormationType, count: number): number[] {
  if (count <= 0) return [];
  switch (type) {
    case "triangle":
      return triangleRows(count);
    case "diamond":
      return diamondRows(count);
    case "line":
      return [count];
    case "custom":
      return customRows(count);
    default:
      return [count];
  }
}

function triangleRows(count: number): number[] {
  const rows: number[] = [];
  let width = 1;
  let remaining = count;
  while (remaining > 0) {
    const take = Math.min(width, remaining);
    rows.push(take);
    remaining -= take;
    width += 1;
  }
  // Widest row on top to match the classic rack rendering (4 / 3 / 2 / 1).
  return rows.reverse();
}

function diamondRows(count: number): number[] {
  // Largest centred diamond (1..k..1) that fits, then any remainder on a final row.
  let k = 1;
  while ((k + 1) * (k + 1) <= count) k += 1;

  const rows: number[] = [];
  for (let i = 1; i <= k; i += 1) rows.push(i);
  for (let i = k - 1; i >= 1; i -= 1) rows.push(i);

  const remainder = count - k * k;
  if (remainder > 0) rows.push(remainder);
  return rows;
}

function customRows(count: number): number[] {
  const rows: number[] = [];
  let remaining = count;
  while (remaining > 0) {
    const take = Math.min(4, remaining);
    rows.push(take);
    remaining -= take;
  }
  return rows;
}
