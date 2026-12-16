/**
 * Listing data-hygiene check. Run with: npx -y tsx scripts/check-listings.ts
 *
 * For every builder and trade profile it checks:
 *  - the website still loads, stays on the same domain and does not look parked, for sale or hijacked;
 *  - the phone number is a valid UK number and still appears on the firm's own website;
 *  - for limited companies (and any profile citing a company number), the Companies House status.
 *
 * It only reports. A person (or Claude) reviews the report and edits the listings.
 * Output: research/listing-checks/<date>.json, <date>.md and latest.md.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { builders } from "../client/src/data/catalog";
import { traders, traderPath } from "../client/src/data/trades";

type Listing = { kind: "builder" | "trade"; slug: string; path: string; name: string; phone: string; website: string; companyNumbers: string[] };

type Result = Listing & {
  website_status?: "ok" | "gone" | "unreachable" | "blocked" | "moved" | "suspicious" | "none";
  website_detail?: string;
  page_title?: string;
  site_company_number?: string;
  final_url?: string;
  phone_status?: "ok" | "invalid" | "not_on_site" | "none" | "unchecked";
  ch?: Array<{ number: string; name: string; status: string; address?: string; dissolved?: string; source: string }>;
  ch_status?: "active" | "dissolved" | "other" | "unmatched" | "not_ltd";
};

const UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";
const CH = "https://find-and-update.company-information.service.gov.uk";
const SUSPICIOUS = [
  /domain (?:is|may be) for sale/i, /buy this domain/i, /this domain is parked/i, /domain parking/i, /parked free/i,
  /hugedomains/i, /sedoparking/i, /dan\.com/i, /\bcasino\b/i, /\bslots?\b.*\bbonus/i, /\bbetting\b/i, /\bpoker\b/i,
  /account (?:has been )?suspended/i, /website (?:is )?(?:currently )?unavailable/i, /default web ?site page/i,
  /<title>\s*index of \//i, /future home of something/i,
];

const listings: Listing[] = [];
const numberRe = /company-information\.service\.gov\.uk\/company\/([0-9A-Z]{8})/g;
for (const b of builders) {
  listings.push({ kind: "builder", slug: b.slug, path: `/builder/${b.slug}/`, name: b.name, phone: b.Phone_Number ?? "", website: b.Website_URL ?? "", companyNumbers: [] });
}
for (const t of traders) {
  const blob = JSON.stringify(t);
  const nums = new Set<string>();
  for (const m of blob.matchAll(numberRe)) nums.add(m[1]);
  for (const m of blob.matchAll(/compan(?:y|ies) (?:number |no\.? )?(\d{8}|[A-Z]{2}\d{6})\b/gi)) nums.add(m[1].toUpperCase());
  listings.push({ kind: "trade", slug: t.slug, path: traderPath(t), name: t.name, phone: t.phone, website: t.website, companyNumbers: [...nums] });
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const digits = (s: string) => s.replace(/\D/g, "");
const host = (u: string) => { try { return new URL(u).hostname.replace(/^www\./, "").toLowerCase(); } catch { return ""; } };

function validUkPhone(phone: string): boolean {
  const parts = phone.split(/[\/;,]|\bor\b/).map((p) => p.trim()).filter(Boolean);
  if (parts.length > 1) return parts.every((p) => validUkPhone(p));
  let d = digits(phone);
  if (d.startsWith("44")) d = "0" + d.slice(2);
  if (/^0800\d{6,7}$/.test(d) || /^0808\d{7}$/.test(d)) return true;
  return /^0[1237]\d{9}$/.test(d) || /^0(?:1\d{3})\d{5,6}$/.test(d) || /^03\d{9}$/.test(d) || /^08\d{9}$/.test(d);
}

function phoneOnPage(phone: string, html: string): boolean {
  const parts = phone.split(/[\/;,]|\bor\b/).map((p) => p.trim()).filter(Boolean);
  if (parts.length > 1) return parts.some((p) => phoneOnPage(p, html));
  let d = digits(phone);
  if (d.startsWith("44")) d = "0" + d.slice(2);
  const local = d.slice(1);
  const text = html.replace(/<[^>]+>/g, " ").replace(/&nbsp;|&#160;/g, " ");
  const flat = (html + " " + text).replace(/[\s\-.() /]|%20/g, "");
  return flat.includes(d) || flat.includes("+44" + local) || flat.includes("44" + local) || flat.includes("+440" + local);
}

function siteCompanyNumber(html: string) {
  const text = html.replace(/<[^>]+>/g, " ").replace(/&nbsp;|&#160;/g, " ").replace(/\s+/g, " ");
  const m = text.match(/(?:company|registration|registered|reg\.?|crn)\s*(?:no\.?|number|num\.?|#)?\s*(?:is|:|-)?\s*((?:SC|OC|NI)?\d{6,8})\b/i);
  if (!m) return undefined;
  const n = m[1].toUpperCase();
  return /^\d+$/.test(n) ? n.padStart(8, "0") : n;
}

async function get(url: string, timeoutMs = 25000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, { redirect: "follow", signal: ctrl.signal, headers: { "user-agent": UA, accept: "text/html,*/*", "accept-language": "en-GB" } });
    const body = await res.text().catch(() => "");
    return { status: res.status, url: res.url, body: body.slice(0, 600000) };
  } finally {
    clearTimeout(timer);
  }
}

