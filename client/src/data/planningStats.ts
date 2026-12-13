import stats from "./planning-stats.json";

/** Householder and overall planning figures for the councils that cover the directory's areas. */
export const PLANNING_TRACKER_PATH = "/guides/southampton-planning-tracker";
export const PLANNING_TRACKER_PUBLISHED = "2026-12-13";
export const PLANNING_SOURCE = { name: stats.source, url: stats.sourceUrl, licence: stats.licence };

type QuarterRow = (typeof stats.england)[number];
type Num = number | null | undefined;

const sum = (rows: Partial<Record<string, Num | string>>[], key: string) => rows.reduce<number>((total, row) => total + (typeof row[key] === "number" ? (row[key] as number) : 0), 0);
const pct = (part: number, whole: number) => (whole > 0 ? Math.round((part / whole) * 1000) / 10 : null);

/** "2026 Q2" -> "April to June 2026". */
export function quarterLabel(quarter: string) {
  const [year, q] = quarter.split(" Q");
  const months = ["January to March", "April to June", "July to September", "October to December"][Number(q) - 1];
  return `${months} ${year}`;
}

/** "2026 Q2" -> "June 2026": the end of the quarter. */
export function quarterEnd(quarter: string) {
  const [year, q] = quarter.split(" Q");
  return `${["March", "June", "September", "December"][Number(q) - 1]} ${year}`;
}

export interface PlanningSummary {
  householdDecisions: number;
  householdGranted: number;
  householdRefused: number;
  householdApproval: number | null;
  householdOnTime: number | null;
  householdExtensionShare: number | null;
  received: number;
  allApproval: number | null;
  largerExtensions: number;
  largerExtensionsRefused: number;
}

function summarise(rows: Partial<Record<string, Num | string>>[]): PlanningSummary {
  const decisions = sum(rows, "householdDecisions");
  const granted = sum(rows, "householdGranted");
  const refused = sum(rows, "householdRefused");
  const onTime = sum(rows, "householdWithin8Weeks") + sum(rows, "householdPaInTime");
  const allGranted = sum(rows, "allGranted");
  const allRefused = sum(rows, "allRefused");
  const largerRefused = sum(rows, "largerExtensionRefused");
  return {
    householdDecisions: decisions,
    householdGranted: granted,
    householdRefused: refused,
    householdApproval: pct(granted, granted + refused),
    householdOnTime: pct(onTime, decisions),
    householdExtensionShare: pct(sum(rows, "householdPaDecisions"), decisions),
    received: sum(rows, "received"),
    allApproval: pct(allGranted, allGranted + allRefused),
    largerExtensions: sum(rows, "largerExtensionNotRequired") + sum(rows, "largerExtensionGranted") + largerRefused,
    largerExtensionsRefused: largerRefused,
  };
}

/** The latest four quarters: a full year. */
const lastYear = <T,>(rows: T[]) => rows.slice(-4);

/** "2025 Q3" -> "July 2025": the start of the quarter. */
export function quarterStart(quarter: string) {
  const [year, q] = quarter.split(" Q");
  return `${["January", "April", "July", "October"][Number(q) - 1]} ${year}`;
}

export const yearRange = { from: quarterStart(lastYear(stats.quarters)[0]), to: quarterEnd(stats.latestQuarter) };
export const latestQuarter = stats.latestQuarter;

export function councilRows() {
  return stats.councils.map((council) => ({
    name: council.name,
    label: council.label,
    covers: council.covers,
    year: summarise(lastYear(council.quarters)),
    previousYear: summarise(council.quarters.slice(-8, -4)),
  }));
}

export function englandSummary() {
  return summarise(lastYear(stats.england as QuarterRow[]));
}

export function quarterlyRows(councilName: string) {
  const council = stats.councils.find((item) => item.name === councilName);
  if (!council) return [];
  return council.quarters.map((row) => ({ quarter: row.quarter, label: quarterLabel(row.quarter), ...summarise([row]) }));
}
