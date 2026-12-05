/**
 * Rough build-cost ranges for the extension cost calculator.
 *
 * Rates are per m² of new floor area, excluding VAT, for the Southampton and South Hampshire area.
 * They were set in December 2026 from public UK cost guides (Homebuilding & Renovating, Checkatrade,
 * BestBuilders and Which?, all 2025/2026), which quote UK averages and say London and the South East run
 * about 25–35% higher. Hampshire outside London is placed at or slightly above the top of the UK averages.
 * Review these numbers at least once a year.
 */

export type ProjectTypeId = "single-storey" | "side-return" | "double-storey" | "loft-rooflight" | "loft-dormer" | "garage";
export type FinishId = "shell" | "standard" | "high";
export type Range = { low: number; high: number };

export type ProjectType = {
  id: ProjectTypeId;
  label: string;
  hint: string;
  /** Directory service slug used for the "see builders" link. */
  serviceSlug: string;
  rates: Record<FinishId, Range>;
};

export const projectTypes: ProjectType[] = [
  {
    id: "single-storey",
    label: "Single-storey rear extension",
    hint: "A ground-floor room built out from the back of the house.",
    serviceSlug: "extensions",
    rates: { shell: { low: 1400, high: 1800 }, standard: { low: 2200, high: 2800 }, high: { low: 2800, high: 3500 } },
  },
  {
    id: "side-return",
    label: "Side-return or wraparound extension",
    hint: "Fills the side alley, or wraps around the side and rear. More structural steel and glazing.",
    serviceSlug: "extensions",
    rates: { shell: { low: 1600, high: 2000 }, standard: { low: 2500, high: 3100 }, high: { low: 3100, high: 3800 } },
  },
  {
    id: "double-storey",
    label: "Double-storey extension",
    hint: "Two floors built together. Usually cheaper per m² because roof and foundations are shared.",
    serviceSlug: "extensions",
    rates: { shell: { low: 1300, high: 1700 }, standard: { low: 2000, high: 2600 }, high: { low: 2600, high: 3200 } },
  },
  {
    id: "loft-rooflight",
    label: "Loft conversion with roof windows",
    hint: "Velux-style windows set into the existing roof slope, no change to the roof shape.",
    serviceSlug: "loft-conversions",
    rates: { shell: { low: 900, high: 1200 }, standard: { low: 1300, high: 1800 }, high: { low: 1800, high: 2300 } },
  },
  {
    id: "loft-dormer",
    label: "Dormer loft conversion",
    hint: "A box-shaped dormer added to the roof for full headroom.",
    serviceSlug: "loft-conversions",
    rates: { shell: { low: 1300, high: 1700 }, standard: { low: 1800, high: 2400 }, high: { low: 2400, high: 3000 } },
  },
  {
    id: "garage",
    label: "Garage conversion",
    hint: "Turns an integral or attached garage into a habitable room.",
    serviceSlug: "extensions",
    rates: { shell: { low: 700, high: 950 }, standard: { low: 1000, high: 1400 }, high: { low: 1400, high: 1800 } },
  },
];

export const finishes: Array<{ id: FinishId; label: string; hint: string }> = [
  { id: "shell", label: "Shell only", hint: "Weathertight structure, roof and windows. You arrange the inside fit-out." },
  { id: "standard", label: "Standard finish", hint: "Plastered, wired, heated, with standard flooring and lighting. Ready to decorate." },
  { id: "high", label: "High spec", hint: "Large glazing or bi-folds, rooflights, more steelwork and premium finishes." },
];

export const addOns = {
  kitchen: { label: "New kitchen fitted in the new space", range: { low: 12000, high: 20000 } },
  bathroom: { label: "New bathroom, en-suite or WC", range: { low: 5000, high: 10000 } },
} as const;

