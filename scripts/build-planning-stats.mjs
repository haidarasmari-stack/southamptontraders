// Builds client/src/data/planning-stats.json from the MHCLG "Live tables on planning
// application statistics" open data CSVs (PS1 and PS2, full datasets).
// Download both files from
// https://www.gov.uk/government/statistical-data-sets/live-tables-on-planning-application-statistics
// then run: node scripts/build-planning-stats.mjs PS1.csv PS2.csv
// Data: Open Government Licence v3.0.
import { readFileSync, writeFileSync } from "node:fs";

const [ps1Path, ps2Path] = process.argv.slice(2);
if (!ps1Path || !ps2Path) {
  console.error("Usage: node scripts/build-planning-stats.mjs <PS1.csv> <PS2.csv>");
  process.exit(1);
}

/** Councils covering the directory's areas, in display order. */
const COUNCILS = [
  { name: "Southampton", label: "Southampton City Council", covers: "Southampton (SO14 to SO19)" },
  { name: "Eastleigh", label: "Eastleigh Borough Council", covers: "Eastleigh, Chandler's Ford, Hedge End, West End" },
  { name: "Fareham", label: "Fareham Borough Council", covers: "Fareham, Locks Heath, Portchester, part of Whiteley" },
  { name: "Winchester", label: "Winchester City Council", covers: "Winchester, Bishop's Waltham, Wickham" },
  { name: "Test Valley", label: "Test Valley Borough Council", covers: "Romsey, North Baddesley, Andover" },
  { name: "New Forest", label: "New Forest District Council", covers: "Totton, the Waterside, Lymington, Ringwood (outside the National Park)" },
];
const QUARTERS = 8;

function parseCsv(text) {
  const rows = [];
  let row = [], field = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); rows.push(row); row = []; field = "";
    } else field += c;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  return rows;
}

function load(path) {
  const rows = parseCsv(readFileSync(path, "latin1"));
  const headerIndex = rows.findIndex((row) => row[0] === "Region" && row[1] === "LPANM");
  if (headerIndex < 0) throw new Error(`No header row in ${path}`);
  const header = rows[headerIndex];
  return rows.slice(headerIndex + 1).filter((row) => row.length >= header.length - 1).map((row) => Object.fromEntries(header.map((key, i) => [key, row[i] ?? ""])));
}

const num = (value) => {
  const n = Number(String(value).replace(/,/g, "").trim());
  return Number.isFinite(n) && String(value).trim() !== "" ? n : null;
};
const quarterKey = (q) => { const [y, n] = q.split(" Q"); return Number(y) * 10 + Number(n); };

const ps1 = load(ps1Path);
const ps2 = load(ps2Path);
const englandQuarters = [...new Set(ps2.map((row) => row.Quarter))].filter(Boolean).sort((a, b) => quarterKey(a) - quarterKey(b));
const quarters = englandQuarters.slice(-QUARTERS);

function pick(row, cols) {
  return Object.fromEntries(Object.entries(cols).map(([key, col]) => {
    if (!(col in row)) throw new Error(`Missing column: ${col}`);
    return [key, num(row[col])];
  }));
}

const PS2_COLS = {
  householdDecisions: "Total decisions; (other) householder developments (all)",
  householdGranted: "Total granted; (other) householder developments (all)",
  householdRefused: "Total refused; (other) householder developments (all)",
  householdWithin8Weeks: "Total decided within 8 weeks; (other) householder developments (excluding PAs)",
  householdPaDecisions: "Total decisions; (other) householder developments (PAs only)",
  householdPaInTime: "Total decisions in time; (other) householder developments (PAs only)",
  allDecisions: "Total decisions; grand total (all)",
  allGranted: "Total granted; grand total (all)",
  allRefused: "Total refused; grand total (all)",
  minorDwellingDecisions: "Total decisions; minor dwellings (all)",
  minorDwellingGranted: "Total granted; minor dwellings (all)",
  minorDwellingRefused: "Total refused; minor dwellings (all)",
};
const PS1_COLS = {
  received: "Applications received",
  decided: "Applications decided",
  largerExtensionNotRequired: "PDR; Large householder extension prior approval not required",
  largerExtensionGranted: "PDR; Large householder extension granted",
  largerExtensionRefused: "PDR; Large householder extension refused",
};

function series(name, region) {
  const match = (row) => row.LPANM === name && (!region || row.Region === region);
  return quarters.map((quarter) => {
    const a = ps2.filter((row) => match(row) && row.Quarter === quarter);
    const b = ps1.filter((row) => match(row) && row.Quarter === quarter);
    if (a.length > 1 || b.length > 1) throw new Error(`Duplicate rows for ${name} ${quarter}`);
    return { quarter, ...(a[0] ? pick(a[0], PS2_COLS) : {}), ...(b[0] ? pick(b[0], PS1_COLS) : {}) };
  });
}

/** England totals: sum every local planning authority row per quarter. */
function englandSeries() {
  const keys = [...Object.keys(PS2_COLS), ...Object.keys(PS1_COLS)];
  return quarters.map((quarter) => {
    const total = Object.fromEntries(keys.map((key) => [key, 0]));
    for (const [rows, cols] of [[ps2, PS2_COLS], [ps1, PS1_COLS]]) {
      for (const row of rows) {
        if (row.Quarter !== quarter) continue;
        for (const [key, col] of Object.entries(cols)) total[key] += num(row[col]) ?? 0;
      }
    }
    return { quarter, ...total };
  });
}

const councils = COUNCILS.map((council) => {
  const data = series(council.name, "South East");
  if (!data.some((q) => q.householdDecisions)) throw new Error(`No data for ${council.name}`);
  return { ...council, quarters: data };
});

const out = {
  source: "Ministry of Housing, Communities and Local Government, Live tables on planning application statistics (PS1 and PS2 open data)",
  sourceUrl: "https://www.gov.uk/government/statistical-data-sets/live-tables-on-planning-application-statistics",
  licence: "Open Government Licence v3.0",
  latestQuarter: quarters.at(-1),
  quarters,
  councils,
  england: englandSeries(),
};
writeFileSync(new URL("../client/src/data/planning-stats.json", import.meta.url), JSON.stringify(out, null, 1) + "\n");
console.log(`Wrote ${councils.length} councils, ${quarters[0]} to ${quarters.at(-1)}`);
