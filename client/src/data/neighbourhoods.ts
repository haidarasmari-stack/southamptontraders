import { builders, getBuildersForService, sortSponsoredBuilders, type BuilderProfile } from "./catalog";
import { baseOutcode } from "./locality";
import { traders, type Trader } from "./trades";

/**
 * Neighbourhood pages inside Southampton (for example Shirley, SO15). Listings come from the address
 * or postcode already on each profile. Local planning facts are taken from Southampton City Council
 * and planning.data.gov.uk pages, linked in `sources`. No prices or ratings.
 */

type Source = { label: string; href: string };

export type Neighbourhood = {
  slug: string;
  name: string;
  outcode: string;
  /** Places the postcode district covers, for the intro. */
  places: string[];
  /** Postcode districts next door, nearest first. */
  nearby: string[];
  housing: { body: string; sources: Source[] };
  conservation: { body: string; areas: Array<{ name: string; detail: string }>; sources: Source[] };
  extraFaqs: Array<{ question: string; answer: string }>;
};

const HMO_SOURCE: Source = { label: "Southampton City Council: planning and houses in multiple occupation", href: "https://southampton.gov.uk/planning/planning-policy/supplementary-planning/planning-hmo" };
const HMO_SPD_SOURCE: Source = { label: "Southampton City Council: HMO supplementary planning document (2016)", href: "https://www.southampton.gov.uk/media/rgkf2lms/160420-final-hmo-spd-v2_tcm63-383554.docx" };
const CONSERVATION_SOURCE: Source = { label: "Southampton City Council: conservation areas", href: "https://southampton.gov.uk/planning/heritage/conservation-areas" };

export const HMO_RULE = "Southampton City Council's Article 4 direction, in force across the whole city since 23 March 2012, removed permitted development rights to change a family home (use class C3) into a small house in multiple occupation for 3 to 6 unrelated people (class C4). That change now needs planning permission.";
export const HMO_THRESHOLD = "The council's 2016 HMO planning document sets a 10% limit: an application can be refused if more than 10% of homes within 40 metres of the property are already HMOs, or if it would leave a family home sandwiched between two HMOs.";
export const HMO_SOURCES = [HMO_SOURCE, HMO_SPD_SOURCE];

