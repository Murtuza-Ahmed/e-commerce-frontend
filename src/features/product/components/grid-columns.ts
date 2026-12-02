// Shared count-aware grid logic (Phase 4A — audit M-1).
// Kept in its own module (not in ProductGrid.tsx) so the component file only
// exports a component — see react-refresh/only-export-components.
// The old grid fixed its columns per breakpoint (2 / 3 / 4) no matter how many
// products there were, so a 2-result search sat in a 4-column grid and a
// 9-item category left a lone card in its last row below `lg`.
// The column count now follows the actual product count at EVERY breakpoint:
//   * never more columns than products,
//   * never a lone card left alone in the last row (the picker below drops to
//     a column count whose last row holds 0 or 2+ cards),
//   * a single product is not a grid cell at all — the callers render it with
//     the editorial treatment (centered, width-capped) instead.
// One accepted trade-off, documented: a 10-item catalog at 4 columns keeps a
// 2-card last row at desktop. Forcing an exact fit there would mean a
// 2-column desktop shop, halving the density for two empty cells — a lone
// card is the defect, a 2-card row is not.
// All class names below are complete literal strings: Tailwind's JIT scanner
// only generates classes it can read literally, so no interpolation.

const BASE_COLS: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-4",
};
const SM_COLS: Record<number, string> = {
  1: "sm:grid-cols-1",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-4",
};
const LG_COLS: Record<number, string> = {
  1: "lg:grid-cols-1",
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
};
const SM_SPAN: Record<number, string> = {
  1: "sm:col-span-1",
  2: "sm:col-span-2",
  3: "sm:col-span-3",
  4: "sm:col-span-4",
};
const LG_SPAN: Record<number, string> = {
  1: "lg:col-span-1",
  2: "lg:col-span-2",
  3: "lg:col-span-3",
  4: "lg:col-span-4",
};

// Largest column count <= cap whose last row is NOT a lone card
// (remainder 0, or >= 2). Falls back to cap when no count avoids it
// (only for counts like 7 at the sm breakpoint).
function pickColumns(count: number, cap: number): number {
  const max = Math.min(cap, count);
  for (let c = max; c >= 2; c--) {
    const r = count % c;
    if (r === 0 || r >= 2) return c;
  }
  return max;
}

export interface CountAwareGrid {
  gridClass: string;
  /** Class for the LAST item only, when it would otherwise sit alone in its
   *  row — it spans the full row at that breakpoint. "" when not needed. */
  lastItemSpanClass: string;
}

export function countAwareGrid(count: number, maxColumns: 2 | 3 | 4): CountAwareGrid {
  const maxima = {
    2: { base: 2, sm: 2, lg: 2 },
    3: { base: 2, sm: 3, lg: 3 },
    4: { base: 2, sm: 3, lg: 4 },
  }[maxColumns];
  const base = pickColumns(count, maxima.base);
  const sm = pickColumns(count, maxima.sm);
  const lg = pickColumns(count, maxima.lg);
  const gridClass = `${BASE_COLS[base]} ${SM_COLS[sm]} ${LG_COLS[lg]}`;

  // A lone last card spans the full row at that breakpoint only.
  const loneBase = count > 1 && count % base === 1;
  const loneSm = count > 1 && count % sm === 1;
  const loneLg = count > 1 && count % lg === 1;
  const span: string[] = [];
  if (loneBase) span.push("col-span-2");
  if (loneSm) span.push(SM_SPAN[sm]);
  else if (loneBase) span.push("sm:col-span-1");
  if (loneLg) span.push(LG_SPAN[lg]);
  else if (loneBase || loneSm) span.push("lg:col-span-1");

  return { gridClass, lastItemSpanClass: span.join(" ") };
}