/** Architect or designer, structural engineer, Building Control and planning fees as a share of build cost. */
export const PROFESSIONAL_FEES: Range = { low: 0.1, high: 0.15 };
export const CONTINGENCY = 0.1;
export const VAT_RATE = 0.2;
export const AREA_MIN = 10;
export const AREA_MAX = 60;

/** Launch areas where conservation-area and National Park rules tend to push up specification and price. */
export const AREA_UPLIFT: Record<string, number> = { winchester: 0.05, "new-forest": 0.05 };

export type EstimateInput = {
  projectType: ProjectTypeId;
  finish: FinishId;
  area: number;
  locationSlug: string;
  kitchen: boolean;
  bathroom: boolean;
  fees: boolean;
  includeVat: boolean;
};

export type Estimate = {
  build: Range;
  extras: Range;
  fees: Range;
  subtotal: Range;
  vat: Range;
  total: Range;
  contingency: Range;
  uplift: number;
  area: number;
};

const roundTo = (value: number, step = 500) => Math.round(value / step) * step;
const scale = (range: Range, factor: number): Range => ({ low: range.low * factor, high: range.high * factor });
const add = (...ranges: Range[]): Range => ({ low: ranges.reduce((sum, item) => sum + item.low, 0), high: ranges.reduce((sum, item) => sum + item.high, 0) });
const rounded = (range: Range): Range => ({ low: roundTo(range.low), high: roundTo(range.high) });

export function clampArea(value: number) {
  if (!Number.isFinite(value)) return 25;
  return Math.min(AREA_MAX, Math.max(AREA_MIN, Math.round(value)));
}

export function getProjectType(id: string | null | undefined) {
  return projectTypes.find((item) => item.id === id);
}

export function estimateCost(input: EstimateInput): Estimate {
  const type = getProjectType(input.projectType) ?? projectTypes[0];
  const area = clampArea(input.area);
  const uplift = AREA_UPLIFT[input.locationSlug] ?? 0;
  const build = scale(type.rates[input.finish], area * (1 + uplift));
  const extras = add(
    input.kitchen ? addOns.kitchen.range : { low: 0, high: 0 },
    input.bathroom ? addOns.bathroom.range : { low: 0, high: 0 },
  );
  const buildAndExtras = add(build, extras);
  const fees = input.fees ? { low: buildAndExtras.low * PROFESSIONAL_FEES.low, high: buildAndExtras.high * PROFESSIONAL_FEES.high } : { low: 0, high: 0 };
  const subtotal = add(buildAndExtras, fees);
  const vat = input.includeVat ? scale(subtotal, VAT_RATE) : { low: 0, high: 0 };
  const total = add(subtotal, vat);
  return {
    build: rounded(build),
    extras: rounded(extras),
    fees: rounded(fees),
    subtotal: rounded(subtotal),
    vat: rounded(vat),
    total: rounded(total),
    contingency: rounded(scale(total, CONTINGENCY)),
    uplift,
    area,
  };
}

export function formatPounds(value: number) {
  return `£${Math.round(value).toLocaleString("en-GB")}`;
}

export function formatRange(range: Range) {
  return `${formatPounds(range.low)} – ${formatPounds(range.high)}`;
}

/** Plain-text scope for the project brief tool. */
export function briefScopeFor(input: EstimateInput, estimate: Estimate) {
  const type = getProjectType(input.projectType) ?? projectTypes[0];
  const finish = finishes.find((item) => item.id === input.finish) ?? finishes[1];
  const extras = [input.kitchen && "a new kitchen", input.bathroom && "a new bathroom or WC"].filter(Boolean);
  const lines = [
    `${type.label}, about ${estimate.area} m², ${finish.label.toLowerCase()}.`,
    extras.length ? `Include ${extras.join(" and ")}.` : "",
    `Online estimate: ${formatRange(estimate.total)} ${input.includeVat ? "including VAT" : "plus VAT"}${input.fees ? ", including design and approval fees" : ", build only"}.`,
  ];
  return lines.filter(Boolean).join("\n");
}