export const neighbourhoods: Neighbourhood[] = [
  {
    slug: "shirley",
    name: "Shirley",
    outcode: "SO15",
    places: ["Shirley", "Freemantle", "Banister Park", "Polygon"],
    nearby: ["SO16", "SO14"],
    housing: {
      body: "Southampton City Council's City Characterisation Project describes Freemantle and Shirley as mainly interwar and post-war semi-detached and detached houses, with grander Victorian villas further north-west; Atherley Road and Howard Road have some fine groupings of Victorian villas. Most homes are two storeys with pitched roofs in brick, clay tile and natural slate. The council notes that the domestic scale of these suburbs is easily damaged by development that is too large, so keep extensions in proportion with the house and its neighbours.",
      sources: [{ label: "Southampton City Council: City Characterisation Project, Freemantle and Shirley (PA02)", href: "https://www.southampton.gov.uk/media/f2olardd/pa02_freemantle_and_shirley_tcm63-367809.pdf" }],
    },
    conservation: {
      body: "One of Southampton's 20 conservation areas is in Shirley.",
      areas: [{ name: "St James Road", detail: "Centred on St James' Church (Grade II listed) and Shirley Recreation Ground. It covers mainly homes on Bellemoor Road, Church Street, St James Road, Salem Street, Wordsworth Road, Didcot Road, Newbury Road and Stratton Road." }],
      sources: [{ label: "Southampton City Council: St James Road conservation area", href: "https://southampton.gov.uk/planning/heritage/conservation-areas/st-james-road" }, CONSERVATION_SOURCE],
    },
    extraFaqs: [],
  },
  {
    slug: "portswood",
    name: "Portswood",
    outcode: "SO17",
    places: ["Portswood", "Highfield", "Swaythling"],
    nearby: ["SO16", "SO18", "SO14"],
    housing: {
      body: "Portswood and Highfield sit next to the University of Southampton's Highfield campus. The council's 2016 HMO planning document names Portswood, with the Polygon, as one of the city's widely known areas already saturated with houses in multiple occupation, so new HMOs here are being limited. Three of the city's conservation areas, each with an Article 4 direction, are in or next to SO17, so check your street before you plan an extension, a loft dormer or new windows.",
      sources: [HMO_SPD_SOURCE, { label: "Southampton City Council: conservation area appraisals and Article 4 directions", href: "https://southampton.gov.uk/planning/heritage/conservation-areas/portswood-residents-gardens" }],
    },
    conservation: {
      body: "These conservation areas each have an Article 4 direction. That removes some permitted development rights, so smaller changes that would not normally need permission may need it here. Read the direction for your street before you start.",
      areas: [
        { name: "Portswood Residents' Gardens", detail: "A distinctive residential area bounded by Brookvale Road, Highfield Lane and the back gardens of Abbotts Way and Russell Place. An Article 4(2) direction applies." },
        { name: "Oakmount Triangle", detail: "Designated on 10 August 2005. It covers Blenheim Avenue, Leigh Road, Oakmount Avenue and Westbourne Crescent. An Article 4(2) direction applies." },
        { name: "Uplands Estate", detail: "Designated on 9 January 1986. An Article 4 direction applies." },
      ],
      sources: [
        { label: "Southampton City Council: Portswood Residents' Gardens and other conservation areas", href: "https://southampton.gov.uk/planning/heritage/conservation-areas/portswood-residents-gardens" },
        { label: "planning.data.gov.uk: Uplands Estate conservation area", href: "https://www.planning.data.gov.uk/entity/44004327" },
        CONSERVATION_SOURCE,
      ],
    },
    extraFaqs: [
      { question: "Can I convert a house in Portswood into a student let?", answer: `Not without planning permission if it would be a small house in multiple occupation. ${HMO_RULE} ${HMO_THRESHOLD} The council describes Portswood as an area already saturated with HMOs.` },
    ],
  },
  {
    slug: "bitterne",
    name: "Bitterne",
    outcode: "SO18",
    places: ["Bitterne", "Bitterne Park", "Harefield", "Townhill Park"],
    nearby: ["SO19", "SO17", "SO30"],
    housing: {
      body: "Bitterne and Bitterne Park sit on the east bank of the River Itchen, and Southampton City Council handles planning and building control here. Neighbouring West End and Hedge End are in Eastleigh Borough Council's area, so if you live near the city's eastern edge, check which council covers your address before you apply. The Itchen Valley conservation area runs along the river on Bitterne's western edge.",
      sources: [{ label: "Southampton City Council: Itchen Valley conservation area", href: "https://www.southampton.gov.uk/planning/heritage/conservation-areas/itchen-valley" }],
    },
    conservation: {
      body: "The Itchen Valley conservation area follows the river along the edge of Bitterne Park and Townhill Park. It covers about 74 hectares and includes listed buildings with SO18 postcodes, such as Mans Bridge and Townhill Park House.",
      areas: [{ name: "Itchen Valley", detail: "Riverside land and buildings along the Itchen, including Mans Bridge, South Stoneham House and Townhill Park House. The council's 1993 leaflet and strategy set out its character." }],
      sources: [
        { label: "Southampton City Council: Itchen Valley conservation area", href: "https://www.southampton.gov.uk/planning/heritage/conservation-areas/itchen-valley" },
        { label: "Heritage Check: Itchen Valley conservation area", href: "https://heritagecheck.co.uk/conservation-area/itchen-valley" },
      ],
    },
    extraFaqs: [],
  },
  {
    slug: "woolston",
    name: "Woolston",
    outcode: "SO19",
    places: ["Woolston", "Sholing", "Peartree Green", "Weston", "Thornhill"],
    nearby: ["SO18", "SO14", "SO31"],
    housing: {
      body: "Woolston sits on the east bank of the River Itchen, linked to the Chapel and Ocean Village side of the city by the Itchen Bridge, which opened in 1977. The riverside shipyard on Victoria Road was run by Vosper Thornycroft until the work moved to Portsmouth in 2004. Southampton City Council says the former shipyard is now Centenary Quay, a Crest Nicholson scheme of 1,620 new homes, so much of SO19 mixes older streets with new riverside flats. Southampton City Council handles planning and building control across SO19.",
      sources: [
        { label: "Southampton City Council: Centenary Quay development", href: "https://southampton.gov.uk/grow/invest/opportunities-and-developments/development-centenary-quay" },
        { label: "Wikipedia: Woolston, Southampton", href: "https://en.wikipedia.org/wiki/Woolston,_Southampton" },
      ],
    },
    conservation: {
      body: "Woolston ward has five conservation areas. Their boundaries were last changed on 1 August 2010. The council says the Article 4 directions proposed for them were not approved, so they do not apply. Permitted development rules are still tighter in any conservation area than elsewhere, so check before you extend, add a dormer or change the outside of the house.",
      areas: [
        { name: "Old Woolston 1, 2, 3 and 4", detail: "Four small conservation areas in the older part of Woolston. The council's January 2010 appraisal describes each one." },
        { name: "St Anne's Road", detail: "The fifth conservation area in Woolston ward, covered by the same 2010 appraisal." },
      ],
      sources: [
        { label: "Southampton City Council: Old Woolston and St Anne's Road conservation areas", href: "https://southampton.gov.uk/planning/heritage/conservation-areas/woolston-st-annes-road" },
        CONSERVATION_SOURCE,
      ],
    },
    extraFaqs: [
      { question: "Do Article 4 directions apply in the Woolston conservation areas?", answer: "No. Southampton City Council says the Article 4 directions proposed for the Old Woolston and St Anne's Road conservation areas were not approved, so they do not apply. The national limits on permitted development in conservation areas still apply, and the citywide HMO Article 4 direction still applies." },
    ],
  },
  {
    slug: "bassett",
    name: "Bassett",
    outcode: "SO16",
    places: ["Bassett", "Bassett Green", "Lordshill", "Millbrook", "Redbridge", "Maybush"],
    nearby: ["SO15", "SO17", "SO53", "SO40"],
    housing: {
      body: "Bassett ward has its own neighbourhood plan, which Southampton City Council made part of the city's development plan in July 2016 and uses to decide planning applications in the ward. Its policies cover character and design (BAS 4: new buildings should fit the street in scale, spacing, materials and height), housing density (BAS 5), houses in multiple occupation (BAS 6) and Bassett Green Village (BAS 8). If you live in Bassett, read the plan before you design an extension or build in a garden. The rest of SO16, including Lordshill, Millbrook and Redbridge, follows the citywide local plan.",
      sources: [
        { label: "Southampton City Council: Bassett Neighbourhood Plan", href: "https://southampton.gov.uk/planning/planning-policy/neighbourhood-planning/bassett-neighbourhood-plan" },
        { label: "Bassett Neighbourhood Plan: examiner's report (June 2015)", href: "https://www.southampton.gov.uk/media/4fhd3zki/150626-bassett-np-examiner-report_tcm63-373831.pdf" },
      ],
    },
    conservation: {
      body: "Two conservation areas are in the Bassett part of SO16. Development in or next to Bassett Green Village must preserve or enhance its character under the neighbourhood plan (BAS 8).",
      areas: [
        { name: "Bassett Green Village", detail: "Designated on 8 September 1977." },
        { name: "Ethelburt Avenue", detail: "Covers Ethelburt Avenue, Field Close and parts of Leaside Way, Bassett Green Road and Stoneham Lane. The council approved a revised appraisal and a revised Article 4 direction on 20 October 2015." },
      ],
      sources: [
        { label: "planning.data.gov.uk: Bassett Green Village conservation area", href: "https://www.planning.data.gov.uk/entity/44004322" },
        { label: "Southampton City Council: Ethelburt Avenue conservation area", href: "https://www.southampton.gov.uk/planning/heritage/conservation-areas/ethelburt-avenue" },
        CONSERVATION_SOURCE,
      ],
    },
    extraFaqs: [
      { question: "Does the Bassett Neighbourhood Plan affect my extension?", answer: "It can. The plan is used to decide planning applications in Bassett ward, and its character and design policy (BAS 4) asks new building to fit the street in scale, spacing, materials and height. Permitted development that needs no application is not affected, but anything that needs planning permission will be judged against it." },
    ],
  },
];

