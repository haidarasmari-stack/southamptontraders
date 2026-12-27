import { locations, MERGED_SERVICE_TRADES, serviceName, type BuilderProfile } from "@/data/catalog";
import { builderProfileMeta, profileLocality } from "@/lib/seo";
import { getProfileDetails } from "@/data/profileDetails";

const text = (value: string | undefined) => (typeof value === "string" ? value.trim() : "");

/**
 * Southampton Traders' own profiles on other sites (Facebook, LinkedIn, FreeIndex and so on), published
 * as sameAs so search engines and AI agents can confirm they are the same organisation. Add only full
 * addresses of live profiles that the owner controls; never a listed firm's page or a guessed address.
 */
export const OFFICIAL_PROFILES: string[] = [];

export function buildSiteJsonLd(siteOrigin: string, officialProfiles: string[] = OFFICIAL_PROFILES) {
  const origin = siteOrigin.replace(/\/$/, "");
  const organizationId = `${origin}/#organization`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: "Southampton Traders",
        url: `${origin}/`,
        description: "A Southampton and Hampshire directory of builder profiles with public-source business information and direct company contact links.",
        ...(officialProfiles.length ? { sameAs: officialProfiles } : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${origin}/#website`,
        name: "Southampton Traders",
        url: `${origin}/`,
        inLanguage: "en-GB",
        publisher: { "@id": organizationId },
      },
    ],
  };
}

/** The home page itself: the free directory service, and the trades, areas and guides shown on the page. */
export function buildHomePageJsonLd(
  siteOrigin: string,
  page: { name: string; description: string },
  content: {
    areas: string[];
    categories: Array<{ name: string; path: string }>;
    guides: Array<{ title: string; summary: string; href: string }>;
  },
) {
  const origin = siteOrigin.replace(/\/$/, "");
  const url = `${origin}/`;
  const organization = { "@id": `${origin}/#organization` };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${origin}/#webpage`,
        url,
        name: page.name,
        description: page.description,
        inLanguage: "en-GB",
        isPartOf: { "@id": `${origin}/#website` },
        about: { "@id": `${origin}/#service` },
        mainEntity: { "@id": `${origin}/#trades` },
        hasPart: content.guides.map((guide) => ({
          "@type": "Article",
          "@id": `${origin}${guide.href}#article`,
          headline: guide.title,
          description: guide.summary,
          url: `${origin}${guide.href}`,
          author: organization,
        })),
      },
      {
        "@type": "Service",
        "@id": `${origin}/#service`,
        name: "Southampton Traders directory",
        serviceType: "Local trades directory",
        description: page.description,
        url,
        provider: organization,
        areaServed: content.areas.map((name) => ({ "@type": "Place", name: `${name}, Hampshire` })),
      },
      {
        "@type": "ItemList",
        "@id": `${origin}/#trades`,
        name: "Trades and building services in the directory",
        numberOfItems: content.categories.length,
        itemListElement: content.categories.map((category, index) => ({ "@type": "ListItem", position: index + 1, name: category.name, url: `${origin}${category.path}` })),
      },
    ],
  };
}

/** A free calculator, checker or template that runs in the browser. */
export function buildToolJsonLd(siteOrigin: string, tool: { name: string; summary: string; path: string }) {
  const origin = siteOrigin.replace(/\/$/, "");
  const url = `${origin}${tool.path}`;
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${url}#app`,
    name: tool.name,
    description: tool.summary,
    url,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    inLanguage: "en-GB",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" },
    publisher: { "@type": "Organization", "@id": `${origin}/#organization`, name: "Southampton Traders", url: `${origin}/` },
  };
}