async function checkWebsite(r: Result) {
  if (!r.website) { r.website_status = "none"; r.phone_status = r.phone ? "unchecked" : "none"; return; }
  let res: Awaited<ReturnType<typeof get>> | undefined;
  let lastErr = "";
  for (let attempt = 0; attempt < 2 && !res; attempt++) {
    try { res = await get(r.website); } catch (e: any) { lastErr = String(e?.cause?.code ?? e?.cause?.message ?? e?.message ?? e); await sleep(3000); }
  }
  if (!res) {
    // DNS gone or certificate expired = the site is really gone or neglected; timeouts may be a firewall.
    const gone = /ENOTFOUND|CERT_HAS_EXPIRED|ERR_TLS_CERT_ALTNAME_INVALID|DEPTH_ZERO_SELF_SIGNED/.test(lastErr);
    r.website_status = gone ? "gone" : "unreachable"; r.website_detail = lastErr; r.phone_status = r.phone ? "unchecked" : "none"; return;
  }
  r.final_url = res.url;
  r.page_title = res.body.match(/<title[^>]*>([^<]*)</i)?.[1]?.trim().slice(0, 120);
  r.site_company_number = siteCompanyNumber(res.body);
  if ([401, 403, 429, 503].includes(res.status)) { r.website_status = "blocked"; r.website_detail = `HTTP ${res.status} (likely bot protection)`; }
  else if ([404, 410].includes(res.status)) { r.website_status = "gone"; r.website_detail = `HTTP ${res.status}`; }
  else if (res.status >= 400) { r.website_status = "unreachable"; r.website_detail = `HTTP ${res.status}`; }
  else {
    const text = res.body.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
    const hit = SUSPICIOUS.map((re) => ({ re, m: text.match(re) ?? res!.body.match(re) })).find((h) => h.m);
    const moved = host(res.url) && host(res.url) !== host(r.website);
    const hasScript = /<script/i.test(res.body) || /<frameset|<iframe/i.test(res.body);
    if (hit) {
      const i = text.search(hit.re);
      r.website_status = "suspicious"; r.website_detail = `page says "${text.slice(Math.max(0, i - 60), i + 80).trim()}"`;
    } else if (moved) { r.website_status = "moved"; r.website_detail = `redirects to ${res.url}`; }
    else if (/coming soon|under construction|untitled page/i.test(r.page_title ?? "")) { r.website_status = "suspicious"; r.website_detail = `page title "${r.page_title}"`; }
    else if (text.trim().length < 150 && !hasScript) { r.website_status = "suspicious"; r.website_detail = `almost empty page (title "${r.page_title ?? ""}")`; }
    else r.website_status = "ok";
  }
  if (!r.phone) { r.phone_status = "none"; return; }
  if (r.website_status !== "ok" && r.website_status !== "moved" && r.website_status !== "suspicious") { r.phone_status = "unchecked"; return; }
  if (phoneOnPage(r.phone, res.body)) { r.phone_status = "ok"; return; }
  // Try the usual contact pages before saying the number is missing.
  const base = res.url || r.website;
  const contactLinks = [...res.body.matchAll(/href=["']([^"'#]*contact[^"']*)["']/gi)].map((m) => m[1]).slice(0, 2);
  const candidates = [...new Set([...contactLinks, "/contact", "/contact-us", "/contact-us/", "/contact/"])].slice(0, 4);
  for (const c of candidates) {
    try {
      const u = new URL(c, base).toString();
      if (host(u) !== host(base)) continue;
      const page = await get(u, 15000);
      if (page.status < 400 && phoneOnPage(r.phone, page.body)) { r.phone_status = "ok"; return; }
    } catch { /* ignore */ }
  }
  r.phone_status = "not_on_site";
}

const normName = (s: string) =>
  s.toLowerCase().replace(/&amp;/g, "&").replace(/&/g, " and ").replace(/\(.*?\)/g, (m) => m.replace(/[()]/g, " "))
    .replace(/\b(limited|ltd|t\/a.*$|trading as.*$)\b/g, " ").replace(/[^a-z0-9]+/g, " ").trim();

let chLast = 0;
async function chGet(path: string) {
  const wait = chLast + 700 - Date.now();
  if (wait > 0) await sleep(wait);
  chLast = Date.now();
  for (let i = 0; i < 3; i++) {
    try { const res = await get(CH + path, 20000); if (res.status === 429) { await sleep(10000); continue; } return res; } catch { await sleep(3000); }
  }
  return undefined;
}

async function companyStatus(number: string, source: string) {
  const res = await chGet(`/company/${number}`);
  if (!res || res.status >= 400) return undefined;
  const status = res.body.match(/id="company-status"[^>]*>\s*([^<]+?)\s*</)?.[1] ?? "unknown";
  const text = res.body.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  const address = text.match(/Registered office address\s+(.{5,160}?)\s+Company status/)?.[1]?.replace(/&amp;/g, "&");
  const dissolved = text.match(/Dissolved on\s+(\d{1,2} \w+ \d{4})/)?.[1];
  const name = res.body.match(/class="heading-xlarge"[^>]*>\s*([^<]+?)\s*</)?.[1] ?? res.body.match(/<title>\s*([^<]+?)\s+overview/i)?.[1] ?? "";
  return { number, name: name.replace(/&amp;/g, "&"), status, address, dissolved, source };
}

async function checkCompaniesHouse(r: Result) {
  const isLtd = /\b(ltd|limited)\b/i.test(r.name) || Boolean(r.site_company_number);
  const found: Array<{ number: string; name: string; status: string }> = [];
  for (const n of r.companyNumbers) { const c = await companyStatus(n, "number cited on profile"); if (c) found.push(c); }
  if (!found.length && r.site_company_number) { const c = await companyStatus(r.site_company_number, "number on firm's website"); if (c) found.push(c); }
  if (!found.length && isLtd) {
    const legal = r.name.replace(/\s+(t\/a|trading as)\s.*$/i, "");
    const res = await chGet(`/search/companies?q=${encodeURIComponent(legal)}`);
    const want = normName(legal);
    if (res) {
      const hits = [...res.body.matchAll(/href="\/company\/([0-9A-Z]{8})"[^>]*>([\s\S]*?)<\/a>/g)]
        .map((m) => ({ number: m[1], name: m[2].replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").trim() }))
        .filter((h) => normName(h.name) === want);
      for (const h of hits.slice(0, 3)) { const c = await companyStatus(h.number, "exact name match"); if (c) found.push(c); }
    }
  }
  r.ch = found;
  if (!found.length) { r.ch_status = isLtd ? "unmatched" : "not_ltd"; return; }
  const statuses = found.map((f) => f.status.toLowerCase());
  r.ch_status = statuses.includes("active") ? "active" : statuses.every((s) => s.startsWith("dissolved")) ? "dissolved" : "other";
}

async function pool<T>(items: T[], size: number, fn: (item: T) => Promise<void>) {
  let i = 0;
  await Promise.all(Array.from({ length: size }, async () => { while (i < items.length) { const item = items[i++]; await fn(item); } }));
}

const limit = Number(process.env.LISTING_CHECK_LIMIT || 0);
const results: Result[] = (limit ? listings.slice(0, limit) : listings).map((l) => ({ ...l }));
await pool(results, 10, async (r) => { try { await checkWebsite(r); } catch (e) { r.website_status = "unreachable"; r.website_detail = String(e); } });
await pool(results, 1, async (r) => { try { await checkCompaniesHouse(r); } catch { r.ch_status = "unmatched"; } });
for (const r of results) if (r.phone && !validUkPhone(r.phone)) r.phone_status = "invalid";

const date = new Date().toISOString().slice(0, 10);
const site = "https://southamptontraders.co.uk";
const line = (r: Result, extra: string) => `- [${r.name}](${site}${r.path}) (${r.kind}) ${extra}`;
const section = (title: string, rows: Result[], fmt: (r: Result) => string) =>
  `## ${title} (${rows.length})\n\n${rows.length ? rows.map((r) => line(r, fmt(r))).join("\n") : "None."}\n`;

const chLine = (r: Result) => r.ch!.map((c) => `${c.name} ${c.number}: ${c.status}${c.dissolved ? ` ${c.dissolved}` : ""}${c.address ? `, ${c.address}` : ""} (${c.source})`).join("; ");

const md = [
  `# Listing check ${date}`,
  "",
  `${results.length} profiles checked (${results.filter((r) => r.kind === "builder").length} builders, ${results.filter((r) => r.kind === "trade").length} trade profiles). This report only flags; review each one before editing a listing.`,
  "",
  section("Companies House: dissolved", results.filter((r) => r.ch_status === "dissolved"), chLine),
  section("Companies House: not active (liquidation, strike-off etc.)", results.filter((r) => r.ch_status === "other"), chLine),
  section("Website gone (domain not found, expired certificate or 404)", results.filter((r) => r.website_status === "gone"), (r) => `${r.website}: ${r.website_detail}`),
  section("Website did not answer the checker (timeout; may only block overseas servers)", results.filter((r) => r.website_status === "unreachable"), (r) => `${r.website}: ${r.website_detail}`),
  section("Website looks parked, empty or hijacked", results.filter((r) => r.website_status === "suspicious"), (r) => `${r.website}: ${r.website_detail}`),
  section("Website redirects to another domain", results.filter((r) => r.website_status === "moved"), (r) => `${r.website} -> ${r.final_url}`),
  section("Phone number not a valid UK number", results.filter((r) => r.phone_status === "invalid"), (r) => r.phone),
  section("Phone number not found on the firm's website", results.filter((r) => r.phone_status === "not_on_site"), (r) => `${r.phone} (${r.final_url ?? r.website})`),
  section("Ltd name with no exact Companies House match", results.filter((r) => r.ch_status === "unmatched"), () => ""),
  section("Website blocks automated checks (not a fault)", results.filter((r) => r.website_status === "blocked"), (r) => `${r.website}: ${r.website_detail}`),
].join("\n");

mkdirSync("research/listing-checks", { recursive: true });
writeFileSync(`research/listing-checks/${date}.json`, JSON.stringify(results, null, 1));
writeFileSync(`research/listing-checks/${date}.md`, md);
writeFileSync("research/listing-checks/latest.md", md);
console.log(md);