export function getNeighbourhood(slug: string | undefined) {
  return neighbourhoods.find((item) => item.slug === slug);
}

export const neighbourhoodPath = (item: Pick<Neighbourhood, "slug">) => `/locations/southampton/${item.slug}/`;

/** 0 = in the district, 1 = next door, 2 = elsewhere in Southampton or no postcode published, 3 = further away. */
function distanceRank(outcode: string | undefined, item: Neighbourhood) {
  if (outcode === item.outcode) return 0;
  if (outcode && item.nearby.includes(outcode)) return 1;
  if (!outcode || /^SO1[4-9]$/.test(outcode)) return 2;
  return 3;
}

const NEARBY_BUILDER_LIMIT = 12;

export function neighbourhoodBuilders(item: Neighbourhood) {
  const southampton = sortSponsoredBuilders(builders.filter((builder) => builder.locationSlugs.includes("southampton")));
  const inDistrict = southampton.filter((builder) => baseOutcode(builder.Full_Address_Or_Postcode) === item.outcode);
  const nearby = southampton.filter((builder) => distanceRank(baseOutcode(builder.Full_Address_Or_Postcode), item) === 1).slice(0, NEARBY_BUILDER_LIMIT);
  return { inDistrict, nearby };
}

const PLUMBING_TRADES = new Set(["plumbers", "heating-engineers"]);

/** Plumbers and heating engineers listed for Southampton, nearest first. Builder profiles whose main service is plumbing are included. */
export function neighbourhoodPlumbers(item: Neighbourhood) {
  const tradeProfiles = traders.filter((trader) => PLUMBING_TRADES.has(trader.trade) && trader.area === "southampton" && !trader.builderSlug);
  const catalog = getBuildersForService("plumbing").filter((builder) => builder.primaryServiceSlug === "plumbing" && builder.locationSlugs.includes("southampton"));
  type Entry = { kind: "trader"; trader: Trader; rank: number } | { kind: "builder"; builder: BuilderProfile; rank: number };
  const entries: Entry[] = [
    ...tradeProfiles.map((trader) => ({ kind: "trader" as const, trader, rank: distanceRank(baseOutcode(trader.address), item) })),
    ...catalog.map((builder) => ({ kind: "builder" as const, builder, rank: distanceRank(baseOutcode(builder.Full_Address_Or_Postcode), item) })),
  ];
  const sorted = entries.filter((entry) => entry.rank < 3).sort((a, b) => a.rank - b.rank);
  return { inDistrict: sorted.filter((entry) => entry.rank === 0), others: sorted.filter((entry) => entry.rank > 0) };
}