export function buildBreadcrumbJsonLd(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/** Breadcrumb for a builder's main service; merged categories point at their trade page, e.g. Plumbers. */
function serviceCrumb(serviceSlug: string, origin: string) {
  const tradeSlug = MERGED_SERVICE_TRADES[serviceSlug];
  if (tradeSlug) return { name: tradeSlug.charAt(0).toUpperCase() + tradeSlug.slice(1), url: `${origin}/${tradeSlug}/`, href: `/${tradeSlug}/` };
  return { name: serviceName(serviceSlug), url: `${origin}/services/${serviceSlug}/`, href: `/services/${serviceSlug}/` };
}

export function builderProfileBreadcrumbItems(row: BuilderProfile, profileUrl: string, siteOrigin: string): Array<{ name: string; url: string; href?: string }> {
  const origin = siteOrigin.replace(/\/$/, "");
  const serviceSlug = row.primaryServiceSlug || row.serviceSlugs[0] || "";
  const areaSlug = row.locationSlugs[0] || "";
  return [
    { name: "Home", url: `${origin}/`, href: "/" },
    ...(serviceSlug ? [serviceCrumb(serviceSlug, origin)] : []),
    // "Builders in Southampton" rather than just "Southampton": the link text on every profile names the search the area page targets.
    { name: `Builders in ${locations.find((location) => location.slug === areaSlug)?.name ?? row.Primary_Location}`, url: `${origin}/locations/${areaSlug}/`, href: `/locations/${areaSlug}/` },
    { name: row.Business_Name, url: profileUrl },
  ];
}

export function serviceAreaBreadcrumbItems(
  service: { slug: string; name: string },
  area: { slug: string; name: string },
  pageUrl: string,
  siteOrigin: string,
) {
  const origin = siteOrigin.replace(/\/$/, "");
  return [
    { name: "Home", url: `${origin}/`, href: "/" },
    { name: service.name, url: `${origin}/services/${service.slug}/`, href: `/services/${service.slug}/` },
    { name: area.name, url: pageUrl },
  ];
}

export function buildSouthamptonLandingJsonLd(
  siteOrigin: string,
  pageUrl: string,
  profiles: Array<Pick<BuilderProfile, "Business_Name" | "slug">>,
  /** All profiles in the area, when `profiles` is only the first page of them. */
  totalProfiles = profiles.length,
  /** ISO date the listings last changed, shown as the page's dateModified. */
  dateModified?: string,
) {
  const origin = siteOrigin.replace(/\/$/, "");
  const organizationId = `${origin}/#organization`;
  const pageId = `${pageUrl}#webpage`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: "Southampton Traders",
        url: `${origin}/`,
        description: "A Southampton and Hampshire directory of builder profiles with public-source business information and direct company contact links.",
      },
      {
        "@type": "CollectionPage",
        "@id": pageId,
        url: pageUrl,
        name: "Builders in Southampton | Southampton Traders",
        ...(dateModified ? { dateModified } : {}),
        description: `A directory of ${totalProfiles} builder profiles assigned to the Southampton launch area. Each profile is researched from public records; confirm details directly with each company.`,
        isPartOf: { "@id": `${origin}/#website` },
        publisher: { "@id": organizationId },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: profiles.length,
          itemListElement: profiles.map((profile, index) => {
            const profileUrl = `${origin}/builder/${encodeURIComponent(profile.slug)}/`;
            return {
              "@type": "ListItem",
              position: index + 1,
              item: {
                "@type": "WebPage",
                "@id": profileUrl,
                url: profileUrl,
                name: profile.Business_Name,
              },
            };
          }),
        },
      },
    ],
  };
}

/** A PostalAddress with the full source text as the street line, plus the locality and postcode where they can be read from it. */
function postalAddress(row: BuilderProfile) {
  const full = text(row.Full_Address_Or_Postcode);
  const postcode = full.match(/\b[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}\b/)?.[0];
  const locality = profileLocality(row);
  return {
    "@type": "PostalAddress",
    streetAddress: full,
    addressLocality: locality,
    ...(postcode ? { postalCode: postcode } : {}),
    addressCountry: "GB",
  };
}

/** Places the company says it covers on its own website, else its listed area. */
function areaServed(row: BuilderProfile) {
  const details = getProfileDetails(row.slug);
  if (details?.areas.length) return details.areas.map((area) => ({ "@type": "Place", name: area.name }));
  return text(row.Primary_Location) ? { "@type": "Place", name: text(row.Primary_Location) } : undefined;
}

/** Trade bodies the company names on its own website (see profileDetails.ts). */
function memberOf(slug: string) {
  return (getProfileDetails(slug)?.bodies ?? []).map((body) => ({ "@type": "Organization", name: body.name, ...(body.href ? { url: body.href } : {}) }));
}

