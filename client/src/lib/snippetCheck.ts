/**
 * Google search result checker for trades businesses. It previews how a page title and meta description
 * may look in Google and scores them against simple, written rules. Google can rewrite titles and
 * descriptions, so this checks what you control, not what Google will show. Pure functions only.
 */

export type SnippetInput = { title: string; description: string; url: string; businessName: string; town: string; trade: string };

export type SnippetCheck = { id: string; pass: boolean; label: string; fix?: string; weight: number };

export const TITLE_MAX = 60;
export const DESCRIPTION_MIN = 70;
export const DESCRIPTION_MAX = 160;

/** Words that show what a trades business does. Used when no trade is typed in. */
const TRADE_WORDS = ["builder", "builders", "building", "roofer", "roofing", "plumber", "plumbing", "electrician", "electrical", "plasterer", "plastering", "bricklayer", "brickwork", "carpenter", "joiner", "joinery", "decorator", "painter", "landscaper", "landscaping", "arborist", "arboriculture", "extension", "extensions", "loft", "kitchen", "kitchens", "bathroom", "bathrooms", "groundworks", "scaffolding", "tiler", "tiling", "gas", "heating", "boiler", "glazing", "windows", "fencing", "driveways", "paving", "renovation", "renovations", "handyman"];
const ACTION_WORDS = /\b(call|phone|ring|contact|get a (free )?quote|book|request|enquire|message|email|visit|see|view|compare)\b/i;
const PHONE = /(\+44\s?|0)\d[\d\s]{8,12}\d/;
const GENERIC_TITLES = /^(home|homepage|welcome|untitled|index|new page|about|contact)$/i;

