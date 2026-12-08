// Builds client/src/data/listing-facts.json: short "at a glance" facts for listing cards.
// Every fact is lifted from a sentence already in a profile's Unique_Profile_Summary
// (which records Companies House, FMB or company-website evidence). Nothing is inferred
// beyond what that sentence says. Re-run after builders.json changes:
//   node scripts/build-listing-facts.mjs
import { readFileSync, writeFileSync } from "node:fs";

const root = new URL("..", import.meta.url);
const builders = JSON.parse(readFileSync(new URL("client/src/data/builders.json", root), "utf8"));

const sentences = (text) => text.split(/(?<=[a-z0-9)’”][.;])\s+(?=[A-Z][a-z])/);
const FMB = /Federation of Master Builders|\bFMB\b/;
const FMB_LISTING = /\b(profile|listing|listed|lists|directory|member page|identifies|page)\b/i;
const NEGATIVE = /\b(no longer|not an?|inactive|dissolved|liquidation|struck off)\b/i;
const YEAR_PATTERNS = [
  [/\bincorporated (?:on \d{1,2} |in )?(?:[A-Z][a-z]+ )?((?:19|20)\d\d)\b/, "incorporated"],
  [/\b(?:established|founded|establishment)(?: in)? (?:[A-Z][a-z]+ )?((?:19|20)\d\d)\b/i, "established"],
  [/\bsince ((?:19|20)\d\d)\b/i, "established"],
];

const facts = {};
for (const builder of builders) {
  const entry = {};
  for (const sentence of sentences(builder.Unique_Profile_Summary)) {
    if (/Companies House/.test(sentence) && /\bactive\b/.test(sentence) && !NEGATIVE.test(sentence)) entry.companiesHouseActive = true;
    if (FMB.test(sentence) && FMB_LISTING.test(sentence) && !/\b(states|says|claims) that\b/i.test(sentence)) entry.fmbListed = true;
    if (!entry.since) {
      for (const [pattern, kind] of YEAR_PATTERNS) {
        const match = sentence.match(pattern);
        if (match) { entry.since = { year: Number(match[1]), source: kind === "incorporated" ? "Companies House" : "company" }; break; }
      }
    }
  }
  if (/no longer an FMB member|no longer a Federation of Master Builders member/i.test(builder.Unique_Profile_Summary)) delete entry.fmbListed;
  if (Object.keys(entry).length) facts[builder.slug] = entry;
}

writeFileSync(new URL("client/src/data/listing-facts.json", root), `${JSON.stringify(facts, null, 2)}\n`);
console.log(`Wrote facts for ${Object.keys(facts).length} of ${builders.length} profiles.`);