export function buildBuilderProfileJsonLd(row: BuilderProfile, profileUrl: string) {
  const publicProfileUrl = text(profileUrl);
  const businessId = publicProfileUrl ? `${publicProfileUrl}#business` : undefined;
  const webPageId = publicProfileUrl ? `${publicProfileUrl}#webpage` : undefined;
  const services = [...new Set([row.Primary_Service, ...row.Secondary_Services.split(",")]
    .map((service) => service.trim())
    .filter(Boolean))];

  const pageMeta = builderProfileMeta(row);
  const business = {
    "@type": "HomeAndConstructionBusiness",
    ...(businessId ? { "@id": businessId } : {}),
    name: text(row.Business_Name),
    ...(text(row.Website_URL) ? { url: text(row.Website_URL) } : {}),
    ...(text(row.Phone_Number) ? { telephone: text(row.Phone_Number) } : {}),
    ...(text(row.Full_Address_Or_Postcode) ? { address: postalAddress(row) } : {}),
    ...(areaServed(row) ? { areaServed: areaServed(row) } : {}),
    ...(memberOf(row.slug).length ? { memberOf: memberOf(row.slug) } : {}),
    ...(services.length ? { knowsAbout: services } : {}),
    ...(text(row.Unique_Profile_Summary) ? { description: text(row.Unique_Profile_Summary) } : {}),
    ...(webPageId ? { mainEntityOfPage: { "@id": webPageId } } : {}),
  };

  const webPage = {
    "@type": "WebPage",
    ...(webPageId ? { "@id": webPageId } : {}),
    ...(publicProfileUrl ? { url: publicProfileUrl } : {}),
    name: pageMeta.title,
    description: pageMeta.description,
    ...(businessId ? { mainEntity: { "@id": businessId } } : { mainEntity: business }),
  };

  return { "@context": "https://schema.org", "@graph": [webPage, business] };
}

export function buildArticleJsonLd(
  siteOrigin: string,
  pageUrl: string,
  article: { headline: string; description: string; section: string; datePublished: string; dateModified: string },
) {
  const origin = siteOrigin.replace(/\/$/, "");
  const canonicalUrl = new URL(pageUrl, origin).toString();
  const organizationId = `${origin}/#organization`;
  const websiteId = `${origin}/#website`;
  const headline = text(article.headline);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: "Southampton Traders",
        url: `${origin}/`,
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: "Southampton Traders",
        url: `${origin}/`,
        inLanguage: "en-GB",
        publisher: { "@id": organizationId },
      },
      {
        "@type": "Article",
        "@id": `${canonicalUrl}#article`,
        url: canonicalUrl,
        headline,
        description: text(article.description),
        articleSection: text(article.section),
        datePublished: article.datePublished,
        dateModified: article.dateModified,
        inLanguage: "en-GB",
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": canonicalUrl,
          url: canonicalUrl,
          name: headline,
        },
        author: { "@id": organizationId },
        publisher: { "@id": organizationId },
        isPartOf: { "@id": websiteId },
      },
    ],
  };
}

/** Dataset markup for the trades report. The data are counts of the directory's own profiles. */
export function buildDatasetJsonLd(
  siteOrigin: string,
  pageUrl: string,
  dataset: { name: string; description: string; datePublished: string; variables: string[] },
) {
  const origin = siteOrigin.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "Dataset",
    "@id": `${pageUrl}#dataset`,
    name: dataset.name,
    description: dataset.description,
    url: pageUrl,
    datePublished: dataset.datePublished,
    dateModified: dataset.datePublished,
    inLanguage: "en-GB",
    isAccessibleForFree: true,
    license: "https://creativecommons.org/licenses/by/4.0/",
    spatialCoverage: { "@type": "Place", name: "Southampton and south Hampshire, England" },
    variableMeasured: dataset.variables,
    creator: { "@type": "Organization", "@id": `${origin}/#organization`, name: "Southampton Traders", url: `${origin}/` },
  };
}