const lower = (value: string) => value.toLowerCase();
const words = (value: string) => lower(value).match(/[a-z0-9']+/g) ?? [];

/** Roughly how Google cuts a title or description that is too long: at a word boundary, with an ellipsis. */
export function truncateForPreview(text: string, max: number) {
  const clean = text.trim().replace(/\s+/g, " ");
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const atWord = cut.replace(/\s+\S*$/, "");
  return `${(atWord.length > max * 0.6 ? atWord : cut).replace(/[\s,.;:|–-]+$/, "")} …`;
}

/** Shows a URL the way Google does: domain, then path parts separated by ›. */
export function displayUrl(url: string) {
  const trimmed = url.trim();
  if (!trimmed) return "yourwebsite.co.uk";
  try {
    const parsed = new URL(/^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`);
    const parts = parsed.pathname.split("/").filter(Boolean);
    return [parsed.hostname.replace(/^www\./, ""), ...parts].join(" › ");
  } catch {
    return trimmed;
  }
}

function isMostlyCapitals(text: string) {
  const letters = text.replace(/[^A-Za-z]/g, "");
  return letters.length >= 8 && letters.replace(/[^A-Z]/g, "").length / letters.length > 0.7;
}

function repeatedWord(text: string) {
  const seen = new Set<string>();
  for (const word of words(text)) {
    if (word.length < 4) continue;
    if (seen.has(word)) return word;
    seen.add(word);
  }
  return undefined;
}

export function checkSnippet(input: SnippetInput): SnippetCheck[] {
  const title = input.title.trim();
  const description = input.description.trim();
  const titleLower = lower(title);
  const trade = input.trade.trim();
  const tradeFound = trade ? words(trade).some((word) => word.length > 2 && titleLower.includes(word.replace(/s$/, ""))) : words(title).some((word) => TRADE_WORDS.includes(word));
  const townFound = input.town.trim() ? titleLower.includes(lower(input.town.trim())) : false;
  const nameWords = words(input.businessName).filter((word) => !["ltd", "limited", "the", "and", "plc", "llp"].includes(word));
  const nameFound = nameWords.length ? nameWords.some((word) => titleLower.includes(word)) : false;
  const repeat = repeatedWord(title);

  return [
    { id: "title-present", weight: 15, pass: title.length > 0 && !GENERIC_TITLES.test(title), label: "The page has a real title", fix: "Replace titles like \"Home\" or \"Welcome\" with what you do and where." },
    { id: "title-length", weight: 10, pass: title.length > 0 && title.length <= TITLE_MAX, label: `Title is ${TITLE_MAX} characters or fewer (${title.length})`, fix: "Shorten the title so Google does not cut it off. Put the most important words first." },
    { id: "title-short", weight: 5, pass: title.length >= 30, label: "Title is long enough to say what you do and where", fix: "Use at least 30 characters: your trade, your town and your business name." },
    { id: "title-trade", weight: 15, pass: tradeFound, label: "Title says what you do", fix: trade ? `Add "${trade}" to the title.` : "Add your trade, such as \"Builder\" or \"Roofer\", to the title." },
    { id: "title-town", weight: 15, pass: townFound, label: input.town.trim() ? `Title includes "${input.town.trim()}"` : "Title includes your town", fix: input.town.trim() ? `Add "${input.town.trim()}" to the title. Most people search for a trade plus a place.` : "Type your town above, and include it in the title." },
    { id: "title-name", weight: 5, pass: nameFound, label: "Title includes your business name", fix: "Add your business name, usually at the end after a | or –." },
    { id: "title-caps", weight: 5, pass: !isMostlyCapitals(title), label: "Title is not in capital letters", fix: "Write the title in normal case. Capitals are harder to read and look like shouting." },
    { id: "title-repeat", weight: 5, pass: !repeat, label: "Title does not repeat words", fix: repeat ? `"${repeat}" appears twice. Use the space for something else, like your town.` : undefined },
    { id: "desc-present", weight: 10, pass: description.length >= DESCRIPTION_MIN, label: `Description is at least ${DESCRIPTION_MIN} characters (${description.length})`, fix: "Write a sentence or two about what you do, where, and how to get in touch." },
    { id: "desc-length", weight: 5, pass: description.length > 0 && description.length <= DESCRIPTION_MAX, label: `Description is ${DESCRIPTION_MAX} characters or fewer`, fix: "Shorten it so the key points are not cut off." },
    { id: "desc-action", weight: 5, pass: ACTION_WORDS.test(description), label: "Description asks people to do something", fix: "Add a call to action, such as \"Call for a free quote\"." },
    { id: "desc-phone", weight: 5, pass: PHONE.test(description), label: "Description includes a phone number", fix: "Add your phone number. Many people searching for a tradesperson want to call straight away." },
  ];
}

export function snippetScore(checks: SnippetCheck[]) {
  const total = checks.reduce((sum, check) => sum + check.weight, 0);
  const earned = checks.reduce((sum, check) => sum + (check.pass ? check.weight : 0), 0);
  return total ? Math.round((earned / total) * 100) : 0;
}

/** A starting point the trader can edit: "Roofer in Eastleigh | Free Quotes | Smith Roofing". */
export function suggestTitle(input: Pick<SnippetInput, "businessName" | "town" | "trade">) {
  const trade = input.trade.trim() || "Builder";
  const tradeCased = trade.charAt(0).toUpperCase() + trade.slice(1);
  const town = input.town.trim() || "Southampton";
  const name = input.businessName.trim();
  const options = [
    name && `${tradeCased} in ${town} | Free Quotes | ${name}`,
    name && `${tradeCased} in ${town} | ${name}`,
    `${tradeCased} in ${town} | Free Quotes`,
    `${tradeCased} in ${town}`,
  ].filter(Boolean) as string[];
  return options.find((option) => option.length <= TITLE_MAX) ?? options[options.length - 1].slice(0, TITLE_MAX);
}

export function suggestDescription(input: Pick<SnippetInput, "businessName" | "town" | "trade">, phone = "") {
  const trade = (input.trade.trim() || "builder").toLowerCase();
  const town = input.town.trim() || "Southampton";
  const subject = input.businessName.trim() ? `${input.businessName.trim()} is a` : "A";
  const options = [
    `${subject} local ${trade} in ${town} and nearby areas. ${phone ? `Call ${phone} for a free, no-obligation quote.` : "Get in touch for a free, no-obligation quote."}`,
    `${subject} ${trade} in ${town}. ${phone ? `Call ${phone} for a free quote.` : "Contact us for a free quote."}`,
  ];
  return options.find((option) => option.length <= DESCRIPTION_MAX) ?? options[options.length - 1];
}