export function serializeJsonLd(value: unknown) {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

export function buildCollectionPageJsonLd(
  siteOrigin: string,
  pageUrl: string,
  page: { name: string; description: string },
  profiles: Array<Pick<BuilderProfile, "Business_Name" | "slug">>,
  place?: { name: string; postalCode: string },
  /** Profiles before this page, on paginated lists, so positions continue from the previous page. */
  startPosition = 0,
) {
  const origin = siteOrigin.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: page.name,
    description: page.description,
    ...(place ? {
      about: {
        "@type": "Place",
        name: `${place.name}, Hampshire`,
        address: { "@type": "PostalAddress", addressLocality: place.name, addressRegion: "Hampshire", postalCode: place.postalCode, addressCountry: "GB" },
        containedInPlace: { "@type": "AdministrativeArea", name: "Hampshire" },
      },
    } : {}),
    isPartOf: { "@id": `${origin}/#website` },
    publisher: { "@id": `${origin}/#organization` },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: profiles.length,
      itemListElement: profiles.map((profile, index) => {
        const profileUrl = `${origin}/builder/${encodeURIComponent(profile.slug)}/`;
        return { "@type": "ListItem", position: startPosition + index + 1, item: { "@type": "WebPage", "@id": profileUrl, url: profileUrl, name: profile.Business_Name } };
      }),
    },
  };
}

/** FAQPage markup. Only use for questions and answers that are visible on the same page. */
export function buildFaqPageJsonLd(pageUrl: string, faqs: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    url: pageUrl,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

/** A CollectionPage listing trade profiles (plumbers, electricians, locksmiths) by their own URLs. */
export function buildTradeCollectionJsonLd(
  siteOrigin: string,
  pageUrl: string,
  page: { name: string; description: string },
  profiles: Array<{ name: string; url: string }>,
) {
  const origin = siteOrigin.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: page.name,
    description: page.description,
    isPartOf: { "@id": `${origin}/#website` },
    publisher: { "@id": `${origin}/#organization` },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: profiles.length,
      itemListElement: profiles.map((profile, index) => ({ "@type": "ListItem", position: index + 1, item: { "@type": "WebPage", "@id": profile.url, url: profile.url, name: profile.name } })),
    },
  };
}

/** Source links that are the business's own entry on another site, not a search or a general page. */
const BUSINESS_PROFILE_URLS = [
  /^https:\/\/find-and-update\.company-information\.service\.gov\.uk\/company\/[A-Z0-9]{8}\/?$/i,
  /^https:\/\/trustedtraders\.which\.co\.uk\/businesses\/[^/?#]+\/?$/i,
  /^https:\/\/www\.checkatrade\.com\/trades\/[^/?#]+\/?$/i,
];

export function businessProfileLinks(sources: Array<{ href: string }>) {
  return [...new Set(sources.map((source) => source.href).filter((href) => BUSINESS_PROFILE_URLS.some((pattern) => pattern.test(href))))];
}

/** WebPage plus a Plumber, Electrician or Locksmith entity built only from the researched record. */
export function buildTraderProfileJsonLd(
  trader: { name: string; phone: string; website: string; address: string; summary: string; services: string[]; sources?: Array<{ href: string }> },
  schemaType: string,
  areaName: string,
  profileUrl: string,
  page: { title: string; description: string },
) {
  const businessId = `${profileUrl}#business`;
  const sameAs = businessProfileLinks(trader.sources ?? []);
  const postcode = trader.address.match(/\b[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}\b/)?.[0];
  const business = {
    "@type": schemaType,
    "@id": businessId,
    name: text(trader.name),
    ...(text(trader.website) ? { url: text(trader.website) } : {}),
    ...(text(trader.phone) ? { telephone: text(trader.phone) } : {}),
    ...(sameAs.length ? { sameAs } : {}),
    address: { "@type": "PostalAddress", streetAddress: text(trader.address), addressLocality: areaName, ...(postcode ? { postalCode: postcode } : {}), addressCountry: "GB" },
    areaServed: { "@type": "Place", name: areaName },
    ...(trader.services.length ? { knowsAbout: trader.services } : {}),
    description: text(trader.summary),
    mainEntityOfPage: { "@id": `${profileUrl}#webpage` },
  };
  const webPage = { "@type": "WebPage", "@id": `${profileUrl}#webpage`, url: profileUrl, name: page.title, description: page.description, mainEntity: { "@id": businessId } };
  return { "@context": "https://schema.org", "@graph": [webPage, business] };
}
