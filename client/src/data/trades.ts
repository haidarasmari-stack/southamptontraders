import { builders, getLocation, locations, MERGED_SERVICE_TRADES, phoneHref, type BuilderProfile } from "./catalog";

/**
 * Plumbers, electricians and locksmiths. Kept apart from the builder catalog so builder counts,
 * builder area pages and builder profiles are unchanged. Every record below was researched on
 * 9 December 2026 from the sources named in `sources` (see research/trades-2026-12-09.md).
 * Only facts found in those sources are used: no ratings, reviews or availability claims.
 */

export type TradeSlug = "plumbers" | "electricians" | "locksmiths" | "painters-and-decorators" | "landscapers" | "tree-surgeons" | "roofers" | "kitchen-fitters" | "bathroom-fitters" | "fencing-contractors" | "security-companies" | "heating-engineers" | "window-and-door-fitters" | "solar-installers" | "drainage-engineers" | "damp-proofing-specialists" | "pest-control" | "plasterers" | "flooring-fitters" | "driveway-installers" | "removals" | "cleaners" | "window-cleaners" | "gardeners" | "skip-hire" | "handymen" | "carpenters" | "glaziers" | "garage-door-specialists" | "appliance-repair" | "chimney-sweeps" | "scaffolders";

export type TradeRegister = { label: string; href: string };

export type Trade = {
  slug: TradeSlug;
  /** URL segment for profiles, e.g. /plumber/<slug>/ */
  profileBase: string;
  singular: string;
  plural: string;
  /** schema.org LocalBusiness subtype. */
  schemaType: "Plumber" | "Electrician" | "Locksmith" | "HousePainter" | "RoofingContractor" | "HomeAndConstructionBusiness";
  /** Builder service whose page lists building firms that also offer this work. */
  relatedServiceSlug?: string;
  intro: string;
  registers: TradeRegister[];
  checks: Array<{ heading: string; body: string }>;
  callTips: string[];
  faqs: Array<{ question: string; answer: string }>;
  /** Shown on the hub when the trade is listed only on request (no proactive research). */
  listingInvite?: string;
};

export type TraderCredential = { label: string; detail: string };

export type Trader = {
  slug: string;
  trade: TradeSlug;
  name: string;
  /** Directory area (location slug) the business is based in or listed under. */
  area: string;
  address: string;
  phone: string;
  website: string;
  services: string[];
  credentials: TraderCredential[];
  summary: string;
  sources: Array<{ label: string; href: string }>;
  /** Set when the same business also has a builder profile, so the two pages link to each other. */
  builderSlug?: string;
  /** When the profile was researched, if not the first research date. */
  researchedOn?: string;
};

export const TRADE_RESEARCH_DATE = "9 December 2026";
/** Second research pass (see research/trades-2026-12-10.md). */
export const TRADE_SECOND_RESEARCH_DATE = "10 December 2026";
/** Shown on hub and town pages, which mix profiles from both research passes. */
/** Third research pass (see research/trades-2026-12-11.md). */
export const TRADE_THIRD_RESEARCH_DATE = "11 December 2026";
/** Research date for the fourth batch (12 December 2026). */
export const TRADE_FOURTH_RESEARCH_DATE = "12 December 2026";
/** Research date for the fifth batch (daily run, 12 December 2026). */
export const TRADE_FIFTH_RESEARCH_DATE = "12 December 2026";
/** Research date for the sixth batch (daily run, 13 December 2026, see research/trades-2026-12-13.md). */
export const TRADE_SIXTH_RESEARCH_DATE = "13 December 2026";
/** Research date for the seventh batch (thin-trade fill, 13 December 2026, see research/trades-2026-12-13b.md). */
export const TRADE_SEVENTH_RESEARCH_DATE = "13 December 2026";
export const TRADE_LISTINGS_CHECKED = "9 to 13 December 2026";

/**
 * Local notes for trade-in-town pages: facts specific to that town that change what a homeowner
 * should ask, so each town page says something the other town pages do not.
 */
export const tradeAreaNotes: Partial<Record<TradeSlug, Record<string, { heading: string; body: string }>>> = {
  plumbers: {
    southampton: { heading: "Hard water in Southampton", body: "Southampton's mains water is hard, so limescale builds up in combi boilers, immersion heaters, showers and taps. When you get a boiler or cylinder quote, ask whether it includes a scale reducer or filter, and whether a water softener is worth fitting. A softener needs a separate unsoftened drinking water tap." },
    eastleigh: { heading: "Hard water and older heating in Eastleigh", body: "Eastleigh's mains water is hard, so ask whether a new boiler or cylinder quote includes scale protection, and whether a softener makes sense for your home. Older homes often still have an open-vented system with a tank in the loft: ask whether a combi or system boiler suits your hot water use before you replace it like for like." },
    fareham: { heading: "Hard water in Fareham", body: "Most of Fareham and Gosport is supplied by Portsmouth Water, and the water is hard, so limescale builds up in boilers, cylinders, showers and taps. When you compare boiler or cylinder quotes, ask whether a scale reducer or magnetic filter is included, and whether an unvented cylinder needs a G3 qualified installer and registration with building control." },
    "new-forest": { heading: "Off-grid heating and the National Park", body: "Many New Forest villages have no mains gas and use oil, LPG or electric heating, so ask whether the engineer is OFTEC registered for oil or Gas Safe registered for LPG. Inside the New Forest National Park, the National Park Authority is the planning authority: check with it before fitting a new flue or a heat pump on a listed building or in a conservation area." },
    romsey: { heading: "Oil heating and the conservation area in Romsey", body: "Romsey town is on mains gas, but many villages around it, such as Braishfield, Awbridge, Lockerley and Wellow, are not and use oil or LPG. Ask whether the engineer is OFTEC registered for oil or Gas Safe registered for LPG, and how old the oil tank is. In the town centre conservation area and on listed buildings, check with Test Valley Borough Council before adding a new flue or external pipework." },
    totton: { heading: "Totton, the Waterside and heat pumps", body: "SO40 mixes Totton's mains-gas estates with villages such as Ashurst, Netley Marsh and Cadnam on the edge of the New Forest, where some homes have no gas supply. If you are replacing an oil or LPG boiler, ask whether a heat pump suits the house, and whether the installer is MCS certified, which the government's Boiler Upgrade Scheme grant requires. Ashurst is inside the National Park, so check planning there first." },
    "hedge-end": { heading: "Newer homes around Hedge End", body: "Many homes around Hedge End, Boorley Green and Botley were built in the last 20 years and have a system boiler with a pressurised (unvented) cylinder. The cylinder should be serviced every year by someone G3 qualified, as well as the boiler. If the home is still within its builder's warranty period, check what it covers before altering the heating, so you do not void it." },
    winchester: { heading: "Oil, LPG and older homes around Winchester", body: "Many villages around Winchester are off the mains gas grid and use oil or LPG. Oil boilers and tanks should be fitted and serviced by an OFTEC registered technician, while LPG appliances need a Gas Safe engineer qualified for LPG, so ask which you need. In the city's conservation areas and listed buildings, check with Winchester City Council before adding new flues or external pipework." },
  },
  electricians: {
    southampton: { heading: "Rented homes in Southampton", body: "Southampton has a large private rented sector, and private landlords in England must have an electrical installation condition report (EICR) at least every five years. Many houses in multiple occupation in the city also need a licence from Southampton City Council, which asks for electrical safety evidence. Ask whether the EICR price includes any remedial work and the follow-up certificate." },
    eastleigh: { heading: "Building control in Eastleigh", body: "If an electrician is not registered with a competent person scheme such as NICEIC or NAPIT, notifiable work like a new circuit or consumer unit must be approved through building control before it starts, which adds a fee and an inspection. Using a registered electrician avoids that: they notify the work themselves and you get a compliance certificate afterwards." },
    fareham: { heading: "Coastal homes around Fareham", body: "Homes near the water at Fareham Creek, Portchester, Hill Head and Warsash get salty air, which corrodes outdoor sockets, lights and EV charger fittings. Ask for weatherproof fittings with a suitable IP rating outdoors, and for an RCD-protected circuit for anything in the garden. Many businesses here also cover Gosport and Portsmouth, so say exactly where the job is when you call." },
    romsey: { heading: "Outbuildings and rural homes around Romsey", body: "Around Romsey many homes have long drives, garages, workshops or garden offices. A new circuit to an outbuilding or an EV charger is notifiable work under Part P, so use a registered electrician who will certify it, and ask whether the supply needs an armoured cable and its own protection. In Romsey's conservation area, check with Test Valley Borough Council before fitting new external lights on a listed building." },
    "new-forest": { heading: "Holiday lets and thatched homes in the New Forest", body: "Many New Forest homes are let to holidaymakers, and insurers and letting agents often ask owners for an up-to-date Electrical Installation Condition Report (EICR). The forest also has many thatched cottages: ask the electrician how they will route cables and fit lights in the roof space safely, because heat from fittings near thatch is a fire risk. Say which village you are in when you call, as some firms only cover part of the district." },
    winchester: { heading: "Listed buildings and conservation areas in Winchester", body: "Much of central Winchester is a conservation area and the district has many listed buildings. Rewiring a listed building can need listed building consent if it affects historic fabric, such as chasing old plaster, lifting historic floors or fitting new external lights. Ask Winchester City Council before work starts, and ask the electrician whether they have rewired period homes before." },
  },
  "painters-and-decorators": {
    southampton: { heading: "Fire doors in Southampton flats and shared houses", body: "Many Southampton homes are flats or houses in multiple occupation with fire doors. Fire doors have intumescent strips and smoke seals in the edge or frame that must not be painted over, and the doors should still close fully on their own afterwards. If you are a landlord or live in a flat, tell the decorator which doors are fire doors before work starts." },
  },
  landscapers: {
    southampton: { heading: "Terraced gardens and skips in Southampton", body: "Many Southampton terraces have no side access, so soil, slabs and waste have to go through the house or over a back lane. Ask how the landscaper will protect floors and how waste will be removed. A skip on the road or pavement needs a permit from Southampton City Council, which the skip company usually arranges: ask who is responsible for it." },
  },
  roofers: {
    southampton: { heading: "Terraces, slate roofs and scaffold licences in Southampton", body: "Many Victorian and Edwardian terraces in Shirley, Freemantle, Portswood and Woolston still have natural slate roofs and shared chimney stacks. Ask whether the roofer will reuse or replace the slates, and talk to your neighbour before work on a shared stack. Scaffolding on a pavement or road needs a licence from Southampton City Council: ask whether the scaffolder arranges it." },
    fareham: { heading: "Wind on the coast around Fareham", body: "Homes near the water at Hill Head, Stubbington, Warsash and Portchester take strong south-westerly winds, which lift poorly fixed tiles, ridges and flat roof edges. On a re-roof, ask whether every tile and the ridge will be mechanically fixed to BS 5534, and whether dry-fix ridge and verge systems are included rather than mortar alone." },
    eastleigh: { heading: "Building control for re-roofs in Eastleigh", body: "If a roofer is not registered with a competent person scheme such as CompetentRoofer, a re-roof that replaces more than a quarter of the roof covering has to be notified to Eastleigh Borough Council's building control, which adds a fee and an inspection. Ask who will notify the work, and whether the price includes upgrading loft insulation if building control asks for it." },
    "hedge-end": { heading: "Bats and older roofs around Hedge End and Botley", body: "Bats often roost in roof spaces and under tiles, especially in older houses near the countryside around Botley and Curdridge. All bat species are protected, so if there are droppings or other signs of bats, work should stop until an ecologist has advised. Ask the roofer whether they check for bats before stripping a roof." },
  },
  "kitchen-fitters": {
    southampton: { heading: "Gas hobs and new circuits in Southampton kitchens", body: "Many Southampton homes switching from gas to induction hobs need a new cooker circuit, which is notifiable electrical work under Part P. Capping off the gas supply must be done by a Gas Safe engineer. Ask whether the kitchen fitter's price includes both, and who will issue the electrical certificate and Building Regulations compliance certificate." },
    eastleigh: { heading: "Knocking through in Eastleigh homes", body: "Many 1930s and post-war houses in Eastleigh, Bishopstoke and Chandler's Ford have a separate kitchen and dining room. Removing the wall between them usually means a steel beam, a structural engineer's calculations and approval from Eastleigh Borough Council's building control. Ask the fitter whether they organise the structural work or only fit the kitchen afterwards." },
  },
  "bathroom-fitters": {
    eastleigh: { heading: "Showrooms, supply only and who fits in Eastleigh", body: "Eastleigh has trade parks where you can see bathrooms before you buy, and some showrooms sell supply only while others manage the whole fit. If you buy supply only, check who is responsible if a part arrives damaged or the wrong size, and whether your fitter will accept products they did not supply. Moving a toilet or adding a shower may need new waste runs or an electrical circuit, which is notifiable under Part P." },
    southampton: { heading: "Bathrooms in Southampton flats", body: "If you own a flat, your lease may need the freeholder's consent before you move a bathroom, change the floor or fit a wet room, and a leak can damage the flat below. Check the lease and ask the fitter how the floor and shower will be waterproofed. Many Southampton flats have small bathrooms with no window, so ask what extractor fan will be fitted." },
    fareham: { heading: "Accessible bathrooms in Fareham", body: "If someone in the home needs a level-access shower or other adaptations, Fareham Borough Council may be able to help through a Disabled Facilities Grant, after an assessment by an occupational therapist. Apply before work starts, because work already done may not be covered, and ask the fitter whether they have built accessible bathrooms before." },
  },
  "tree-surgeons": {
    southampton: { heading: "Conservation areas and tree preservation orders in Southampton", body: "Southampton City Council protects many trees with tree preservation orders, and trees in its conservation areas, such as the Old Town, are protected too. You must apply to the council before pruning or felling a protected tree, or give six weeks' notice in a conservation area. Ask the tree surgeon to check and make the application, and check birds are not nesting before work in spring." },
    fareham: { heading: "Council tree contractors and protected trees in Fareham", body: "Fareham Borough Council publishes the tree contractors it uses under its Tree Maintenance Framework, and three of the four firms listed here are on it. Before pruning or felling, check whether the tree has a tree preservation order or stands in one of the borough's conservation areas, such as Titchfield village or Fareham High Street, because both need notice to or consent from Fareham Borough Council first. Ask the tree surgeon who will apply." },
  },
  "solar-installers": {
    eastleigh: { heading: "Grid connection and flats in Eastleigh", body: "Eastleigh is on the Scottish and Southern Electricity Networks (SSEN) grid. Most home solar systems are notified to SSEN after fitting, but larger systems, or solar with a big battery, may need approval before installation, so ask your installer which applies and who will apply. If you own a flat or a leasehold house, check your lease and ask the freeholder before panels go on a shared roof." },
  },
  "window-and-door-fitters": {
    fareham: { heading: "Coastal homes and FENSA in Fareham", body: "Homes near the shore in Portchester, Stubbington, Hill Head and Warsash face salt air and strong winds, so ask which hardware and finishes are rated for coastal sites and what the guarantee covers. Replacement windows must meet building regulations: ask whether the installer is FENSA or Certass registered so they can self-certify, or the council's building control will need to inspect." },
    southampton: { heading: "Flats and conservation areas in Southampton", body: "Many Southampton homes are flats, where the window frames are often part of the building the freeholder owns, so check your lease and get written consent before ordering. In conservation areas, and especially where an Article 4 direction applies, new windows on the front of a house may need planning permission, so check with Southampton City Council first. Replacement windows must meet building regulations: ask for the FENSA or Certass certificate when the job is finished." },
  },
  "fencing-contractors": {
    "new-forest": { heading: "Commoners' animals and fencing in the New Forest", body: "Ponies, cattle and donkeys graze freely across much of the New Forest, so gates must be kept shut and gardens next to open forest need fencing that keeps them out. If your boundary adjoins Forestry England land, check who owns the fence before replacing it. Inside the National Park, a new fence or wall over 1 metre next to a road needs planning permission from the National Park Authority." },
  },
  "heating-engineers": {
    southampton: { heading: "Flats, flues and older boilers in Southampton", body: "Many Southampton homes are flats or terraces where a new boiler's flue has to go through a wall near windows, doors or a neighbour's boundary, and the rules on flue position are strict. Ask the engineer to check the flue route at the survey. If you rent your home out, the landlord gas safety record must be renewed every 12 months, and Southampton City Council licenses many houses in multiple occupation, which also need it." },
  },
  cleaners: {
    southampton: { heading: "Student lets and deposits in Southampton", body: "Southampton has a large student and rented market, and June and July are busy for end of tenancy cleans in Portswood, Highfield, Shirley and Polygon. Book early for those months, check the clean against your check-in inventory, and remember that a landlord can only deduct for cleaning needed to return the home to its condition at the start, allowing for fair wear and tear." },
  },
  handymen: {
    southampton: { heading: "Flats, landlords and parking in Southampton", body: "Much of central Southampton is flats and shared houses. If you rent, ask your landlord before drilling or fixing to walls, and if you own a leasehold flat, check the lease before changing anything that affects the building. Many inner streets have residents' parking zones, so ask the handyman whether they need a visitor permit or a nearby car park." },
  },
  "appliance-repair": {
    southampton: { heading: "Repair or replace, and who made the machine, in Southampton", body: "Before booking a repair, check whether the appliance is still under the maker's guarantee or an extended warranty, as an independent repair can void it. Ask for the call-out charge and whether it is deducted from the repair, and get the model and serial number ready so the engineer can bring the right part. Many Southampton flats have washing machines in small kitchens, so check access and parking for the visit." },
  },
  "damp-proofing-specialists": {
    southampton: { heading: "Solid walls, condensation and rented homes in Southampton", body: "Many Victorian and Edwardian terraces in Shirley, Freemantle and Portswood have solid brick walls with no cavity, where damp is often caused by condensation, leaking gutters or high ground levels rather than rising damp. Ask for a survey that names the cause before agreeing to an injected damp course. If you rent and the landlord does not act, Southampton City Council's private sector housing team can inspect." },
  },
  "drainage-engineers": {
    southampton: { heading: "Shared sewers and Southern Water in Southampton", body: "Southern Water is responsible for the public sewers in Southampton, including most shared drains and the lateral drain outside your property boundary. If a blockage affects neighbours too, or sits beyond your boundary, call Southern Water first, as clearing it is free. A drainage engineer's CCTV survey can show where the blockage is before you pay for repairs." },
  },
  gardeners: {
    southampton: { heading: "Green waste and small gardens in Southampton", body: "Southampton City Council collects garden waste only if you pay for its subscription service, so ask whether the gardener's price includes taking clippings away. Anyone who removes waste for you should be a registered waste carrier, which you can check on the Environment Agency's public register. Many terraced gardens have no side access, so ask how cuttings will be carried through." },
  },
  scaffolders: {
    southampton: { heading: "Licences and neighbours for scaffolding in Southampton", body: "Scaffolding that stands on a pavement or road in Southampton needs a licence from Southampton City Council, which the scaffolder usually applies for. If the scaffold has to stand on a neighbour's land in a tightly packed terrace, you need their permission first. Ask whether the scaffold will have an alarm or ladder guards, as scaffolds can give easy access to upper windows." },
    eastleigh: { heading: "Hampshire County Council licences in Eastleigh", body: "In Eastleigh, Chandler's Ford and Bishopstoke the highway authority is Hampshire County Council, not the borough council, so a scaffold on a pavement or road needs a licence from Hampshire County Council. Ask the scaffolder to apply and to show you the licence, and to say how long the hire period is and what extra weeks cost if the job overruns." },
  },
  "window-cleaners": {
    southampton: { heading: "Flats, rounds and water-fed poles in Southampton", body: "Many Southampton window cleaners use water-fed poles, which reach several storeys from the ground, but high-rise flats usually need specialist access arranged by the building's managing agent. For houses, ask how often the round visits, whether frames and sills are included, and whether you can pay per clean. Check the cleaner holds public liability insurance." },
  },
  carpenters: {
    southampton: { heading: "Period doors and fire doors in Southampton homes", body: "Victorian and Edwardian houses in areas such as Portswood, Shirley and Freemantle often have original panelled doors, skirting and stairs that can be repaired or matched rather than replaced. In houses converted to flats or HMOs, doors onto escape routes usually need to be fire doors, so ask the carpenter to confirm the rating and fitting before work starts." },
  },
  glaziers: {
    southampton: { heading: "Check who will actually attend in Southampton", body: "Search results for emergency glaziers in Southampton are full of call centres that pass jobs to whoever is free. The firms listed here give a local address. After a break-in, report it to Hampshire and Isle of Wight Constabulary, get a crime reference number for your insurer, and ask the glazier to board up first if the glass cannot be replaced the same day." },
  },
  plasterers: {
    southampton: { heading: "Victorian walls and lime plaster in Southampton", body: "Many terraced houses in Shirley, Portswood, Freemantle and Bevois Valley have solid brick walls and original lime plaster. Patching them with modern gypsum can trap moisture and cause blown plaster or damp patches. Ask the plasterer whether they work with lime, and whether a wall really needs hacking off or just a skim. Artex in older homes may contain asbestos, so have it tested before it is sanded." },
  },
};

/** Minimum listings before a trade-in-town page is published, matching the builder pages. */
export const MIN_TRADE_AREA_PROFILES = 3;

const GAS_SAFE: TradeRegister = { label: "Gas Safe Register", href: "https://www.gassaferegister.co.uk/" };
const WATERSAFE: TradeRegister = { label: "WaterSafe (approved plumbers)", href: "https://www.watersafe.org.uk/" };
const ELECTRICAL_CP: TradeRegister = { label: "Electrical Competent Person register", href: "https://www.electricalcompetentperson.co.uk/" };
const NICEIC: TradeRegister = { label: "NICEIC contractor search", href: "https://www.niceic.com/find-contractor" };
const NAPIT: TradeRegister = { label: "NAPIT member search", href: "https://www.napit.org.uk/" };
const MLA: TradeRegister = { label: "Master Locksmiths Association", href: "https://www.locksmiths.co.uk/" };
const PDA: TradeRegister = { label: "Painting and Decorating Association", href: "https://www.paintingdecoratingassociation.co.uk/" };
const ARB: TradeRegister = { label: "Arboricultural Association approved contractors", href: "https://www.trees.org.uk/Find-a-Tree-Surgeon" };
const NFRC: TradeRegister = { label: "National Federation of Roofing Contractors", href: "https://www.nfrc.co.uk/" };
const COMPETENT_ROOFER: TradeRegister = { label: "CompetentRoofer register", href: "https://www.competentroofer.co.uk/" };
const APL: TradeRegister = { label: "Association of Professional Landscapers", href: "https://www.landscaper.org.uk/" };
const TRUSTMARK: TradeRegister = { label: "TrustMark", href: "https://www.trustmark.org.uk/" };
const OFTEC: TradeRegister = { label: "OFTEC (oil heating) register", href: "https://www.oftec.org/" };
const MCS: TradeRegister = { label: "MCS certified installers", href: "https://mcscertified.com/" };
const RECC: TradeRegister = { label: "Renewable Energy Consumer Code", href: "https://www.recc.org.uk/" };
const FENSA: TradeRegister = { label: "FENSA installer search", href: "https://www.fensa.org.uk/" };
const CERTASS: TradeRegister = { label: "Certass", href: "https://www.certass.co.uk/" };
const PCA: TradeRegister = { label: "Property Care Association", href: "https://www.property-care.org/" };
const BPCA: TradeRegister = { label: "British Pest Control Association", href: "https://bpca.org.uk/" };
const NPTA: TradeRegister = { label: "National Pest Technicians Association", href: "https://www.npta.org.uk/" };
const MARSHALLS: TradeRegister = { label: "Marshalls Register", href: "https://www.marshalls.co.uk/homeowners/find-an-installer" };
const BAR: TradeRegister = { label: "British Association of Removers", href: "https://bar.co.uk/" };
const FWC: TradeRegister = { label: "Federation of Window Cleaners", href: "https://www.fwc.org.uk/" };
const WASTE_CARRIERS: TradeRegister = { label: "Environment Agency waste carrier register", href: "https://environment.data.gov.uk/public-register/view/search-waste-carriers-brokers" };
const GGF: TradeRegister = { label: "Glass and Glazing Federation", href: "https://www.ggf.org.uk/" };
const NACS: TradeRegister = { label: "National Association of Chimney Sweeps", href: "https://www.nacs.org.uk/" };
const GUILD_SWEEPS: TradeRegister = { label: "Guild of Master Sweeps", href: "https://www.guild-of-master-sweeps.co.uk/" };
const HETAS: TradeRegister = { label: "HETAS", href: "https://www.hetas.co.uk/" };
const NASC: TradeRegister = { label: "National Access and Scaffolding Confederation", href: "https://nasc.org.uk/" };
const SIA: TradeRegister = { label: "SIA register of licence holders", href: "https://services.sia.homeoffice.gov.uk/rolh" };
const SIA_ACS: TradeRegister = { label: "SIA approved contractors", href: "https://www.gov.uk/guidance/sia-approved-contractor-scheme" };
const COMPANIES_HOUSE: TradeRegister = { label: "Companies House", href: "https://find-and-update.company-information.service.gov.uk/" };

export const trades: Trade[] = [
  {
    slug: "plumbers",
    profileBase: "plumber",
    singular: "Plumber",
    plural: "Plumbers",
    schemaType: "Plumber",
    relatedServiceSlug: "plumbing",
    intro: "Plumbing and heating businesses in Southampton and nearby Hampshire, researched from public sources. Many also service boilers, so check gas registration before any gas work.",
    registers: [GAS_SAFE, WATERSAFE, COMPANIES_HOUSE],
    checks: [
      { heading: "Gas work needs Gas Safe", body: "By law, anyone working on a gas boiler, fire, hob or pipework must be on the Gas Safe Register. Ask for the engineer's Gas Safe ID card and check the number on the register. The back of the card lists the types of gas work they are qualified for, such as domestic boilers or cookers." },
      { heading: "Unvented cylinders need G3", body: "Pressurised (unvented) hot water cylinders must be fitted by someone qualified to Building Regulations Part G3. Ask whether the plumber holds G3 and will register the installation with building control or through a scheme." },
      { heading: "Water fittings", body: "WaterSafe lists plumbers approved to work under the water fittings regulations, who can certify that new pipework and fittings comply. It is worth checking for new bathrooms, outside taps and water softeners." },
      { heading: "Prices before work starts", body: "For a repair, ask for the call-out charge, the hourly or fixed rate and whether parts and VAT are extra. For an installation, get a written quote that lists the boiler or cylinder model, the controls and the warranty." },
    ],
    callTips: [
      "Say what is happening: a leak, no hot water, no heating, a blocked drain or a new installation.",
      "If it is a leak, tell them whether you have turned off the stopcock and where it is.",
      "Give the boiler make and model if the job involves heating.",
      "Ask for the call-out charge and when they can attend.",
    ],
    faqs: [
      { question: "How do I check a plumber is Gas Safe registered?", answer: "Ask for the engineer's Gas Safe ID card and search the licence number or business on the Gas Safe Register website, or call the register. Check that the card covers the type of gas work you need. Plumbers who only do water work do not need Gas Safe registration." },
      { question: "Do I need a plumber or a heating engineer?", answer: "Leaks, taps, toilets, showers and pipework are plumbing. Boilers, radiators and central heating are heating work, and anything touching gas must be done by a Gas Safe registered engineer. Many of the businesses listed here do both, so say which you need when you call." },
      { question: "What should I do in a plumbing emergency?", answer: "Turn off the water at the stopcock, usually under the kitchen sink, and switch off electrics near any leak. If you smell gas, leave the property and call the National Gas Emergency number on 0800 111 999 before contacting a plumber." },
    ],
  },
  {
    slug: "electricians",
    profileBase: "electrician",
    singular: "Electrician",
    plural: "Electricians",
    schemaType: "Electrician",
    relatedServiceSlug: "electrical-services",
    intro: "Electricians and electrical contractors in Southampton and nearby Hampshire, researched from public sources, with the scheme each one says it is registered with.",
    registers: [ELECTRICAL_CP, NICEIC, NAPIT, COMPANIES_HOUSE],
    checks: [
      { heading: "Registered for Part P", body: "Notifiable electrical work in a home, such as a new circuit, a consumer unit replacement or work in a bathroom, must meet Part P of the Building Regulations. An electrician registered with a competent person scheme such as NICEIC or NAPIT can self-certify it. Check the business on the Electrical Competent Person register." },
      { heading: "Certificates when the job is done", body: "You should get an Electrical Installation Certificate (or a Minor Works Certificate for small jobs) and, for notifiable work, a Building Regulations compliance certificate from the scheme. Keep them: you will need them when you sell the home." },
      { heading: "EICRs for landlords", body: "Private landlords in England must have the electrical installation inspected at least every five years and give tenants a copy of the Electrical Installation Condition Report (EICR). Ask whether the price covers any remedial work the report finds." },
      { heading: "What the quote includes", body: "Ask whether the price covers chasing walls, lifting floorboards, making good, fittings and certification. A full rewire usually needs replastering and redecorating afterwards, which may be extra." },
    ],
    callTips: [
      "Say what has happened: a tripped switch that will not reset, a fault, or new work you want.",
      "For a fault, tell them which circuits are affected and whether anything is burning or hot.",
      "For new work, list the sockets, lights or circuits you want and send photos of the fuse box.",
      "Ask which scheme they are registered with and check it before work starts.",
    ],
    faqs: [
      { question: "How do I check an electrician is registered?", answer: "Search the business on the Electrical Competent Person register, which covers NICEIC, NAPIT and other approved schemes. You can also search NICEIC or NAPIT directly. Registration means the electrician's work is assessed and they can self-certify notifiable work under Part P." },
      { question: "Is a consumer unit (fuse box) replacement notifiable?", answer: "Yes. Replacing a consumer unit is notifiable work under Part P, so it must be done by a registered electrician who will self-certify it, or be approved through building control. You should receive an Electrical Installation Certificate and a Building Regulations compliance certificate." },
      { question: "How often should a home have an electrical check?", answer: "The usual guidance is an inspection every 10 years for an owner-occupied home and every 5 years for a rented home, when it changes hands, or sooner if you notice problems. Landlords in England must have an EICR at least every five years." },
    ],
  },
  {
    slug: "locksmiths",
    profileBase: "locksmith",
    singular: "Locksmith",
    plural: "Locksmiths",
    schemaType: "Locksmith",
    intro: "Locksmiths in Southampton and nearby Hampshire. Every business listed here appeared in the Master Locksmiths Association directory as an MLA approved company when we researched it.",
    registers: [MLA, COMPANIES_HOUSE],
    checks: [
      { heading: "Locksmithing is not regulated", body: "Anyone in the UK can call themselves a locksmith, with no licence or qualification. The Master Locksmiths Association (MLA) vets and inspects its approved companies, so checking the MLA directory is the quickest way to find a locksmith with an independent check behind them." },
      { heading: "Get the full price first", body: "Before a locksmith sets off, ask for the total price: call-out, labour, any new lock and VAT, and whether it changes at night or at weekends. Be wary of a low headline price that only covers the call-out." },
      { heading: "Local, not a call centre", body: "Some advertised 'local' numbers go to national call centres that pass the job on. Ask where the locksmith is based and the name of the business that will attend, and check it against the address on its website." },
      { heading: "Insurance-rated locks", body: "Many home insurance policies ask for a particular standard of lock, such as BS 3621 on wooden doors. If you are replacing a lock, tell the locksmith what your policy requires." },
    ],
    callTips: [
      "Say whether you are locked out, need a lock changed or repaired, or want a security upgrade.",
      "Describe the door: uPVC, composite or wooden, and the type of lock if you know it.",
      "Ask for the total price before they set off, including VAT.",
      "Have proof you live at the address ready, because a good locksmith will ask for it.",
    ],
    faqs: [
      { question: "How do I know a locksmith is genuine?", answer: "Check the business in the Master Locksmiths Association directory, ask where it is based and get the total price before work starts. A genuine locksmith will also ask you to prove you live at the property before opening a door." },
      { question: "Will a locksmith have to break my lock?", answer: "Most lockouts can be opened without damaging the lock. Ask whether the locksmith will try non-destructive entry first, and what it will cost if the lock has to be drilled and replaced." },
      { question: "Can I just change the lock barrel myself?", answer: "On many uPVC and composite doors the cylinder (barrel) can be swapped with a screwdriver if you know the size. A locksmith can match the size, fit an anti-snap cylinder and check the rest of the door mechanism, which often wears out on uPVC doors." },
    ],
  },
  {
    slug: "painters-and-decorators",
    profileBase: "decorator",
    singular: "Painter and decorator",
    plural: "Painters and decorators",
    schemaType: "HousePainter",
    intro: "Painters and decorators working in Southampton and nearby Hampshire, researched from their own websites and public listings. Decorating is not a regulated trade, so the checks below matter more than any badge.",
    registers: [PDA, TRUSTMARK, COMPANIES_HOUSE],
    checks: [
      { heading: "What the quote covers", body: "Ask for a written quote per room or per elevation that lists the preparation (filling, sanding, priming), the number of coats, the paint brand and finish, and whether ceilings, woodwork and radiators are included. Two quotes that look far apart often differ only in preparation." },
      { heading: "Lead paint in older homes", body: "Homes built before the 1960s, including many Victorian and Edwardian terraces in Southampton, can have lead paint under newer layers. Ask how the decorator will deal with it: dry sanding and burning off old lead paint create harmful dust and fumes, so wet sanding or chemical strippers and dust extraction are safer." },
      { heading: "Exterior work and weather", body: "Masonry and timber need dry weather and temperatures above about 5 to 10 °C, depending on the paint. Ask how the decorator handles delays, whether scaffolding or towers are included, and how long they guarantee exterior work against flaking." },
      { heading: "Insurance and who does the work", body: "Ask for proof of public liability insurance and whether the person quoting will do the work or pass it to someone else. Membership of the Painting and Decorating Association or a TrustMark scheme means the business has signed up to a code of practice and complaints process." },
    ],
    callTips: [
      "Say which rooms or outside areas, and roughly how big they are.",
      "Mention any damp, cracks, wallpaper to strip or old paint that is peeling.",
      "Say whether you will supply the paint or want the decorator to.",
      "Ask when they could start and how many days the job will take.",
    ],
    faqs: [
      { question: "How long does it take to decorate a room?", answer: "A typical bedroom or living room takes one to three days for walls, ceiling and woodwork, depending on the preparation needed and drying times between coats. Stripping wallpaper or repairing plaster adds time." },
      { question: "Should I buy the paint myself?", answer: "You can, but many decorators prefer to supply trade paint, which often covers better than retail paint and comes with trade discounts. If you supply it, agree the exact product and quantity first so the job is not delayed." },
      { question: "Do I need to empty the room first?", answer: "Ask the decorator. Most will move and cover furniture, but it is quicker and cheaper if you remove small items, pictures and anything fragile, and clear space around the walls." },
    ],
  },
  {
    slug: "landscapers",
    profileBase: "landscaper",
    singular: "Landscaper",
    plural: "Landscapers",
    schemaType: "HomeAndConstructionBusiness",
    intro: "Landscapers, garden designers and patio and driveway installers in Southampton and nearby Hampshire, researched from Which? Trusted Traders and company websites.",
    registers: [APL, TRUSTMARK, COMPANIES_HOUSE],
    checks: [
      { heading: "Front gardens and driveways", body: "In England, paving more than 5 m² of a front garden needs planning permission unless the surface is permeable (such as porous block paving or resin bound stone) or the rainwater drains onto a lawn or border. Ask the installer which you are getting." },
      { heading: "Dropped kerbs", body: "A new driveway that crosses the pavement needs a dropped kerb approved by the highway authority, such as Southampton City Council or Hampshire County Council, and fitted by an approved contractor. Get approval before the driveway is built." },
      { heading: "Fences, walls and trees", body: "Fences and walls over 2 metres high, or over 1 metre next to a road, usually need planning permission. Trees covered by a tree preservation order, or in a conservation area, need council consent before they are cut or removed." },
      { heading: "Groundwork and drainage", body: "Most of the cost of a patio or driveway is in the groundwork: digging out, a compacted sub-base and falls that carry water away from the house. Ask for the depth of sub-base, how surface water will drain and how long the work is guaranteed." },
    ],
    callTips: [
      "Say what you want: a patio, driveway, lawn, fencing, planting or a full redesign.",
      "Give rough measurements and send photos of the garden, including access for machinery.",
      "Mention slopes, drainage problems, trees and any manholes in the area.",
      "Ask whether design, waste removal and skips are included in the price.",
    ],
    faqs: [
      { question: "Do I need planning permission for a new driveway?", answer: "Not if it is permeable or drains onto your own garden. Paving more than 5 m² of a front garden with an impermeable surface that drains to the road needs planning permission. A dropped kerb always needs approval from the highway authority." },
      { question: "When is the best time to landscape a garden?", answer: "Hard landscaping such as patios and driveways can be built most of the year, but frost and heavy rain cause delays. Turf and planting do best in autumn or spring. Good landscapers are often booked months ahead for spring, so ask early." },
      { question: "What is the difference between resin bound and resin bonded?", answer: "Resin bound mixes stone and resin into a smooth, porous surface, which usually meets the permeable-surface rule. Resin bonded scatters stone onto a resin layer, which gives a gravel-like finish but is not porous." },
    ],
  },
  {
    slug: "tree-surgeons",
    profileBase: "tree-surgeon",
    singular: "Tree surgeon",
    plural: "Tree surgeons",
    schemaType: "HomeAndConstructionBusiness",
    intro: "Tree surgeons and arborists working in Southampton and nearby Hampshire, researched from council contractor lists, Companies House and company websites. Many trees in the area are protected, so check before any work is booked.",
    registers: [ARB, TRUSTMARK, COMPANIES_HOUSE],
    checks: [
      { heading: "Tree preservation orders and conservation areas", body: "Many trees are protected by a tree preservation order (TPO), and any tree in a conservation area is protected too. You need consent from the council before pruning or felling a TPO tree, and you must give the council six weeks' notice before work on a tree in a conservation area. Check with your council, such as Southampton City Council, Eastleigh Borough Council or Test Valley Borough Council, and ask the tree surgeon who will apply." },
      { heading: "Approved contractors and qualifications", body: "Tree surgery is not a regulated trade. The Arboricultural Association's ARB Approved Contractor scheme assesses firms' work and safety, and climbers and chainsaw operators should hold NPTC (City & Guilds) certificates. Ask what qualifications the team holds, and whether the work will follow the British Standard for tree work, BS 3998." },
      { heading: "Insurance", body: "Tree work is dangerous and can damage buildings, cars and neighbours' property. Ask for proof of public liability insurance, many councils suggest at least £5 million, and employer's liability insurance if the firm has staff." },
      { heading: "Nesting birds and waste", body: "It is an offence to damage an active bird's nest, so most cutting and hedge work is best planned outside the main nesting season, roughly March to August, unless a check finds no nests. Ask whether the quote includes removing the wood and green waste, grinding the stump, and VAT." },
    ],
    callTips: [
      "Say what you want done: pruning, crown reduction, felling, stump grinding, a hedge or a survey.",
      "Give the rough height of the tree and its species if you know it, and send photos.",
      "Mention access, nearby buildings, power lines and whether the tree overhangs a neighbour.",
      "Ask whether the tree has a preservation order or is in a conservation area, and who will apply for consent.",
    ],
    faqs: [
      { question: "Do I need permission to cut down a tree in my garden?", answer: "Not usually, unless the tree has a tree preservation order or you live in a conservation area, or a planning condition protects it. Ask your council before any work. Felling a protected tree without consent is a criminal offence." },
      { question: "Can I cut back branches from my neighbour's tree?", answer: "You can usually cut branches that overhang your property back to the boundary, unless the tree is protected, but you should not go onto the neighbour's land or harm the tree's health. Offer the branches back to the neighbour, and talk to them first." },
      { question: "How do I check a tree surgeon is qualified?", answer: "Ask whether they are an ARB Approved Contractor, which you can check in the Arboricultural Association's directory, what NPTC certificates the team holds, and for proof of insurance. Ask for a written quote that describes the work to the British Standard, BS 3998." },
    ],
  },
  {
    slug: "roofers",
    profileBase: "roofer",
    singular: "Roofer",
    plural: "Roofers",
    schemaType: "RoofingContractor",
    relatedServiceSlug: "roofing",
    intro: "Roofers and roofing contractors in Southampton and nearby Hampshire, researched from public sources. Building firms whose main listed service is roofing are included, so you can compare everyone in the directory in one place.",
    registers: [NFRC, COMPETENT_ROOFER, TRUSTMARK, COMPANIES_HOUSE],
    checks: [
      { heading: "Re-roofing and building regulations", body: "Replacing more than a quarter of a roof's covering, or renovating more than half of it, is controlled under the Building Regulations, which usually means upgrading the insulation too. A roofer registered with a competent person scheme such as CompetentRoofer can self-certify the work; otherwise it has to go through your council's building control. Ask which applies and who will notify it." },
      { heading: "Tiles fixed to the current standard", body: "Since 2015 the British Standard for slating and tiling, BS 5534, has said every tile on a new or re-laid roof should be mechanically fixed, with ridges and hips fixed mechanically rather than only bedded in mortar. Ask whether the quote follows BS 5534 and includes new breathable membrane and battens." },
      { heading: "Scaffolding and access", body: "Most roof work needs scaffolding. Ask whether it is included in the price, who arranges it, and whether a licence is needed from the council because it stands on the pavement. Check the scaffold firm's insurance as well as the roofer's." },
      { heading: "Guarantees and waste", body: "Ask how long the work is guaranteed, whether the guarantee is insurance-backed if the business stops trading, and whether skips and removal of old tiles, felt and asbestos (if any) are included." },
    ],
    callTips: [
      "Say what is wrong: a leak, slipped or missing tiles, a flat roof, chimney, gutters or a full re-roof.",
      "Say whether the roof is pitched or flat, and what it is covered with if you know: slate, clay or concrete tiles, felt or rubber.",
      "Send photos from the ground or from a window, and say where any water is coming in.",
      "Ask whether scaffolding, skips and VAT are in the price.",
    ],
    faqs: [
      { question: "Do I need planning permission to replace my roof?", answer: "Not usually, if the roof keeps the same shape and similar-looking materials. Listed buildings need listed building consent, and conservation areas or the New Forest National Park can restrict changes to materials, roof lights and dormers, so check with your council first. Building regulations can still apply to a re-roof." },
      { question: "How do I check a roofer is qualified?", answer: "Ask whether the business is a member of the National Federation of Roofing Contractors (NFRC) or registered with CompetentRoofer, and check it on their websites. Ask for proof of public liability insurance and a written quote that describes the materials and the standard of work." },
      { question: "Should I get a flat roof repaired or replaced?", answer: "A small split in felt can often be patched, but an old felt roof that leaks in several places is usually better replaced with a modern system such as GRP fibreglass, EPDM rubber or torch-on felt. Ask the roofer to explain the options and how long each is guaranteed." },
    ],
  },
  {
    slug: "kitchen-fitters",
    profileBase: "kitchen-fitter",
    singular: "Kitchen fitter",
    plural: "Kitchen fitters",
    schemaType: "HomeAndConstructionBusiness",
    relatedServiceSlug: "kitchens-and-bathrooms",
    intro: "Kitchen fitters and kitchen design and installation companies in Southampton and nearby Hampshire, researched from public sources. Building firms whose main listed service is kitchens and bathrooms are included too.",
    registers: [GAS_SAFE, ELECTRICAL_CP, TRUSTMARK, COMPANIES_HOUSE],
    checks: [
      { heading: "Who does the gas and electrics", body: "Moving or connecting a gas hob or cooker must be done by a Gas Safe registered engineer. A new circuit, for example for an induction hob or electric oven, is notifiable electrical work under Part P, so it needs a registered electrician or building control approval. Ask whether the fitter does this work or brings in registered trades, and who issues the certificates." },
      { heading: "Supply only or fit only", body: "Some companies design and supply the kitchen and fit it; others fit a kitchen you have bought elsewhere. If you buy the units yourself, agree who checks the delivery, who deals with damaged or missing parts, and whether the fitter's price includes worktop cutting, plinths, end panels and appliances." },
      { heading: "What the quote should list", body: "A written quote should list removing the old kitchen, plumbing and electrical work, worktop templating and fitting, tiling or splashbacks, flooring, plastering and decorating, and waste removal. Gaps between quotes are often in these extras." },
      { heading: "Knocking through", body: "Opening a kitchen into a dining room often means removing a load-bearing wall, which needs a structural engineer's design and Building Regulations approval. Ask whether the company arranges this or only fits the kitchen afterwards." },
    ],
    callTips: [
      "Say whether you need design and supply as well as fitting, or fitting only.",
      "Give the room size and send photos and a rough plan, including where the sink, hob and boiler are now.",
      "Say whether anything is moving: the sink, the hob, the boiler or a wall.",
      "Ask how long the kitchen will be out of use and when they could start.",
    ],
    faqs: [
      { question: "How long does it take to fit a kitchen?", answer: "A like-for-like replacement often takes one to two weeks of work, plus a gap of a week or two while stone or quartz worktops are templated and made. Moving plumbing, gas or walls, and plastering and tiling, add time." },
      { question: "Do I need building regulations approval for a new kitchen?", answer: "Not for replacing units like for like. Approval is needed for new electrical circuits (unless a registered electrician self-certifies them), new drainage, removing load-bearing walls and changes to ventilation, so ask the fitter what applies." },
      { question: "Can I buy the kitchen and get someone else to fit it?", answer: "Yes. Many fitters work on kitchens from retailers and trade suppliers. Agree in writing who is responsible for checking the delivery and for missing or damaged parts before work starts." },
    ],
  },
  {
    slug: "bathroom-fitters",
    profileBase: "bathroom-fitter",
    singular: "Bathroom fitter",
    plural: "Bathroom fitters",
    schemaType: "HomeAndConstructionBusiness",
    relatedServiceSlug: "kitchens-and-bathrooms",
    intro: "Bathroom fitters, wet room installers and bathroom design and installation companies in Southampton and nearby Hampshire, researched from public sources. Building firms whose main listed service is kitchens and bathrooms are included too.",
    registers: [WATERSAFE, ELECTRICAL_CP, GAS_SAFE, COMPANIES_HOUSE],
    checks: [
      { heading: "Electrics in a bathroom", body: "New electrical work in a bathroom, such as a new circuit for an electric shower or underfloor heating, is notifiable under Part P, and lights and fittings must suit the zones around the bath and shower. Ask whether the fitter uses a registered electrician and who issues the certificate." },
      { heading: "Ventilation", body: "A bathroom needs mechanical extraction under the Building Regulations. If the fan is being replaced or a bathroom is being created, ask what extract rate the new fan gives and whether it is ducted to the outside, not into the loft." },
      { heading: "Waterproofing and tiling", body: "Wet rooms and walk-in showers need a proper waterproof membrane or tanking under the tiles and a correct fall to the drain. Ask which system will be used and whether it carries a guarantee, and whether the floor needs strengthening or raising." },
      { heading: "What the quote covers", body: "Ask whether the price includes removal of the old suite, plumbing, electrics, plastering, tiling, flooring, the extractor fan, decorating and waste, and whether you or the fitter supply the sanitaryware. Many 'fit only' prices exclude tiling and electrics." },
    ],
    callTips: [
      "Say whether you want a like-for-like replacement, a new layout, a wet room or an accessible bathroom.",
      "Give the room size and send photos, including the boiler or hot water cylinder if the shower depends on it.",
      "Say whether you will supply the suite and tiles or want the fitter to.",
      "Ask how many days the bathroom will be out of use.",
    ],
    faqs: [
      { question: "How long does a bathroom refit take?", answer: "A straightforward replacement usually takes one to two weeks. A new layout, a wet room or replastering adds time, as does waiting for tiles or a made-to-measure shower screen." },
      { question: "Will my water pressure work with a new shower?", answer: "It depends on your hot water system. Combi boilers and unvented cylinders give mains pressure; older gravity-fed systems may need a pump or an electric shower. Ask the fitter to check before you choose a shower." },
      { question: "Can I get help paying for an accessible bathroom?", answer: "If someone in the home is disabled, your council may be able to help through a Disabled Facilities Grant, which can pay for changes such as a level-access shower. Contact your council's housing or adaptations team before work starts, because work done first may not be covered." },
    ],
  },
  {
    slug: "fencing-contractors",
    profileBase: "fencing-contractor",
    singular: "Fencing contractor",
    plural: "Fencing contractors",
    schemaType: "HomeAndConstructionBusiness",
    intro: "Fencing contractors and gate installers in Southampton and nearby Hampshire, researched from company websites, Companies House and public listings.",
    registers: [TRUSTMARK, COMPANIES_HOUSE],
    checks: [
      { heading: "Height and planning", body: "In England you can usually put up a fence, wall or gate up to 2 metres high without planning permission, or up to 1 metre next to a road or footpath used by vehicles. Listed buildings, conservation areas and some newer estates (through a planning condition or covenant) can have tighter rules, so check first." },
      { heading: "Whose fence is it?", body: "Check your title plan and deeds for which boundaries you own before replacing a shared fence, and talk to your neighbour. A fence should go on your side of the boundary line, and the neighbour's agreement is needed to work from their garden." },
      { heading: "Posts and materials", body: "Most failures are posts. Ask whether the quote uses concrete or pressure-treated timber posts, how deep they are set, whether gravel boards keep the panels off the soil, and how long the timber is guaranteed against rot." },
      { heading: "Electric gates", body: "Automatic gates can trap or crush people and must be installed and maintained safely. Ask whether the installer follows the Gate Safe guidance and fits safety edges or photocells, and who will service the gate." },
    ],
    callTips: [
      "Say how many metres of fence and how high, and what type: panels, close-board, post and rail or security fencing.",
      "Send photos, and say whether the old fence and posts need removing.",
      "Mention slopes, tree roots, concrete and access to the garden.",
      "Ask whether removal of the old fence and waste is in the price.",
    ],
    faqs: [
      { question: "How high can my garden fence be?", answer: "Usually up to 2 metres without planning permission, or 1 metre next to a highway used by vehicles. Trellis on top counts towards the height. Check with your council if the property is listed, in a conservation area or covered by a planning condition." },
      { question: "Which side of the fence should face my neighbour?", answer: "There is no legal rule, but it is customary for the smooth face to face the neighbour, with posts and rails on the owner's side. Talk to your neighbour before work starts." },
      { question: "Close-board or panels?", answer: "Close-board fencing is built in place from overlapping vertical boards and is usually stronger in wind. Panel fencing is quicker and cheaper to fit and to replace a section at a time. Ask the contractor which suits an exposed garden." },
    ],
  },
  {
    slug: "security-companies",
    profileBase: "security-company",
    singular: "Security company",
    plural: "Security companies",
    schemaType: "HomeAndConstructionBusiness",
    intro: "Security guarding, keyholding and patrol companies based in Southampton. Security businesses are added when they ask to be listed and their details have been checked against Companies House and the SIA.",
    listingInvite: "Run a security company in Southampton or nearby Hampshire? We add security firms when they ask to be listed. Send your company name, SIA approved contractor status and contact details and we will check them before the listing goes live.",
    registers: [SIA, SIA_ACS, COMPANIES_HOUSE],
    checks: [
      { heading: "SIA licences", body: "Anyone working under contract as a security guard, door supervisor, CCTV operator (public space surveillance) or keyholder must hold a Security Industry Authority licence. Ask for the licence numbers of the staff who will work your site and check them on the SIA register of licence holders." },
      { heading: "Approved Contractor Scheme", body: "The SIA Approved Contractor Scheme is voluntary. Firms that hold it have been assessed against an industry standard. You can check a firm's status on the SIA approved contractor register; not every reputable small firm is in it, so ask." },
      { heading: "Insurance and contract", body: "Ask for public liability and employer's liability insurance certificates, and a written assignment instruction that sets out the hours, duties, patrol routes, response times and what happens if a guard does not turn up." },
      { heading: "Alarms and CCTV are different", body: "Intruder alarm and CCTV installers are not licensed by the SIA. For an alarm that calls the police, use an installer certified by NSI or SSAIB, because police response needs a recognised installer." },
    ],
    callTips: [
      "Say what you need: static guarding, mobile patrols, keyholding and alarm response, event security or CCTV monitoring.",
      "Give the site address, the hours or dates and how many staff you expect to need.",
      "Ask for the SIA licence type and numbers of the staff who will attend.",
      "Ask for a written quote showing the hourly rate, minimum hours and any call-out charges.",
    ],
    faqs: [
      { question: "Does a security guard need a licence?", answer: "Yes, if they are supplied under contract. Security guards, door supervisors, public space CCTV operators, close protection officers and keyholders working for a security company must hold the right SIA licence and carry it while working." },
      { question: "What is keyholding?", answer: "A keyholding service holds the keys to your premises and sends someone to attend when the alarm goes off or there is a problem out of hours. Keyholding for others under contract is an SIA licensable activity." },
      { question: "How do I check an SIA licence?", answer: "Search the licence number or the holder's name on the SIA register of licence holders on GOV.UK. It shows whether the licence is valid and which activities it covers." },
    ],
  },
  {
    slug: "heating-engineers",
    profileBase: "heating-engineer",
    singular: "Heating engineer",
    plural: "Heating engineers",
    schemaType: "HomeAndConstructionBusiness",
    intro: "Boiler and central heating engineers in Southampton and nearby Hampshire, researched from company websites, Companies House and the schemes they name. Plumbing and heating firms that also do general plumbing are listed under plumbers.",
    registers: [GAS_SAFE, OFTEC, MCS, COMPANIES_HOUSE],
    checks: [
      { heading: "Gas Safe registration", body: "Anyone fitting, repairing or servicing a gas boiler, fire or cooker for pay must be on the Gas Safe Register. Ask to see the engineer's Gas Safe ID card, check the back shows the work you need (for example domestic boilers), and search the number on the register." },
      { heading: "Building regulations certificate", body: "A new boiler is notifiable building work. A Gas Safe engineer can self-certify it, and you should get a Building Regulations Compliance Certificate in the post within a few weeks. Keep it with the benchmark checklist for the warranty and for when you sell." },
      { heading: "Warranty and servicing", body: "Manufacturer warranties often run longer when the installer is accredited by that brand, but most need a yearly service by a Gas Safe engineer to stay valid. Ask who registers the warranty and what the service will cost." },
      { heading: "Heat pumps and oil", body: "For the Boiler Upgrade Scheme grant on an air source heat pump, the installer must be MCS certified. Oil boilers are not covered by Gas Safe; look for OFTEC registration instead." },
    ],
    callTips: [
      "Say what you have now: combi, system or regular boiler, gas, oil or LPG, and roughly how old it is.",
      "Give the number of bedrooms and bathrooms, so the engineer can size a replacement.",
      "Say whether the boiler is in the same place or needs moving, and whether the flue goes through a wall or the roof.",
      "Ask whether the quote includes a system flush, a filter, controls and the building regulations notification.",
    ],
    faqs: [
      { question: "How do I check a heating engineer is Gas Safe registered?", answer: "Ask for the engineer's Gas Safe ID card and search the licence number or business name on the Gas Safe Register website. The back of the card lists the types of gas work the engineer is qualified for." },
      { question: "How often should a boiler be serviced?", answer: "Manufacturers usually ask for a service every 12 months to keep the warranty valid. Landlords must also have a gas safety check done every year and give tenants a copy of the record." },
      { question: "Can I get a grant for a heat pump?", answer: "In England the Boiler Upgrade Scheme offers a grant towards an air source or ground source heat pump. The installer must be MCS certified and applies for the grant on your behalf. Check the current amount on GOV.UK." },
    ],
  },
  {
    slug: "window-and-door-fitters",
    profileBase: "window-fitter",
    singular: "Window and door fitter",
    plural: "Window and door fitters",
    schemaType: "HomeAndConstructionBusiness",
    intro: "Double glazing, window, door and conservatory firms in Southampton and nearby Hampshire, researched from manufacturer installer listings, Companies House and company websites.",
    registers: [FENSA, CERTASS, COMPANIES_HOUSE],
    checks: [
      { heading: "FENSA or Certass certificate", body: "Replacement windows and external doors must meet building regulations. Installers registered with a competent person scheme such as FENSA or Certass can self-certify the work. Ask which scheme the firm uses and make sure you receive the certificate, because buyers' solicitors ask for it." },
      { heading: "Deposit and guarantee protection", body: "Ask how your deposit is protected and whether the guarantee is insurance-backed, so it still holds if the company stops trading. Many firms offer this through their competent person scheme or a separate insurer." },
      { heading: "Survey before manufacture", body: "Windows are made to measure. Make sure the firm's own surveyor measures every opening before the order is placed, and check the quote names the frame material, glass specification, locks and colour." },
      { heading: "Fire escape and safety glass", body: "Upstairs rooms usually need at least one window big enough to escape through, and glass in doors and low panes must be safety glass. Ask the fitter to confirm both on the quote." },
    ],
    callTips: [
      "Say how many windows and doors, and the material you want: uPVC, aluminium, timber or composite.",
      "Send photos of the outside of the house, and mention a conservation area or listed building.",
      "Ask whether the price includes removing the old frames, making good inside and out, and disposal.",
      "Ask which competent person scheme will certify the work and how long the guarantee runs.",
    ],
    faqs: [
      { question: "What is a FENSA certificate?", answer: "It shows that replacement windows or doors were fitted by a FENSA-registered installer and meet building regulations. Certass and some other schemes issue an equivalent certificate. You can check or replace a certificate on the scheme's website." },
      { question: "Do I need planning permission for new windows?", answer: "Usually not, if the new windows look similar to the old ones. Listed buildings, flats and homes in some conservation areas covered by an Article 4 direction can need consent, so check with your council first." },
      { question: "uPVC, aluminium or composite?", answer: "uPVC windows are usually the cheapest. Aluminium frames are slimmer and often used for bi-fold and sliding doors. Composite doors combine a solid core with a tough outer skin. Ask for thermal performance figures to compare quotes." },
    ],
  },
  {
    slug: "solar-installers",
    profileBase: "solar-installer",
    singular: "Solar and EV charger installer",
    plural: "Solar and EV charger installers",
    schemaType: "HomeAndConstructionBusiness",
    intro: "Solar panel, battery storage and electric car charger installers in Southampton and nearby Hampshire, researched from company websites, Companies House and certification schemes.",
    registers: [MCS, RECC, NICEIC, COMPANIES_HOUSE],
    checks: [
      { heading: "MCS certification", body: "Choose an MCS certified installer for solar panels, batteries installed with them and heat pumps. You need an MCS certificate to be paid for exported electricity under the Smart Export Guarantee, and it shows the system was designed and installed to the standard." },
      { heading: "Consumer code", body: "Most MCS installers belong to a consumer code such as RECC or HIES. It covers deposits, sales practices and complaints. Check the firm on the code's member list before you sign." },
      { heading: "Realistic savings", body: "Ask for a written performance estimate based on your roof direction, pitch and shading, and your own electricity use. Be wary of savings claims that assume high energy prices or that you use all the power you generate." },
      { heading: "EV chargers", body: "A home charger needs a dedicated circuit and is notifiable electrical work. Use a registered electrician who will give you an electrical installation certificate and notify building control, and ask whether your supply or fuse needs upgrading first." },
    ],
    callTips: [
      "Say which way your roof faces, roughly how big it is and whether trees or buildings shade it.",
      "Have a recent electricity bill to hand showing your yearly use.",
      "Say whether you want a battery, an EV charger or both, now or later.",
      "Ask for the MCS certificate number and the consumer code the firm belongs to.",
    ],
    faqs: [
      { question: "Do I need planning permission for solar panels?", answer: "Usually not on a house, as long as the panels do not stick out more than 20cm from the roof and are not higher than the highest part of the roof. Listed buildings and flats need consent, and conservation areas have extra limits." },
      { question: "What is the Smart Export Guarantee?", answer: "It is a scheme where energy suppliers pay you for electricity you send back to the grid. To join you usually need an MCS certificate for the installation and an export-capable smart meter. Rates vary by supplier." },
      { question: "Who can install an EV charger at home?", answer: "A qualified electrician, ideally one who is approved by the charger manufacturer and registered with a scheme such as NICEIC or NAPIT. The work must meet the wiring regulations and you should get an electrical installation certificate." },
    ],
  },
  {
    slug: "drainage-engineers",
    profileBase: "drainage-engineer",
    singular: "Drainage engineer",
    plural: "Drainage engineers",
    schemaType: "HomeAndConstructionBusiness",
    intro: "Drain unblocking, CCTV drain survey and drain repair firms in Southampton and nearby Hampshire, researched from company websites, Companies House and Which? Trusted Traders.",
    registers: [COMPANIES_HOUSE, TRUSTMARK],
    checks: [
      { heading: "Whose drain is it?", body: "Since 2011 most shared drains and lateral drains outside your property boundary belong to the water company, which in most of Southampton is Southern Water. If the blockage is in a shared pipe or the public sewer, call the water company first, as it may clear it free." },
      { heading: "Price before the van arrives", body: "Ask for the call-out charge, the hourly or fixed rate, and what happens if the first visit does not clear the blockage. Emergency and out-of-hours rates can be much higher." },
      { heading: "CCTV surveys", body: "For a repair or a house purchase, ask for a CCTV survey with a written report and the video. A good report shows where any defect is and how deep it is, so you can compare repair quotes." },
      { heading: "Insurance claims", body: "Home insurance sometimes covers accidental damage to drains. Check your policy before agreeing to a repair, and ask the engineer for the survey report your insurer will need." },
    ],
    callTips: [
      "Say what is blocked: a sink, toilet, outside gully or manhole, and whether neighbours are affected.",
      "Say whether water is coming up anywhere, and if it is sewage.",
      "Ask for the call-out charge and the price to clear the blockage before the engineer comes.",
      "For a survey, ask whether you will get the video and a written report.",
    ],
    faqs: [
      { question: "Is a blocked drain my responsibility or Southern Water's?", answer: "Pipes that serve only your home and are within your boundary are yours. Shared pipes and pipes outside your boundary are usually the water company's. Southern Water's website explains how to report a sewer blockage." },
      { question: "What is a CCTV drain survey?", answer: "An engineer pushes a camera through the drain and records the inside of the pipe. It shows cracks, root ingress, collapses and the cause of repeated blockages, and is often requested before buying a house or extending over a drain." },
      { question: "Do I need permission to build over a drain?", answer: "If you plan to build within 3 metres of a public sewer, you usually need a build-over agreement with the water company before work starts." },
    ],
  },
  {
    slug: "damp-proofing-specialists",
    profileBase: "damp-specialist",
    singular: "Damp proofing specialist",
    plural: "Damp proofing specialists",
    schemaType: "HomeAndConstructionBusiness",
    intro: "Damp proofing, timber treatment and damp survey firms in Southampton and nearby Hampshire, researched from the Property Care Association member list, Which? Trusted Traders and company websites.",
    registers: [PCA, TRUSTMARK, COMPANIES_HOUSE],
    checks: [
      { heading: "Find the cause first", body: "Most damp in Southampton homes is condensation or water getting in from leaking gutters, high ground levels or failed render, not rising damp. Ask for a written survey that names the cause before anyone sells you an injected damp course." },
      { heading: "Qualified surveyors", body: "Look for a surveyor with the CSRT qualification (Certificated Surveyor in Remedial Treatment) or a firm that is a member of the Property Care Association. An independent surveyor who does not sell treatments can give a second opinion." },
      { heading: "Guarantees", body: "Ask how long the guarantee lasts, what it covers and whether it is insurance-backed, so it still holds if the company stops trading. Guarantees often need you to keep gutters and ventilation in good order." },
      { heading: "Ventilation and mould", body: "Condensation and black mould are usually fixed with better ventilation and heating, such as extractor fans or a positive input ventilation unit, rather than chemical treatments. Landlords must deal with damp and mould that affects tenants' health." },
    ],
    callTips: [
      "Say where the damp is, how high up the wall it goes and whether there is mould or a musty smell.",
      "Mention recent leaks, rendering or changes to the ground level outside.",
      "Say whether you need a survey for a house purchase or mortgage.",
      "Ask whether the survey fee is deducted from any later work, and whether the surveyor is CSRT qualified.",
    ],
    faqs: [
      { question: "How do I know if it is rising damp?", answer: "Rising damp usually shows as a tide mark up to about a metre above the floor on ground floor walls, with salts on the plaster. Many cases called rising damp are really condensation or penetrating damp. A qualified surveyor should check before any treatment." },
      { question: "What is the Property Care Association?", answer: "It is a trade body for damp, timber, waterproofing and structural repair firms. Members are assessed and must follow its code, and it runs the CSRT qualification for surveyors." },
      { question: "Do I need an independent damp survey?", answer: "If a mortgage lender or survey asks for a damp report, an independent surveyor who does not sell treatments can give an unbiased view. Treatment firms usually offer surveys too, and many deduct the fee from the work." },
    ],
  },
  {
    slug: "pest-control",
    profileBase: "pest-control-company",
    singular: "Pest control company",
    plural: "Pest control companies",
    schemaType: "HomeAndConstructionBusiness",
    intro: "Pest control firms for rats, mice, wasps, insects and birds in Southampton and nearby Hampshire, researched from company websites and the trade bodies they name.",
    registers: [BPCA, NPTA, COMPANIES_HOUSE],
    checks: [
      { heading: "Trade body membership", body: "Pest control is not licensed, but members of the British Pest Control Association (BPCA) or the National Pest Technicians Association (NPTA) must hold recognised qualifications and insurance. Check membership on the body's own website." },
      { heading: "Safe use of poisons", body: "Professional rodenticides can only be bought and used by people who hold a recognised qualification, and should be placed in locked bait boxes away from children, pets and wildlife. Ask what will be used and where." },
      { heading: "Proofing, not just poison", body: "A good technician will find how rats or mice are getting in and offer to block the gaps, check drains and remove food sources, so the problem does not return. Ask whether proofing is included or extra." },
      { heading: "Council services", body: "Southampton City Council and other local councils offer some pest control services or advice for residents. Check their website for current prices and which pests they deal with." },
    ],
    callTips: [
      "Say which pest you have, where you have seen it and for how long.",
      "Mention children, pets or anyone vulnerable in the home.",
      "Ask how many visits are included and the price for each extra visit.",
      "Ask whether the technician is BPCA or NPTA qualified.",
    ],
    faqs: [
      { question: "Should I deal with a wasp nest myself?", answer: "It is safer to call a professional, especially if the nest is near a door, in a roof space or you are allergic to stings. Nests are only active from spring to autumn and are not reused the following year." },
      { question: "How long does rat treatment take?", answer: "Usually several visits over two to three weeks, as rats take time to take bait. The technician should also look for entry points and damaged drains so the treatment lasts." },
      { question: "Does the council deal with rats?", answer: "Many councils, including Southampton City Council, offer a pest control service or advice for residents. Check the council website for what is covered and the current charges." },
    ],
  },
  {
    slug: "plasterers",
    profileBase: "plasterer",
    singular: "Plasterer",
    plural: "Plasterers and renderers",
    schemaType: "HomeAndConstructionBusiness",
    relatedServiceSlug: "plastering",
    intro: "Plasterers, renderers and dry liners in Southampton and nearby Hampshire, researched from company websites, Companies House and the builder catalogue.",
    registers: [TRUSTMARK, COMPANIES_HOUSE],
    checks: [
      { heading: "Skim, re-plaster or board?", body: "A skim coat goes over sound plaster. Blown or cracked plaster may need hacking off and replacing, and older homes may need lime plaster so the walls can breathe. Ask the plasterer to explain what the walls need and why." },
      { heading: "Rendering and building control", body: "Rendering or cladding more than a quarter of an external wall can count as renovation under the building regulations, which may mean adding insulation. Ask the renderer whether building control needs to be told." },
      { heading: "Drying time", body: "New plaster needs time to dry before it is painted, often a week or more depending on thickness and weather. Ask when you can decorate, and use a mist coat first." },
      { heading: "Mess and protection", body: "Plastering is messy. Ask whether floors and furniture will be covered, whether old plaster will be taken away and if waste removal is in the price." },
    ],
    callTips: [
      "Say which rooms or walls, roughly how big, and whether it is a skim, re-plaster, ceiling or render.",
      "Send photos showing any cracks, blown plaster or Artex.",
      "Say whether the room will be empty, and whether there is parking near the door.",
      "Ask whether the price includes beads, boarding, waste removal and making good around sockets.",
    ],
    faqs: [
      { question: "Can you plaster over Artex?", answer: "Usually yes, with a bonding coat and skim. Artex applied before 2000 may contain asbestos, so it should not be sanded or scraped. If in doubt, have it tested first." },
      { question: "How long before I can paint new plaster?", answer: "Wait until it is evenly light pink with no dark patches, which often takes several days to a couple of weeks. Use a mist coat of watered-down emulsion first." },
      { question: "What is K-Rend?", answer: "K-Rend is a brand of through-coloured silicone render that does not usually need painting. Many installers are trained by the manufacturer, so ask whether the guarantee depends on that." },
    ],
  },
  {
    slug: "flooring-fitters",
    profileBase: "flooring-fitter",
    singular: "Flooring fitter",
    plural: "Flooring fitters",
    schemaType: "HomeAndConstructionBusiness",
    intro: "Carpet, vinyl, LVT, laminate and wood flooring shops and fitters in Southampton and nearby Hampshire, researched from company websites and public listings.",
    registers: [COMPANIES_HOUSE],
    checks: [
      { heading: "Measure and quote", body: "Ask for a free measure at home and a written quote that lists the flooring, underlay, gripper, door bars, fitting and any furniture moving or uplift of the old floor, so quotes can be compared." },
      { heading: "Subfloor preparation", body: "LVT and vinyl show every bump, so the floor may need latex levelling or plywood first. Ask whether preparation is included, and whether a damp-proof membrane is needed on concrete floors." },
      { heading: "Door trimming", body: "New flooring and underlay can stop doors opening. Ask whether the fitter will trim doors and whether that is in the price." },
      { heading: "Flats and noise", body: "Many leases for flats require carpet or a sound-rated underlay. Check your lease before ordering hard flooring." },
    ],
    callTips: [
      "Say which rooms and roughly how big, including stairs and landings.",
      "Say what flooring you want and what is down now.",
      "Ask whether uplift and disposal of the old floor is in the price.",
      "Ask how soon after the measure the floor can be fitted.",
    ],
    faqs: [
      { question: "What is LVT?", answer: "Luxury vinyl tile is a layered vinyl floor made to look like wood or stone. It is water resistant and warm underfoot, and needs a smooth, level subfloor." },
      { question: "Can flooring go over underfloor heating?", answer: "Many carpets, LVT and engineered woods can, within limits on thickness and tog rating. Ask the fitter to confirm the product is suitable for your heating system." },
      { question: "How long does carpet fitting take?", answer: "A typical room takes a few hours. A whole house with stairs can take a day or more, depending on preparation and furniture moving." },
    ],
  },
  {
    slug: "driveway-installers",
    profileBase: "driveway-installer",
    singular: "Driveway installer",
    plural: "Driveway installers",
    schemaType: "HomeAndConstructionBusiness",
    intro: "Block paving, tarmac and resin driveway installers in Southampton and nearby Hampshire, researched from company websites and public listings.",
    registers: [MARSHALLS, TRUSTMARK, COMPANIES_HOUSE],
    checks: [
      { heading: "Permeable surfaces", body: "A new or replacement front driveway over 5 square metres needs planning permission unless it uses a permeable surface, such as permeable block paving or resin bound, or the water runs to a lawn or border. Ask how the installer will deal with surface water." },
      { heading: "Dropped kerbs", body: "If you need to cross the pavement, you need the highway authority's permission for a dropped kerb. In Southampton that is the city council; elsewhere it is usually Hampshire County Council. Apply before the driveway is built." },
      { heading: "Doorstep sellers", body: "Driveway work is a common doorstep scam. Never agree work with someone who knocks on your door, and do not pay large sums up front. Ask for a written quote, an address and a landline." },
      { heading: "Sub-base and guarantee", body: "The depth and type of the sub-base matters more than the surface. Ask what depth of compacted stone will go down, whether a membrane is used, and what the guarantee covers." },
    ],
    callTips: [
      "Say roughly how big the area is and what surface you want: block paving, tarmac, resin, gravel or concrete.",
      "Send photos, and say what is there now and whether it needs digging out.",
      "Say whether you need a dropped kerb or drainage.",
      "Ask for the sub-base depth, the guarantee and the payment stages in writing.",
    ],
    faqs: [
      { question: "Do I need planning permission for a new driveway?", answer: "Not if it is permeable or drains to a lawn or border on your property. A front driveway over 5 square metres made of a non-permeable surface that drains onto the road needs permission." },
      { question: "Resin bound or block paving?", answer: "Resin bound is smooth, permeable and quick to lay, but needs a sound base. Block paving can be lifted and relaid for repairs. Ask installers for examples of each that are a few years old." },
      { question: "How do I get a dropped kerb?", answer: "Apply to the highway authority: Southampton City Council for addresses in the city, Hampshire County Council for most of the rest of Hampshire. Only an approved contractor can build it." },
    ],
  },
  {
    slug: "removals",
    profileBase: "removal-company",
    singular: "Removal company",
    plural: "Removal companies and man with a van",
    schemaType: "HomeAndConstructionBusiness",
    intro: "Removal companies, storage firms and man with a van services in Southampton and nearby Hampshire, researched from company websites and the British Association of Removers.",
    registers: [BAR, COMPANIES_HOUSE],
    checks: [
      { heading: "Home survey and written quote", body: "For a house move, ask for a home or video survey so the quote reflects what you actually own. The written quote should list packing, dismantling, parking, access and any storage, so there are no extras on the day." },
      { heading: "Insurance and liability", body: "Ask what the company's standard liability covers, the limit per item, and whether you need extra goods-in-transit cover. Items you pack yourself are often covered for less than items the crew packs." },
      { heading: "Deposits and trade bodies", body: "Members of the British Association of Removers (BAR) follow a code of practice and can offer an advance payment guarantee, which protects your deposit if the firm stops trading. Check membership on the BAR website." },
      { heading: "Parking and access", body: "In much of Southampton the van will need to park on the street. Ask whether the firm will arrange a parking suspension with the council and who pays for it, and mention stairs, lifts and narrow roads." },
    ],
    callTips: [
      "Give both addresses, the moving date and the number of bedrooms, or a list of large items for a small move.",
      "Mention stairs, lifts, long carries, parking and anything heavy or fragile such as a piano.",
      "Say whether you need packing, dismantling or storage.",
      "Ask whether the price is fixed or hourly, and what happens if the move overruns or keys are late.",
    ],
    faqs: [
      { question: "Man with a van or a removal company?", answer: "A man with a van usually suits a small move, a student move or a few items, and often charges by the hour. A removal company is usually better for a whole house, with a survey, a fixed price, packing and insurance." },
      { question: "How far ahead should I book removals?", answer: "Book as soon as you have a likely date, especially for Fridays, month ends and the summer. Ask what happens if completion is delayed and whether the deposit can move to a new date." },
      { question: "What is the BAR advance payment guarantee?", answer: "It is a scheme run by the British Association of Removers that protects money you pay in advance to a member firm if it cannot carry out the move. Ask whether your booking is covered." },
    ],
  },
  {
    slug: "cleaners",
    profileBase: "cleaner",
    singular: "Cleaning company",
    plural: "Cleaners",
    schemaType: "HomeAndConstructionBusiness",
    intro: "End of tenancy, carpet, oven and domestic cleaning companies in Southampton and nearby Hampshire, researched from company websites and public listings.",
    registers: [COMPANIES_HOUSE],
    checks: [
      { heading: "End of tenancy checklist", body: "Ask whether the price covers inside the oven, fridge and cupboards, windows on the inside, carpets and limescale in the bathroom. Compare the list with your inventory, because the letting agent will check against it." },
      { heading: "Re-clean guarantee", body: "Many end of tenancy cleaners offer to come back free if the agent or landlord raises an issue within a set time, often 48 or 72 hours. Ask for it in writing." },
      { heading: "Insurance and staff", body: "Ask whether the company has public liability insurance, whether staff are employed or self-employed, and whether they bring their own products and equipment." },
      { heading: "Deposit disputes", body: "In England, tenancy deposits are protected by a scheme that settles disputes. Keep the cleaner's invoice and take dated photos after the clean in case cleaning is disputed." },
    ],
    callTips: [
      "Say how many bedrooms and bathrooms, and whether the property is furnished.",
      "Say which extras you need: oven, carpets, upholstery, windows or fridge freezer.",
      "Give the date you hand back the keys and whether you will be there.",
      "Ask whether the price includes products, parking and a re-clean guarantee.",
    ],
    faqs: [
      { question: "How much does end of tenancy cleaning cost?", answer: "It depends on the size and condition of the property and extras such as carpet and oven cleaning. Ask for a fixed price based on the number of rooms and what is included." },
      { question: "Can a landlord make me pay for professional cleaning?", answer: "A landlord can only deduct from your deposit to return the property to the condition at the start of the tenancy, allowing for fair wear and tear. A clause requiring professional cleaning is generally not allowed under the Tenant Fees Act." },
      { question: "How long does carpet take to dry?", answer: "Usually a few hours to a day after hot water extraction, depending on ventilation and the weather. Ask the cleaner and plan the clean before the final inspection." },
    ],
  },
  {
    slug: "window-cleaners",
    profileBase: "window-cleaner",
    singular: "Window and gutter cleaner",
    plural: "Window and gutter cleaners",
    schemaType: "HomeAndConstructionBusiness",
    intro: "Window cleaners and gutter, fascia and conservatory roof cleaners in Southampton and nearby Hampshire, researched from company websites.",
    registers: [FWC, COMPANIES_HOUSE],
    checks: [
      { heading: "Insurance", body: "Ask whether the cleaner has public liability insurance, which matters for work on ladders or with water-fed poles near cars and conservatories." },
      { heading: "Working at height", body: "Most window cleaners now use water-fed poles from the ground. For gutters, ask whether they use a gutter vacuum from the ground or ladders, and whether they will show you before and after photos from a camera." },
      { heading: "Regular rounds", body: "Ask how often the round visits, how you pay, and what happens if a visit is missed for bad weather. Get the business name and a phone number, not just a first name." },
      { heading: "Blocked gutters", body: "Overflowing gutters can cause damp inside walls. Clearing them once or twice a year, after leaf fall, is usually enough unless trees overhang the roof." },
    ],
    callTips: [
      "Say whether it is a house, bungalow or flat, and how many windows.",
      "Mention conservatories, skylights, extensions and side access.",
      "For gutters, say how many storeys and whether downpipes are blocked too.",
      "Ask how often they visit and how you pay.",
    ],
    faqs: [
      { question: "What is a water-fed pole?", answer: "A long pole that sprays purified water through a brush, so windows can be cleaned from the ground up to three or four storeys without ladders. The pure water dries without spotting." },
      { question: "How often should gutters be cleaned?", answer: "Usually once a year, in late autumn after the leaves fall, or twice a year if trees overhang the roof. Clear them sooner if water overflows in rain." },
      { question: "Do window cleaners need a licence?", answer: "No licence is needed, but a good window cleaner will carry public liability insurance and use safe equipment. The Federation of Window Cleaners is the trade body." },
    ],
  },
  {
    slug: "gardeners",
    profileBase: "gardener",
    singular: "Gardener",
    plural: "Gardeners",
    schemaType: "HomeAndConstructionBusiness",
    intro: "Gardeners and garden maintenance firms for mowing, hedges, borders and tidy-ups in Southampton and nearby Hampshire, researched from company websites and Companies House. Landscapers who build gardens are listed separately.",
    registers: [COMPANIES_HOUSE],
    checks: [
      { heading: "Regular or one-off", body: "Ask whether the gardener works on a weekly or fortnightly round or takes one-off jobs, and how they charge: by the hour, by the visit or on a contract for the season." },
      { heading: "Green waste", body: "Ask whether taking away cuttings is in the price. A business that carries waste away must be registered as a waste carrier with the Environment Agency." },
      { heading: "Hedges and nesting birds", body: "It is an offence to destroy an active bird's nest. Most hedge cutting is best done outside the main nesting season, roughly March to August, or after the gardener has checked for nests." },
      { heading: "Weedkillers", body: "Anyone using professional pesticides for work must hold a recognised certificate, such as PA1 and PA6. Ask what the gardener uses and whether it is safe for pets." },
    ],
    callTips: [
      "Say roughly how big the garden is and what needs doing: mowing, hedges, borders or a full tidy.",
      "Send photos, and mention access through the house or a side gate.",
      "Ask whether green waste is taken away and how they charge.",
      "Say how often you would like visits.",
    ],
    faqs: [
      { question: "Gardener or landscaper?", answer: "A gardener maintains an existing garden: mowing, pruning, weeding and hedges. A landscaper builds or changes it, with patios, paths, planting schemes and lawns. Some firms do both." },
      { question: "When should hedges be cut?", answer: "Formal hedges are usually trimmed in late spring and late summer. Avoid cutting while birds are nesting, roughly March to August, unless the hedge has been checked first." },
      { question: "Do I need permission to cut down a tree?", answer: "Trees protected by a tree preservation order, or in a conservation area, need council consent first. Ask the council or a tree surgeon before removing a large tree." },
    ],
  },
  {
    slug: "skip-hire",
    profileBase: "skip-hire-company",
    singular: "Skip hire company",
    plural: "Skip hire companies",
    schemaType: "HomeAndConstructionBusiness",
    intro: "Skip hire, skip bags and waste clearance firms with yards in Southampton and nearby Hampshire, researched from company websites and public listings.",
    registers: [WASTE_CARRIERS, COMPANIES_HOUSE],
    checks: [
      { heading: "Waste carrier registration", body: "You have a legal duty to make sure your waste goes to someone authorised to take it. Ask for the company's waste carrier registration number and check it on the Environment Agency public register. Fly-tipped waste can be traced back to you." },
      { heading: "Skips on the road", body: "A skip on the road or pavement needs a permit from the highway authority: Southampton City Council in the city, Hampshire County Council in most of Hampshire. The skip company usually applies, so ask whether the permit fee is in the price and how long it lasts." },
      { heading: "What can't go in", body: "Plasterboard, tyres, fridges, TVs, paint, gas bottles and asbestos usually cannot go in a general skip, or cost extra. Ask for the list before you load it." },
      { heading: "Size and filling", body: "Skips must not be filled above the top edge. A 6 or 8 yard builders skip suits most house clear-outs and small building jobs; a 2 to 4 yard mini skip suits a garden tidy." },
    ],
    callTips: [
      "Say what kind of waste and roughly how much, or which skip size you think you need.",
      "Say whether the skip can go on your drive or needs a road permit.",
      "Give the delivery date and how long you need it.",
      "Ask for the waste carrier number and what items cost extra.",
    ],
    faqs: [
      { question: "Do I need a permit for a skip?", answer: "Not if it goes on your own drive or land. On the road or pavement it needs a permit from the highway authority, usually arranged by the skip company, and it must be lit and marked." },
      { question: "What size skip do I need?", answer: "A mini skip of 2 to 4 yards suits a garden or small clear-out. A 6 to 8 yard builders skip suits a kitchen or bathroom refit or a house clear-out. Ask the company if you are unsure." },
      { question: "Can I put plasterboard in a skip?", answer: "Usually only separated from other waste, because plasterboard cannot go to landfill with general waste. Ask the skip company before you load it." },
    ],
  },
  {
    slug: "handymen",
    profileBase: "handyman",
    singular: "Handyman",
    plural: "Handymen",
    schemaType: "HomeAndConstructionBusiness",
    intro: "Handymen and property maintenance firms for odd jobs, flat-pack, shelves, doors and small repairs in Southampton and nearby Hampshire, researched from their own websites.",
    registers: [COMPANIES_HOUSE],
    checks: [
      { heading: "What a handyman can legally do", body: "Gas work needs a Gas Safe engineer, and new electrical circuits or work in bathrooms usually need a registered electrician. A handyman can do small jobs such as changing a light fitting like for like, but ask before booking anything bigger." },
      { heading: "Hourly or fixed price", body: "Many handymen charge by the hour with a minimum charge. For a list of jobs, ask for a fixed price, and say whether you or the handyman will buy materials." },
      { heading: "Insurance", body: "Ask whether the handyman has public liability insurance, especially for work on ladders, in shared buildings or on rented property." },
      { heading: "Landlords and agents", body: "If you rent, check with your landlord before drilling or fixing things to walls, and keep receipts for any repairs you arrange yourself." },
    ],
    callTips: [
      "Send a list of jobs with photos, so the handyman can bring the right tools and parts.",
      "Say whether materials are already bought.",
      "Ask for the hourly rate, minimum charge and whether travel is included.",
      "Mention parking and stairs, especially for flats.",
    ],
    faqs: [
      { question: "Can a handyman do electrical work?", answer: "Only minor work such as replacing a light fitting, socket face or switch like for like. New circuits, consumer units and most work in bathrooms are notifiable and should be done by a registered electrician." },
      { question: "How do handymen charge?", answer: "Usually by the hour or half day, often with a minimum charge, or a fixed price for a set list of jobs. Ask whether materials and travel are included." },
      { question: "Do I need a handyman or a carpenter?", answer: "For flat-pack, shelves, curtain poles and small repairs a handyman is usually fine. For fitted wardrobes, staircases, new doors or bespoke joinery, a carpenter or joiner is better." },
    ],
  },
  {
    slug: "carpenters",
    profileBase: "carpenter",
    singular: "Carpenter",
    plural: "Carpenters and joiners",
    schemaType: "HomeAndConstructionBusiness",
    relatedServiceSlug: "carpentry-and-joinery",
    intro: "Carpenters and joiners for doors, fitted furniture, staircases, shopfitting and bespoke joinery in Southampton and nearby Hampshire, researched from company websites and the builder catalogue.",
    registers: [COMPANIES_HOUSE],
    checks: [
      { heading: "Carpenter or joiner", body: "A joiner usually makes items in a workshop, such as windows, doors, staircases and fitted furniture. A carpenter fits them on site and does structural timber work. Many businesses do both, so ask which part they will do." },
      { heading: "Fire doors and stairs", body: "Doors between a garage and a house, and doors in loft conversions and flats, may need to be fire doors with the right frame, seals and closers. New staircases must meet building regulations on rise, going and headroom." },
      { heading: "Drawings and samples", body: "For bespoke work, ask for a drawing with sizes and finishes and, if possible, a sample of the timber and paint. Agree what happens if measurements change." },
      { heading: "Deposits and lead times", body: "Workshop joinery often needs a deposit for materials and can take weeks to make. Ask for the lead time and payment stages in writing." },
    ],
    callTips: [
      "Say what you need made or fitted, with rough sizes and photos of the space.",
      "Say whether you want painted, stained or natural timber.",
      "Mention whether it is a listed building or a flat, and access to the room.",
      "Ask for the lead time and whether fitting is included.",
    ],
    faqs: [
      { question: "How long does bespoke joinery take?", answer: "Lead times vary from a couple of weeks for simple fitted shelving to several months for staircases or windows. Ask the joiner when they can measure and when they can fit." },
      { question: "Do I need building regulations for a new staircase?", answer: "A new or replacement staircase must meet building regulations on dimensions, handrails and headroom. Where it is part of wider building work, building control should be told." },
      { question: "Can a carpenter fit fire doors?", answer: "Yes, but a fire door only works as tested if it is fitted with the right frame, gaps, hinges, seals and closer. Ask for the certification label and fitting instructions." },
    ],
  },
  {
    slug: "glaziers",
    profileBase: "glazier",
    singular: "Glazier",
    plural: "Glaziers",
    schemaType: "HomeAndConstructionBusiness",
    intro: "Glaziers for broken windows, misted double glazed units, emergency glazing and boarding up in Southampton and nearby Hampshire, researched from their own websites. Firms that mainly fit new windows and doors are listed under window and door fitters.",
    registers: [FENSA, GGF, COMPANIES_HOUSE],
    checks: [
      { heading: "National call centres", body: "Many emergency glazing websites with Southampton in the name are national call centres that pass the job to whoever is free, often at a higher price. Ask where the glazier is based and the name of the business that will attend." },
      { heading: "Price before the visit", body: "Ask for the call-out charge and the price to board up or reglaze before the glazier sets off. Out-of-hours rates are often much higher, and boarding up may be enough until the morning." },
      { heading: "Safety glass", body: "Glass in doors, side panels and low windows must be toughened or laminated safety glass. A replacement double glazed unit in those places should carry a safety mark in the corner." },
      { heading: "Insurance claims", body: "If the window was broken in a break-in or accident, check your home insurance before paying, report a crime to the police, and keep the glazier's invoice and photos." },
    ],
    callTips: [
      "Say what is broken, the rough size of the pane, and whether it is single or double glazed.",
      "Say whether the property is secure or needs boarding up now.",
      "Ask for the call-out charge and the price to reglaze.",
      "For misted units, count how many panes and send photos.",
    ],
    faqs: [
      { question: "Can a misted double glazed unit be fixed?", answer: "The sealed unit has failed and is usually replaced on its own, without replacing the frame. A glazier will measure the glass and fit a new unit, often within a week or two." },
      { question: "What should I do after a break-in?", answer: "Call the police if there has been a crime, make the property secure, and contact your insurer. A glazier can board up the window and reglaze it later." },
      { question: "Do I need a FENSA certificate for new glass?", answer: "Replacing only the glass in an existing frame does not usually need one. Replacing the whole window or door does need building regulations approval, which a FENSA or Certass installer can self-certify." },
    ],
  },
  {
    slug: "garage-door-specialists",
    profileBase: "garage-door-specialist",
    singular: "Garage door specialist",
    plural: "Garage door specialists",
    schemaType: "HomeAndConstructionBusiness",
    intro: "Garage door repair, replacement and automation firms in Southampton and nearby Hampshire, researched from company websites.",
    registers: [COMPANIES_HOUSE],
    checks: [
      { heading: "Springs and cables are dangerous", body: "Garage door springs and cables hold a lot of tension and can cause serious injury if released. Leave repairs to broken springs, cables and counterbalance parts to a specialist." },
      { heading: "Automatic doors", body: "Electric garage doors must stop and reverse if they meet an obstruction. Ask whether the installer will fit safety edges or photocells and test the force, and who will service the motor." },
      { heading: "Repair or replace", body: "Ask the specialist to explain whether parts are still available for your make of door, and to give prices for both repair and replacement where the door is old." },
      { heading: "Measure the opening", body: "Replacement doors come in standard and made-to-measure sizes. Make sure the firm surveys the opening, headroom and side room before ordering." },
    ],
    callTips: [
      "Say what type of door it is: up and over, sectional, roller or side hinged, and the make if you know it.",
      "Describe the fault: stuck, noisy, broken spring or cable, or motor not working.",
      "Send photos of the door and the mechanism.",
      "Ask for the call-out charge and whether common parts are carried in the van.",
    ],
    faqs: [
      { question: "Can I fix a broken garage door spring myself?", answer: "It is not recommended. Springs store a lot of energy and can cause serious injury. A garage door specialist has the tools to release and replace them safely." },
      { question: "Can my existing garage door be automated?", answer: "Many up and over and sectional doors can have an electric operator fitted. The specialist will check the door is balanced and in good condition first." },
      { question: "Do I need planning permission for a new garage door?", answer: "Usually not when replacing a door in an existing opening, unless the house is listed or a planning condition applies." },
    ],
  },
  {
    slug: "appliance-repair",
    profileBase: "appliance-repair-company",
    singular: "Appliance repair company",
    plural: "Appliance repair companies",
    schemaType: "HomeAndConstructionBusiness",
    intro: "Washing machine, oven, dishwasher, fridge and tumble dryer repair firms in Southampton and nearby Hampshire, researched from company websites.",
    registers: [COMPANIES_HOUSE],
    checks: [
      { heading: "Gas appliances need Gas Safe", body: "Repairs to gas cookers, hobs and gas tumble dryers must be done by a Gas Safe registered engineer. Electric appliances do not need Gas Safe." },
      { heading: "Check the warranty first", body: "If the appliance is under the manufacturer's warranty or an extended plan, contact the manufacturer first, because an independent repair may void it." },
      { heading: "Call-out and parts", body: "Ask for the call-out or diagnosis charge, whether it is deducted from the repair, and whether parts are genuine or compatible. Ask how long the repair is guaranteed for." },
      { heading: "Product recalls", body: "Check the model number on the government's product recall database before arranging a repair, as some faults are fixed free by the manufacturer." },
    ],
    callTips: [
      "Have the make and full model number ready, usually on a label inside the door or on the back.",
      "Describe the fault and any error code.",
      "Say whether it is gas or electric, built in or freestanding.",
      "Ask for the call-out charge and the repair guarantee.",
    ],
    faqs: [
      { question: "Is it worth repairing an old washing machine?", answer: "It often is for common faults such as pumps, belts, door locks and heaters. Ask the engineer for a fixed price after diagnosis and compare it with replacement." },
      { question: "Who can repair a gas cooker?", answer: "Only a Gas Safe registered engineer qualified for cookers. Ask to see the Gas Safe ID card and check it on the register." },
      { question: "What is the right to repair?", answer: "Manufacturers of many large appliances must make some spare parts available to professional repairers for several years after a model is sold, which helps independent engineers fix them." },
    ],
  },
  {
    slug: "chimney-sweeps",
    profileBase: "chimney-sweep",
    singular: "Chimney sweep",
    plural: "Chimney sweeps",
    schemaType: "HomeAndConstructionBusiness",
    intro: "Chimney sweeps for open fires, wood burners and stoves in Southampton and nearby Hampshire, researched from company websites and the trade bodies they name.",
    registers: [NACS, GUILD_SWEEPS, HETAS, COMPANIES_HOUSE],
    checks: [
      { heading: "Certificate of sweeping", body: "Ask for a certificate after every sweep. Home insurers may ask for one after a chimney fire, and it records the condition of the flue." },
      { heading: "Trade bodies", body: "Members of the National Association of Chimney Sweeps (NACS), the Guild of Master Sweeps or HETAS registered sweeps have been trained and insured. Check on the body's website." },
      { heading: "How often", body: "Sweep at least once a year for smokeless fuel or gas, and up to quarterly when burning wood in use, according to guidance from the trade bodies. Sweep before the first fire of the winter." },
      { heading: "Smoke control areas", body: "Much of Southampton is a smoke control area. You can only burn authorised fuels or use an exempt appliance there, and only dry wood with a Ready to Burn mark should be bought in small amounts." },
    ],
    callTips: [
      "Say what you have: open fire, wood burner, multi-fuel stove, or oil or gas appliance.",
      "Say when it was last swept and how often you use it.",
      "Mention bird nests, smoke coming into the room or a cowl that needs fitting.",
      "Ask whether you get a certificate and whether a smoke test or CCTV inspection is included.",
    ],
    faqs: [
      { question: "How often should a chimney be swept?", answer: "At least once a year for smokeless fuel, and more often when burning wood or bituminous coal regularly. Your sweep will advise based on what you burn and how much." },
      { question: "Am I in a smoke control area?", answer: "Much of Southampton is. Check the council's map. In a smoke control area you must use authorised fuels or a Defra-exempt appliance, and you can be fined for emitting smoke." },
      { question: "Why does my stove smoke into the room?", answer: "Common causes are a blocked flue, a bird nest, a cold chimney, poor ventilation or wet wood. Stop using it and ask a sweep to check and smoke test the flue." },
    ],
  },
  {
    slug: "scaffolders",
    profileBase: "scaffolder",
    singular: "Scaffolding company",
    plural: "Scaffolders",
    schemaType: "HomeAndConstructionBusiness",
    intro: "Scaffolding contractors for houses, roofs and commercial work in Southampton and nearby Hampshire, researched from company websites and the trade bodies they name.",
    registers: [NASC, COMPANIES_HOUSE],
    checks: [
      { heading: "Licence for the pavement", body: "Scaffolding on the pavement or road needs a licence from the highway authority, Southampton City Council in the city or Hampshire County Council elsewhere. The scaffolder usually applies; ask how long it takes and who pays." },
      { heading: "Trained scaffolders and inspections", body: "Scaffolders should hold CISRS cards. Scaffolding must be inspected after it is put up, every seven days, and after bad weather. Ask for the handover certificate and inspection records." },
      { heading: "Hire period", body: "Ask how many weeks the price includes and the weekly charge after that. Delays to roofing or building work can make scaffolding expensive." },
      { heading: "Security", body: "Scaffolding can give burglars access to upper windows. Ask about scaffold alarms and whether ladders will be removed or boarded at night." },
    ],
    callTips: [
      "Say what the scaffold is for: roof, chimney, render, windows or an extension.",
      "Say which sides of the house and how many storeys.",
      "Mention conservatories, sloping ground and whether it needs to go on the pavement or a neighbour's land.",
      "Ask how many weeks are included and the weekly hire after that.",
    ],
    faqs: [
      { question: "Do I need permission to put scaffolding on the pavement?", answer: "Yes. A licence from the highway authority is needed for scaffolding on a public road or pavement. The scaffolding company usually applies and the scaffold must be lit and marked." },
      { question: "Who is responsible for scaffolding safety?", answer: "The scaffolding company is responsible for putting it up safely and handing it over, and the builder or roofer using it must have it inspected regularly while work goes on." },
      { question: "Can scaffolding go on my neighbour's land?", answer: "Only with their agreement. Talk to them early, and if work is on a party wall the Party Wall Act may also apply." },
    ],
  },
];

export const traders: Trader[] = [
  // Plumbers and heating engineers
  {
    slug: "combi-nation-plumbing-and-heating",
    trade: "plumbers",
    name: "Combi-Nation Plumbing and Heating",
    area: "southampton",
    address: "390 Portsmouth Road, Southampton, SO19 9AS",
    phone: "023 8077 5666",
    website: "https://centralheatingsouthampton.co.uk/",
    services: ["Boiler installation", "Boiler servicing and repairs", "Central heating", "Power flushing", "Gas safety certificates", "Unvented cylinders", "Emergency plumbing"],
    credentials: [
      { label: "Which? Trusted Trader", detail: "Listed as endorsed by Which? Trusted Traders when this profile was researched." },
    ],
    summary: "Combi-Nation is a plumbing and heating business at 390 Portsmouth Road in Sholing, Southampton. Its website lists gas boiler installation and repairs, boiler servicing, central heating and controls, power flushing, Vaillant installation, gas safety certificates, pressurised water cylinders and bathrooms. Its Which? Trusted Traders listing names Southampton, Winchester, Eastleigh, Fareham, Romsey, Totton and Hedge End among the areas it covers. Ask for the engineer's Gas Safe number before any gas work.",
    sources: [
      { label: "Company website", href: "https://centralheatingsouthampton.co.uk/" },
      { label: "Which? Trusted Traders listing", href: "https://trustedtraders.which.co.uk/businesses/combi-nation-plumbing-and-heating/" },
    ],
  },
  {
    slug: "harrison-heating-services",
    trade: "plumbers",
    name: "Harrison Heating Services",
    area: "southampton",
    address: "15 English Road, Shirley, Southampton, SO15 8PR",
    phone: "023 8000 0050",
    website: "https://www.harrisonheating.co.uk/",
    services: ["Boiler servicing and repairs", "Boiler replacement", "Landlord gas safety checks", "Central heating", "Underfloor heating", "Unvented cylinders", "Plumbing", "Air source heat pumps"],
    credentials: [
      { label: "Companies House: active", detail: "GoSouth Gas Ltd (company 08812843), which trades as Harrison Heating Services, was recorded as active at 15 English Road, Southampton." },
      { label: "Trading since 1982", detail: "Year stated by the business on its own website." },
      { label: "Which? Trusted Trader", detail: "Listed as endorsed by Which? Trusted Traders when this profile was researched." },
    ],
    summary: "Harrison Heating Services is the trading name of GoSouth Gas Ltd, registered at Companies House (company 08812843) at 15 English Road, Shirley, Southampton. Its website says the business was established in 1982 and lists boiler servicing, repair and replacement, landlord gas safety checks, gas, LPG and oil central heating, power flushing, underfloor heating, unvented cylinders, plumbing and air source heat pumps. It also publishes local numbers for Romsey and Winchester. Ask for the engineer's Gas Safe number before any gas work.",
    sources: [
      { label: "Company website", href: "https://www.harrisonheating.co.uk/" },
      { label: "Companies House record", href: "https://find-and-update.company-information.service.gov.uk/company/08812843" },
      { label: "Which? Trusted Traders listing", href: "https://trustedtraders.which.co.uk/businesses/gosouth-gas-ltd-t-a-harrison-heating-services" },
    ],
  },
  {
    slug: "alford-plumbing-and-heating-ltd",
    trade: "plumbers",
    name: "Alford Plumbing & Heating Ltd",
    area: "southampton",
    address: "Birch Hill, Rutland Gardens, Lowford, Southampton, SO31 8FZ",
    phone: "023 8000 1192",
    website: "https://www.alfordgph.co.uk/",
    services: ["Boiler installation", "Boiler servicing and repairs", "Central heating", "Landlord gas safety certificates", "Power flushing", "Underfloor heating", "Bathroom installation", "Plumbing"],
    credentials: [
      { label: "Incorporated 2007", detail: "Alford Plumbing & Heating Ltd (company 06133972) was incorporated on 1 March 2007, according to Companies House." },
      { label: "Which? Trusted Trader", detail: "Listed as endorsed by Which? Trusted Traders when this profile was researched." },
    ],
    summary: "Alford Plumbing & Heating Ltd is registered at Companies House (company 06133972) at Rutland Gardens in Lowford, Bursledon, on the eastern edge of Southampton. Its website lists boiler installation, servicing and repairs, central heating, landlord gas safety certificates, power flushing, cylinders, underfloor heating, heat pumps, bathrooms and general plumbing, and names areas including Hedge End, Netley, Hamble, Fareham, Eastleigh, Winchester and the New Forest. Ask for the engineer's Gas Safe number before any gas work.",
    sources: [
      { label: "Company website", href: "https://www.alfordgph.co.uk/" },
      { label: "Which? Trusted Traders listing", href: "https://trustedtraders.which.co.uk/businesses/alford-plumbing-and-heating/" },
    ],
  },
  {
    slug: "n-c-plumbing-and-heating",
    trade: "plumbers",
    name: "N C Plumbing & Heating",
    area: "eastleigh",
    address: "19 George Wright Close, Eastleigh, SO50 5SJ",
    phone: "023 8064 2705",
    website: "",
    services: ["Boiler installation, repair and servicing", "Central heating", "Gas safety testing", "Unvented cylinders", "Water softeners", "Emergency plumbing", "Underfloor heating"],
    credentials: [
      { label: "Which? Trusted Trader", detail: "Listed as endorsed by Which? Trusted Traders when this profile was researched." },
    ],
    summary: "N C Plumbing & Heating is an Eastleigh plumbing and heating business at George Wright Close, SO50. Its Which? Trusted Traders listing covers plumbing (unvented cylinders, water softeners and emergency plumbing), central heating installation and servicing, and boiler and gas work including boiler installation, repair and servicing, gas fires and cookers and gas safety testing. It names Eastleigh, Southampton, Romsey, Hedge End, Chandler's Ford, Winchester and Whiteley as areas covered. Ask for the engineer's Gas Safe number before any gas work.",
    sources: [
      { label: "Which? Trusted Traders listing", href: "https://trustedtraders.which.co.uk/businesses/n-c-plumbing-heating/" },
    ],
  },
  {
    slug: "newmans-heating-and-plumbing-ltd",
    trade: "plumbers",
    name: "Newmans Heating & Plumbing Ltd",
    area: "eastleigh",
    address: "Riverbank House, 65A Bishopstoke Road, Eastleigh, SO50 6BF",
    phone: "07730 166003",
    website: "https://www.newmansheating.co.uk/",
    services: ["Boiler installation and repair", "Boiler servicing", "Bathroom installation", "Toilet and sink repairs", "Pipe repairs", "Emergency plumbing", "Power flushing"],
    credentials: [
      { label: "Incorporated 2016", detail: "Newmans Heating & Plumbing Ltd (company 10471743) was incorporated on 9 November 2016, according to Companies House." },
      { label: "Which? Trusted Trader", detail: "Listed as endorsed by Which? Trusted Traders when this profile was researched." },
    ],
    summary: "Newmans Heating & Plumbing Ltd is registered at Companies House (company 10471743) at Bishopstoke Road, Eastleigh, the address shown on its website. The website lists boiler installation, repair and servicing, bathroom installation, toilet and sink installation and repair, pipe repairs and emergency plumbing, and says the team has more than 20 years of experience. Its Which? Trusted Traders listing also names power flushing, gas safety testing, unvented cylinders and water softeners. Ask for the engineer's Gas Safe number before any gas work.",
    sources: [
      { label: "Company website", href: "https://www.newmansheating.co.uk/" },
      { label: "Which? Trusted Traders listing", href: "https://trustedtraders.which.co.uk/businesses/newmans-heating-plumbing-ltd" },
    ],
  },
  {
    slug: "tht-ltd",
    trade: "plumbers",
    builderSlug: "tht-ltd",
    name: "THT Ltd",
    area: "winchester",
    address: "8a St Cross Road, Winchester, SO23 9HX",
    phone: "023 8001 5008",
    website: "https://www.thtltd.co.uk/",
    services: ["Emergency plumbing", "Leak detection and repair", "Boiler installation, servicing and repairs", "Central heating", "Landlord gas safety certificates", "Bathrooms and wet rooms", "Kitchens"],
    credentials: [
      { label: "Companies House: active", detail: "T H T Ltd (company 07508807) was recorded as active at 8a St Cross Road, Winchester, with a plumbing and heating business code." },
      { label: "Incorporated 2011", detail: "Incorporation year recorded on Companies House (27 January 2011)." },
      { label: "Which? Trusted Trader", detail: "Listed as endorsed by Which? Trusted Traders when this profile was researched." },
    ],
    summary: "THT Ltd is a Winchester plumbing, heating and home improvement company, registered at Companies House (company 07508807) at 8a St Cross Road. Its website lists emergency plumbing call-outs, leak detection and repair, boiler installation, servicing and repairs, central heating, immersion tanks and landlord gas safety certificates, alongside kitchen, bathroom, shower and wet room installations. Its Which? Trusted Traders listing gives a Gas Safe registration number of 631337, which you can check on the Gas Safe Register.",
    sources: [
      { label: "Company website", href: "https://www.thtltd.co.uk/" },
      { label: "Companies House record", href: "https://find-and-update.company-information.service.gov.uk/company/07508807" },
      { label: "Which? Trusted Traders listing", href: "https://trustedtraders.which.co.uk/businesses/tht-ltd/" },
    ],
  },
  {
    slug: "first-choice-plumbing-southern-ltd",
    trade: "plumbers",
    name: "First Choice Plumbing (Southern) Ltd",
    area: "new-forest",
    address: "17a Station Road, New Milton, BH25 6HN",
    phone: "01425 899050",
    website: "https://www.firstchoiceplumbing.co.uk/",
    services: ["Plumbing", "Bathrooms", "Central heating", "Replacement gas boilers", "Boiler servicing and breakdowns", "Hot water cylinders", "Landlord gas safety", "Drainage"],
    credentials: [
      { label: "Incorporated 2011", detail: "First Choice Plumbing (Southern) Limited (company 07788778) was incorporated on 27 September 2011, according to Companies House." },
      { label: "Which? Trusted Trader", detail: "Listed as endorsed by Which? Trusted Traders when this profile was researched." },
    ],
    summary: "First Choice Plumbing (Southern) Ltd is registered at Companies House (company 07788778) at 17a Station Road, New Milton, where its website shows a showroom. The website lists plumbing, bathrooms, central heating, replacement gas boilers, boiler servicing and breakdowns, power flushing, hot water cylinders, landlord gas safety, heat pumps and drainage, and says it works within about 25 miles of New Milton, including Lymington, Ringwood, Brockenhurst, Totton and Southampton. It also publishes a Lymington number, 01590 690155.",
    sources: [
      { label: "Company website", href: "https://www.firstchoiceplumbing.co.uk/" },
      { label: "Which? Trusted Traders listing", href: "https://trustedtraders.which.co.uk/businesses/first-choice-plumbing-southern-ltd" },
    ],
  },

  {
    slug: "gair-home-services",
    researchedOn: TRADE_SECOND_RESEARCH_DATE,
    trade: "plumbers",
    name: "Gair Home Services",
    area: "eastleigh",
    address: "Lakewood House, 50-52 Hiltingbury Road, Chandler's Ford, Eastleigh, SO53 5SS",
    phone: "023 8036 3838",
    website: "https://www.gairgas.co.uk/",
    services: ["Boiler installation, servicing and repair", "Central heating", "Gas safety testing", "Gas cooker and fire repairs", "Power flushing", "Underfloor heating", "Oil-fired heating"],
    credentials: [
      { label: "Which? Trusted Trader", detail: "Gair Gas Limited, trading as Gair Home Services, was listed as endorsed by Which? Trusted Traders when this profile was researched." },
      { label: "Buy with Confidence member", detail: "Its Which? listing says it is a member of Hampshire's Buy with Confidence trading standards scheme." },
    ],
    summary: "Gair Home Services is the trading name of Gair Gas Limited, based at Lakewood House on Hiltingbury Road, Chandler's Ford. Its Which? Trusted Traders listing covers boiler installation, servicing and repair, central heating, immersion heaters, oil-fired heating, gas cooker and gas fire repairs, gas safety testing, power flushing, underfloor heating and radiators, and says all of its engineers are Gas Safe registered. It names Eastleigh, Southampton, Winchester, Fareham, Totton, Portsmouth and Waterlooville among the areas it covers. Ask for the engineer's Gas Safe number before any gas work.",
    sources: [
      { label: "Which? Trusted Traders listing", href: "https://trustedtraders.which.co.uk/businesses/gair-gas-limited/" },
      { label: "Company website", href: "https://www.gairgas.co.uk/" },
    ],
  },
  {
    slug: "l-w-gas-ltd",
    researchedOn: TRADE_SECOND_RESEARCH_DATE,
    trade: "plumbers",
    name: "L W Gas Ltd",
    area: "eastleigh",
    address: "Unit 1a, Vicarage Farm Business Park, Winchester Road, Eastleigh, SO50 7HD",
    phone: "023 8069 3233",
    website: "https://www.lwgas.co.uk/",
    services: ["Boiler installation, servicing and repair", "Landlord gas safety certificates", "Central heating", "Unvented cylinders", "Water softeners", "Power flushing", "Oil and LPG heating", "Emergency plumbing"],
    credentials: [
      { label: "Which? Trusted Trader", detail: "Listed as endorsed by Which? Trusted Traders when this profile was researched." },
      { label: "Established 2003", detail: "Year given on its Which? Trusted Traders listing." },
      { label: "Buy with Confidence member", detail: "Its Which? listing names it as a partner of the Buy with Confidence trading standards scheme." },
    ],
    summary: "L W Gas Ltd is a heating and plumbing business at Vicarage Farm Business Park on Winchester Road, Eastleigh, established in 2003 according to its Which? Trusted Traders listing. The listing covers boiler installation, servicing, repair and replacement, gas safety testing and landlord certificates, central heating, unvented cylinders, water softeners, power flushing, oil, LPG and warm air systems and emergency plumbing. It names Eastleigh, Winchester, Southampton, Hedge End, Fareham, Bishop's Waltham, Twyford and Wickham among the areas covered, and also publishes a Winchester number, 01962 671313. Ask for the engineer's Gas Safe number before any gas work.",
    sources: [
      { label: "Which? Trusted Traders listing", href: "https://trustedtraders.which.co.uk/businesses/lw-gas-ltd/" },
      { label: "Company website", href: "https://www.lwgas.co.uk/" },
    ],
  },
  {
    slug: "s-j-king-plumbing-and-heating",
    researchedOn: TRADE_SECOND_RESEARCH_DATE,
    trade: "plumbers",
    name: "S J King Plumbing & Heating",
    area: "winchester",
    address: "Unit 1, Beeches Industrial Park, Littleton Road, Crawley, Winchester, SO21 2QD",
    phone: "01962 882782",
    website: "https://www.sjkingplumbingandheating.co.uk/",
    services: ["Boiler installation, servicing and repair", "Central heating", "Gas safety inspections", "Landlord safety certificates", "Bathroom and shower fitting", "Underfloor heating", "Power flushing", "Leak and burst pipe repairs"],
    credentials: [
      { label: "Gas Safe registered", detail: "Worcester Bosch's installer finder gives Gas Safe number 42691. Check it on the Gas Safe Register before gas work starts." },
      { label: "Established 1991", detail: "Year stated by the business on its own website." },
      { label: "Worcester Bosch installer", detail: "Listed in Worcester Bosch's installer finder when this profile was researched." },
    ],
    summary: "S J King Plumbing & Heating is based at Beeches Industrial Park on Littleton Road in Crawley, a village just north-west of Winchester, and says on its website that it has worked in the area since 1991. The website lists boiler installation, servicing, repair and replacement, central heating, gas safety inspections and landlord certificates, power flushing, underfloor heating, immersion tanks, bathroom and shower fitting, toilets, taps and leak repairs. It also publishes a mobile number, 07808 649454. Worcester Bosch's installer finder gives its Gas Safe number as 42691.",
    sources: [
      { label: "Company website", href: "https://www.sjkingplumbingandheating.co.uk/" },
      { label: "Worcester Bosch installer listing", href: "https://www.worcester-bosch.co.uk/installers/s-j-king" },
    ],
  },
  {
    slug: "worthy-heating-and-plumbing-services-ltd",
    researchedOn: TRADE_SECOND_RESEARCH_DATE,
    trade: "plumbers",
    name: "Worthy Heating & Plumbing Services Ltd",
    area: "winchester",
    address: "Sparsholt, Winchester, SO21 (registered office)",
    phone: "01962 392734",
    website: "",
    services: ["Gas boiler installation, servicing and repair", "Gas safety checks (CP12)", "Oil boiler and oil heating installation", "LPG central heating", "Smart thermostats", "Gas cooker installation", "Bathroom fitting"],
    credentials: [
      { label: "Companies House: active", detail: "Worthy Heating and Plumbing Services Limited (company 05921270) was recorded as active, with a plumbing and heating business code, incorporated on 31 August 2006." },
      { label: "Gas Safe and OFTEC registered", detail: "Stated on its Checkatrade profile, without registration numbers. Ask for the engineer's Gas Safe ID or OFTEC number before work starts." },
      { label: "Which? Trusted Trader", detail: "Shown as endorsed by Which? Trusted Traders on its Checkatrade profile, and listed in the Which? directory." },
    ],
    summary: "Worthy Heating & Plumbing Services Ltd is registered at Companies House (company 05921270) with its registered office in Sparsholt, west of Winchester. Its Checkatrade profile describes a fourth-generation family business that has served the area for more than 40 years, and lists gas, oil and LPG boiler and central heating installation and servicing, gas safety checks, gas cookers, smart thermostats and bathroom fitting. It covers about 15 miles around Winchester, naming Stockbridge, Romsey, Chandler's Ford, Twyford, Colden Common, Alresford and Sutton Scotney. The phone number is the one shown on its Checkatrade profile.",
    sources: [
      { label: "Checkatrade profile", href: "https://www.checkatrade.com/trades/worthyheatingservices" },
      { label: "Companies House record", href: "https://find-and-update.company-information.service.gov.uk/company/05921270" },
    ],
  },
  {
    slug: "hayes-plumbing-and-heating-ltd",
    researchedOn: TRADE_SECOND_RESEARCH_DATE,
    trade: "plumbers",
    name: "Hayes Plumbing & Heating Ltd",
    area: "fareham",
    address: "16 Hayes Close, Fareham, PO15 6EN",
    phone: "01329 888108",
    website: "https://www.hayesofhampshire.co.uk/",
    services: ["Boiler installation, repair and servicing", "Central heating", "Gas safety testing", "Unvented cylinders", "Underfloor heating", "Power flushing", "Emergency plumbing"],
    credentials: [
      { label: "Which? Trusted Trader", detail: "Listed as endorsed by Which? Trusted Traders when this profile was researched." },
      { label: "Established 2016", detail: "Year given on its Which? Trusted Traders listing." },
      { label: "CIPHE member", detail: "Its Which? listing says it is a member of the Chartered Institute of Plumbing and Heating Engineering." },
    ],
    summary: "Hayes Plumbing & Heating Ltd is based at Hayes Close in Fareham (PO15) and was established in 2016, according to its Which? Trusted Traders listing. The listing covers boiler installation, repair and servicing, central heating and radiators, gas cookers and fires, gas safety testing, immersion heaters, power flushing, underfloor heating, unvented cylinders and emergency plumbing, and names Fareham, Locks Heath, Sarisbury Green, Park Gate, Warsash, Wickham, Gosport, Hedge End and Southampton among the areas covered. Ask for the engineer's Gas Safe number before any gas work.",
    sources: [
      { label: "Which? Trusted Traders listing", href: "https://trustedtraders.which.co.uk/businesses/hayes-plumbing-heating-ltd/" },
      { label: "Company website", href: "https://www.hayesofhampshire.co.uk/" },
    ],
  },
  {
    slug: "prestige-plumbers",
    researchedOn: TRADE_SECOND_RESEARCH_DATE,
    trade: "plumbers",
    name: "Prestige Plumbers",
    area: "fareham",
    address: "52 High Street, Southwick, Fareham, PO17 6EF",
    phone: "01489 222059",
    website: "https://www.prestige-plumbers.co.uk/",
    services: ["Boiler installation, repair and servicing", "Central heating and radiators", "Gas safety testing", "Power flushing", "Unvented cylinders", "Saniflo and macerator repairs"],
    credentials: [
      { label: "Which? Trusted Trader", detail: "Shedfield Plumbers Ltd, trading as Prestige Plumbers, was listed as endorsed by Which? Trusted Traders when this profile was researched." },
    ],
    summary: "Prestige Plumbers is the trading name of Shedfield Plumbers Ltd, at 52 High Street in Southwick, north of Fareham. Its Which? Trusted Traders listing covers boiler installation, repair and servicing, central heating and radiators, gas safety testing, power flushing, unvented and pressurised cylinders, and Saniflo and macerator work. It names Portsmouth, Gosport and Southampton and the PO14, PO17, SO31 and SO32 postcode areas among those it covers, and also publishes a freephone number, 0800 088 6417. Ask for the engineer's Gas Safe number before any gas work.",
    sources: [
      { label: "Which? Trusted Traders listing", href: "https://trustedtraders.which.co.uk/businesses/shedfield-plumbers-ltd-t-a-prestige-plumbers/" },
      { label: "Company website", href: "https://www.prestige-plumbers.co.uk/" },
    ],
  },
  {
    slug: "will-stone-gas-plumbing-and-heating-ltd",
    researchedOn: TRADE_SECOND_RESEARCH_DATE,
    trade: "plumbers",
    name: "Will Stone Gas, Plumbing & Heating Ltd",
    area: "new-forest",
    address: "Unit 13, Kings Farm Rural Workshops, Kings Farm Lane, Everton Road, Hordle, SO41 0HD",
    phone: "01425 540950",
    website: "https://willstoneplumbing.co.uk/",
    services: ["Boiler installation, repair and servicing", "Central heating", "Gas safety testing", "LPG and oil boilers", "Unvented cylinders", "Bathroom refurbishment", "Emergency plumbing"],
    credentials: [
      { label: "Which? Trusted Trader", detail: "Listed as endorsed by Which? Trusted Traders when this profile was researched." },
      { label: "Gas Safe and OFTEC registered", detail: "Stated on its Which? Trusted Traders listing, without registration numbers. Ask for the engineer's Gas Safe ID or OFTEC number before work starts." },
    ],
    summary: "Will Stone Gas, Plumbing & Heating Ltd works from Kings Farm Rural Workshops in Hordle, between Lymington and New Milton. Its Which? Trusted Traders listing covers boiler installation, repair and servicing, central heating, gas safety testing, gas cookers, LPG and oil boilers, unvented cylinders, underfloor heating, bathroom refurbishment and emergency plumbing, and says the business is Gas Safe, OFTEC and RefCom registered. It names Lymington, New Milton, Brockenhurst, Beaulieu and Christchurch among the areas it covers.",
    sources: [
      { label: "Which? Trusted Traders listing", href: "https://trustedtraders.which.co.uk/businesses/will-stone-gas-plumbing-heating/" },
      { label: "Company website", href: "https://willstoneplumbing.co.uk/" },
    ],
  },

  {
    slug: "fareham-domestic-heating-ltd",
    trade: "plumbers",
    researchedOn: TRADE_SECOND_RESEARCH_DATE,
    name: "Fareham Domestic Heating Ltd",
    area: "fareham",
    address: "Miller Drive, Fareham, PO16",
    phone: "01329 231339",
    website: "https://www.fdh-ltd.co.uk/",
    services: ["Boiler installation and replacement", "Boiler servicing", "Boiler repairs", "Gas cooker installation", "Power flushing", "Unvented cylinders (G3)"],
    credentials: [
      { label: "Gas Safe registered (214502)", detail: "Gas Safe number given on the company's website. Check it on the Gas Safe Register before gas work starts." },
      { label: "Established 2006", detail: "Year stated on the company's website, which gives company number 5877273." },
      { label: "Which? Trusted Trader", detail: "Named as a Which? Trusted Trader on the company's website when this profile was researched." },
    ],
    summary: "Fareham Domestic Heating Ltd is a Fareham gas and heating business established in 2006, according to its website, which gives its company number as 5877273 and its address as Miller Drive, Fareham (PO16). The website lists boiler installation, replacement, servicing and repair, gas cooker installation and power flushing, and says it is Vaillant Advance approved and qualified under Building Regulations G3 for unvented cylinders. It gives its Gas Safe number as 214502 and covers Fareham, Gosport, Portsmouth and the surrounding area. It also publishes a mobile number, 07908 227708.",
    sources: [
      { label: "Company website", href: "https://fdh-ltd.co.uk/about/" },
      { label: "Company website: business information", href: "https://www.fdh-ltd.co.uk/which_trusted_trader.html" },
    ],
  },
  {
    slug: "town-gas-services-ltd",
    trade: "plumbers",
    researchedOn: TRADE_SECOND_RESEARCH_DATE,
    name: "Town Gas Services Ltd",
    area: "new-forest",
    address: "13E Queensway Industrial Estate, New Milton, BH25 5NN",
    phone: "01425 614607",
    website: "https://www.town-gas.co.uk/",
    services: ["Boiler installation, repair and servicing", "Central heating", "Gas safety testing", "Gas emergencies", "Unvented cylinders", "Water softeners", "Air source and ground source heat pumps", "Solar water heating"],
    credentials: [
      { label: "Which? Trusted Trader", detail: "Listed as endorsed by Which? Trusted Traders when this profile was researched." },
    ],
    summary: "Town Gas Services Ltd works from Queensway Industrial Estate in New Milton. Its Which? Trusted Traders listing covers boiler installation, repair and servicing, central heating, gas cookers, gas emergencies, gas safety testing, power flushing, underfloor heating, emergency plumbing, unvented cylinders and water softeners, plus air source and ground source heat pumps, solar panels and solar water heating. It names the New Forest, Southampton, Bournemouth and the BH25, BH23 and SO41 postcode areas among those it covers. Ask for the engineer's Gas Safe number before any gas work.",
    sources: [
      { label: "Which? Trusted Traders listing", href: "https://trustedtraders.which.co.uk/businesses/town-gas-services-ltd/" },
      { label: "Company website", href: "https://www.town-gas.co.uk/" },
    ],
  },

  // Electricians
  {
    slug: "m-tech-electrical-services-south-ltd",
    trade: "electricians",
    name: "M-Tech Electrical Services South Ltd",
    area: "southampton",
    address: "33 Cardinal Place, Southampton, SO16 4HR",
    phone: "023 8098 4164",
    website: "https://www.m-techelectricalservices.co.uk/",
    services: ["Rewires", "Consumer unit upgrades", "EICRs and landlord certificates", "Inspection and testing", "EV charger installation", "Lighting", "Emergency call-outs", "PAT testing"],
    credentials: [
      { label: "NICEIC Approved Contractor", detail: "Shown on the company's website and its Checkatrade profile. Check it on the NICEIC or Electrical Competent Person register." },
    ],
    summary: "M-Tech Electrical Services South Ltd gives its address as 33 Cardinal Place, Southampton SO16, and its company number as 14204611 on its website. It lists inspection and testing, full and part rewires, consumer unit upgrades, landlord EICRs, electric showers and heaters, lighting, smart home systems, EV charger installation and emergency call-outs, and names Southampton, Romsey, Eastleigh, Chandler's Ford and Hythe among the areas it covers. Its website and Checkatrade profile describe it as an NICEIC Approved Contractor.",
    sources: [
      { label: "Company website", href: "https://www.m-techelectricalservices.co.uk/" },
      { label: "Checkatrade profile", href: "https://www.checkatrade.com/trades/mtechelectricalservices993521" },
    ],
  },
  {
    slug: "phase-one-mechanical-and-electrical-ltd",
    trade: "electricians",
    name: "Phase One Mechanical & Electrical Ltd",
    area: "southampton",
    address: "Southampton",
    phone: "07360 277996",
    website: "",
    services: ["Full and part rewires", "Consumer units", "EICR inspections", "Electrical testing", "Lighting", "Electric showers", "Fire alarms", "Garage and garden electrics"],
    credentials: [
      { label: "NAPIT registered", detail: "Shown on the company's TrustATrader profile. Check it on the NAPIT or Electrical Competent Person register." },
    ],
    summary: "Phase One Mechanical & Electrical Ltd is a Southampton electrical business. Its TrustATrader profile lists full and part rewires, new-build electrics, lighting, consumer units, extractor fans, electric showers, extra sockets, electrical testing and EICR inspections, fire alarms, garage and garden electrics, and security and emergency lighting. It names Southampton, Portsmouth and Winchester as areas covered and describes the business as registered with the NAPIT competent person scheme. No website or street address was published in the sources we found.",
    sources: [
      { label: "TrustATrader profile", href: "https://www.trustatrader.com/traders/phase-one-mechanical-electrical-ltd-electricians-southampton-east" },
    ],
  },
  {
    slug: "brighter-electrical-ltd",
    trade: "electricians",
    name: "Brighter Electrical Ltd",
    area: "hedge-end",
    address: "66 Allen Road, Hedge End, Southampton, SO30 4EU",
    phone: "07917 768213",
    website: "https://www.brighter-electrical.co.uk/",
    services: ["Electrical installations", "Rewiring", "Fuse boards", "Testing and landlord certificates", "EV charger installation", "Outdoor wiring", "Emergency and security lighting", "Data cabling"],
    credentials: [
      { label: "NICEIC registered", detail: "Shown on the company's Which? Trusted Traders listing. Check it on the NICEIC or Electrical Competent Person register." },
      { label: "Which? Trusted Trader", detail: "Listed as endorsed by Which? Trusted Traders when this profile was researched." },
    ],
    summary: "Brighter Electrical Ltd is a Hedge End electrician at Allen Road, SO30. Its Which? Trusted Traders listing covers electrical installations, testing, emergency repairs, fuse boards, landlord safety certificates, outdoor wiring and rewiring, plus EV charger installation, emergency and security lighting, smoke alarms, PAT testing and data cabling. It names Hedge End, Southampton, Eastleigh, Chandler's Ford, Romsey, Totton, Winchester, Bishop's Waltham and Fareham among the areas it covers, and lists NICEIC registration.",
    sources: [
      { label: "Which? Trusted Traders listing", href: "https://trustedtraders.which.co.uk/businesses/brighter-electrical/" },
    ],
  },
  {
    slug: "moores-electrical-services-ltd",
    trade: "electricians",
    name: "Moores Electrical Services Ltd",
    area: "hedge-end",
    address: "29 Reservoir Lane, Hedge End, Southampton, SO30 4AX",
    phone: "01489 786419",
    website: "https://www.mooreelectricalservices.co.uk/",
    services: ["Electrical installations", "Rewiring", "Fuse boards", "Testing and landlord certificates", "Electric showers", "LED and outdoor lighting", "Emergency lighting", "PAT testing"],
    credentials: [
      { label: "NICEIC registered", detail: "The company's Which? Trusted Traders listing says its work is regularly vetted by NICEIC. Check it on the NICEIC or Electrical Competent Person register." },
      { label: "Which? Trusted Trader", detail: "Listed as endorsed by Which? Trusted Traders when this profile was researched." },
    ],
    summary: "Moores Electrical Services Ltd is a Hedge End electrical contractor at Reservoir Lane, SO30. Its Which? Trusted Traders listing covers electrical installations, testing, rewiring, fuse boards, landlord safety certificates, outdoor wiring and electric showers, plus ventilation, LED, outdoor and emergency lighting, storage and immersion heaters, PAT testing and TV points. It names Hedge End, Whiteley, Hamble, Warsash, Netley Abbey, Bursledon, Sholing and Bitterne as areas covered and says its work is regularly vetted by NICEIC.",
    sources: [
      { label: "Which? Trusted Traders listing", href: "https://trustedtraders.which.co.uk/businesses/moore-electrical-services" },
    ],
  },

  {
    slug: "amberley-electrical-ltd",
    researchedOn: TRADE_SECOND_RESEARCH_DATE,
    trade: "electricians",
    name: "Amberley Electrical Ltd",
    area: "eastleigh",
    address: "15 Ford Avenue, Chandler's Ford, Eastleigh, SO53 3BA",
    phone: "023 8027 0696",
    website: "https://www.amberleyelectricalltd.com/",
    services: ["Electrical condition reports (EICRs)", "Domestic and commercial installations", "Fault finding and repairs", "EV charger installation", "Smart home installations", "Fire alarms", "Emergency lighting", "Data cabling"],
    credentials: [
      { label: "NICEIC approved, Part P registered", detail: "Stated on the company's website. Check it on the NICEIC or Electrical Competent Person register." },
      { label: "Established 1986", detail: "Year stated on the company's website, which gives company number 01978524." },
    ],
    summary: "Amberley Electrical Ltd is an electrical contractor in Chandler's Ford, Eastleigh, listed at Ford Avenue, SO53. Its website says it was established in 1986, gives company number 01978524 with a registered office in Fareham, and describes the business as Part P registered and NICEIC approved. It lists electrical condition reports, domestic and commercial installations, inspections, fault finding and repairs, smart home and EV charger installations, data cabling, fire alarm testing and fitting, and emergency lighting, and says it covers a 50-mile radius of Eastleigh. It also publishes a mobile number, 07980 772206.",
    sources: [
      { label: "Company website", href: "https://www.amberleyelectricalltd.com/" },
      { label: "Construction.co.uk listing", href: "https://www.construction.co.uk/c/594257/amberley-electrical-ltd" },
    ],
  },
  {
    slug: "autumn-electrical-services-ltd",
    researchedOn: TRADE_SECOND_RESEARCH_DATE,
    trade: "electricians",
    name: "Autumn Electrical Services Ltd",
    area: "eastleigh",
    address: "18 Boyatt Crescent, Eastleigh, SO50 4LP",
    phone: "023 8000 0271",
    website: "https://www.autumnelectrical.com/",
    services: ["Testing and inspection (EICRs)", "Electrical installations", "Fuse boards", "House rewiring", "Fault finding", "Outdoor electrics", "Electric showers", "Home automation"],
    credentials: [
      { label: "NICEIC approved contractor", detail: "Stated on the company's website. Check it on the NICEIC or Electrical Competent Person register." },
      { label: "Registered company 07300786", detail: "Company number given on the company's website." },
    ],
    summary: "Autumn Electrical Services Ltd gives its address as Boyatt Crescent, Eastleigh (SO50), and its company number as 07300786 on its website, where it describes itself as a fully approved NICEIC contractor and installer. It lists testing and inspection, electrical installations, fuse boards, outdoor electrics, fault finding, home automation and emergency call-outs, and its Checkatrade profile adds house rewiring, electric showers and cookers, smoke alarms and emergency lighting. It covers Eastleigh, Chandler's Ford, Bishopstoke, Fair Oak, Otterbourne, Hedge End, Botley, Romsey, North Baddesley and Winchester. It also publishes a mobile number, 07971 817903.",
    sources: [
      { label: "Company website", href: "https://www.autumnelectrical.com/" },
      { label: "Checkatrade profile", href: "https://www.checkatrade.com/trades/AutumnElectricalServices" },
    ],
  },
  {
    slug: "d-and-b-electrical-contractors-ltd",
    researchedOn: TRADE_SECOND_RESEARCH_DATE,
    trade: "electricians",
    name: "D&B Electrical Contractors Ltd",
    area: "winchester",
    address: "Unit 1, Mckenzie Feeds, Underdown Farm, Pitcot Lane, Owslebury, Winchester, SO21 1LR",
    phone: "01962 809225",
    website: "https://www.winchesterelectricians.com/",
    services: ["Full rewires", "Consumer unit changes", "EICRs and safety checks", "LED and commercial lighting", "EV charging points", "Solar panels and batteries", "Electric underfloor heating", "Fault finding"],
    credentials: [
      { label: "NICEIC approved contractor", detail: "Stated on the company's website and Checkatrade profile. Check it on the NICEIC or Electrical Competent Person register." },
    ],
    summary: "D&B Electrical Contractors Ltd is a family-run Winchester electrical company based at Underdown Farm on Pitcot Lane, Owslebury, south-east of the city. Its website describes it as NICEIC and Part P approved and lists full rewires, consumer unit changes, domestic and commercial electrics, LED and commercial lighting, solar panels and batteries and EV charging points. Its Checkatrade profile adds EICRs and safety checks, electric underfloor heating, fault finding, extra sockets, smoke and heat alarms, smart lighting and CCTV. It also publishes mobile numbers, 07796 633911 and 07788 247292.",
    sources: [
      { label: "Company website", href: "https://www.winchesterelectricians.com/" },
      { label: "Checkatrade profile", href: "https://www.checkatrade.com/trades/dandbelectricalcontractorsltd" },
    ],
  },
  {
    slug: "tidal-current-electrical-ltd",
    researchedOn: TRADE_SECOND_RESEARCH_DATE,
    trade: "electricians",
    name: "Tidal Current Electrical Ltd",
    area: "winchester",
    address: "South Wonston, Winchester, SO21 (registered office)",
    phone: "07792 224409",
    website: "https://www.tidalcurrentelectrical.co.uk/",
    services: ["Fault finding", "Fuse board replacements and upgrades", "Extra sockets, lights and circuits", "EV home charger installation", "EICRs for landlords and homeowners", "Domestic and commercial installations"],
    credentials: [
      { label: "NAPIT registered", detail: "The company's website says it is a member of the NAPIT competent person scheme. Check it on the NAPIT or Electrical Competent Person register." },
      { label: "Companies House: active", detail: "Tidal Current Electrical Limited (company 13333225) was recorded as active, with an electrical installation business code, incorporated on 14 April 2021." },
    ],
    summary: "Tidal Current Electrical Ltd is registered at Companies House (company 13333225) with its registered office in South Wonston, north of Winchester. Its website covers domestic, commercial and industrial electrical work in Winchester and the surrounding Hampshire towns and villages, listing fault finding, fuse board replacements and upgrades, extra sockets, lights and circuits, EV home charger installation as an OZEV approved installer, and electrical installation condition reports for landlords and homeowners. The website says the business is a member of the NAPIT competent person scheme.",
    sources: [
      { label: "Company website", href: "https://www.tidalcurrentelectrical.co.uk/about" },
      { label: "Companies House record", href: "https://find-and-update.company-information.service.gov.uk/company/13333225" },
    ],
  },
  {
    slug: "chase-farm-electrical-ltd",
    researchedOn: TRADE_SECOND_RESEARCH_DATE,
    trade: "electricians",
    name: "Chase Farm Electrical Ltd",
    area: "winchester",
    address: "Corhampton, SO32 (registered office)",
    phone: "07813 720204",
    website: "https://www.chasefarmelectrical.co.uk/",
    services: ["Rewires", "Fuse board upgrades", "EICRs and electrical testing", "Domestic and commercial lighting", "EV charger installation", "Smoke and heat alarms", "PAT and emergency lighting testing", "24-hour call-out"],
    credentials: [
      { label: "NICEIC approved", detail: "Stated on the company's website. Check it on the NICEIC or Electrical Competent Person register." },
      { label: "Incorporated 2017", detail: "Chase Farm Electrical Limited (company 10809646) was incorporated on 8 June 2017, with its registered office in Corhampton." },
    ],
    summary: "Chase Farm Electrical Ltd is an NICEIC approved electrical company, according to its website, with its registered office in Corhampton in the Meon Valley, part of the Winchester district (company 10809646). Its Winchester page lists rewires, fuse board upgrades, EICRs, fixed wiring and electrical testing, domestic and commercial lighting, EV chargers, smoke and heat alarms, PAT and emergency lighting testing, 3-phase power and 24-hour call-outs. It names Winchester city centre, Winnall, Shawford, Twyford, Hursley, Kings Worthy, Alresford, Owslebury, Cheriton and Eastleigh among the areas it covers.",
    sources: [
      { label: "Company website: Winchester", href: "https://www.chasefarmelectrical.co.uk/areas/winchester" },
      { label: "Company record (companiesintheuk.co.uk)", href: "https://www.companiesintheuk.co.uk/ltd/chase-farm-electrical" },
    ],
  },

  {
    slug: "danco-electrical-ltd",
    trade: "electricians",
    researchedOn: TRADE_SECOND_RESEARCH_DATE,
    name: "Danco Electrical Ltd",
    area: "fareham",
    address: "Lancaster House, 8 Barnes Wallis Road, Fareham, PO15 5TU",
    phone: "01329 830334",
    website: "https://www.dancoelectrical.co.uk/",
    services: ["EICRs and electrical testing", "Rewires", "Consumer unit upgrades", "Commercial installations", "PAT testing", "Fire alarm and emergency lighting testing", "CCTV and access control", "24/7 emergency call-out"],
    credentials: [
      { label: "NICEIC approved contractor", detail: "Stated on the company's website. Check it on the NICEIC or Electrical Competent Person register." },
      { label: "Registered company 10300158", detail: "Company number given on the company's website." },
    ],
    summary: "Danco Electrical Ltd, trading as Danco Electrical Contractors, is based at Lancaster House on Barnes Wallis Road, Segensworth, Fareham, and gives its company number as 10300158 on its website, where it describes itself as an NICEIC approved contractor. It lists domestic electrical testing and EICRs, rewires and consumer unit upgrades, commercial installations and maintenance, PAT, fire alarm and emergency lighting testing, CCTV, access control, electric gates and air conditioning. It names Fareham, Portchester, Locks Heath, Titchfield, Whiteley, Bishop's Waltham, Portsmouth and Southampton among the areas it covers, and publishes a 24-hour number, 07415 207477.",
    sources: [
      { label: "Company website", href: "https://www.dancoelectrical.co.uk/" },
    ],
  },
  {
    slug: "sota-electrical-ltd",
    trade: "electricians",
    researchedOn: TRADE_SECOND_RESEARCH_DATE,
    name: "SOTA Electrical Ltd",
    area: "fareham",
    address: "Units 8 & 9 Northern Galleries, Fort Fareham Industrial Estate, Newgate Lane, Fareham, PO14 1AH",
    phone: "01329 623101",
    website: "https://www.sota-electrical.com/",
    services: ["Domestic electrical work", "Commercial electrical work", "Industrial electrical work", "EV charger installation", "High-voltage work"],
    credentials: [
      { label: "NAPIT registered", detail: "The company's website says it is a NAPIT registered company. Check it on the NAPIT or Electrical Competent Person register." },
      { label: "TrustMark logo shown", detail: "The company's website shows a TrustMark membership logo. Check it on the TrustMark website." },
    ],
    summary: "SOTA Electrical Ltd is based at Northern Galleries on the Fort Fareham Industrial Estate, Newgate Lane (PO14). Its website describes a fully insured NAPIT registered company founded by Adam Stears, with more than 20 years in the trade, doing domestic, commercial and industrial electrical work, high-voltage work and EV charger installation within about 40 miles of Portsmouth. It is also listed among Fareham electrical contractors on construction.co.uk.",
    sources: [
      { label: "Company website", href: "https://www.sota-electrical.com/" },
      { label: "Construction.co.uk: Fareham electrical contractors", href: "https://www.construction.co.uk/d_t/2/14999/fareham/electrical-contractors" },
    ],
  },
  {
    slug: "reset-electrical-ltd",
    trade: "electricians",
    researchedOn: TRADE_SECOND_RESEARCH_DATE,
    name: "Reset Electrical Ltd",
    area: "fareham",
    address: "Unit B5, Segensworth Business Centre, Segensworth Road, Fareham, PO15 5RQ",
    phone: "023 9200 7690",
    website: "https://www.resetelectrical.co.uk/",
    services: ["Lighting installations", "Rewires", "EV charger installation", "Smart home automation", "Commercial electrical work"],
    credentials: [
      { label: "NAPIT member", detail: "The company's website says it is a NAPIT member and offers a NAPIT insurance-backed warranty. Check it on the NAPIT or Electrical Competent Person register." },
      { label: "Registered company 08165280", detail: "Company number given on the company's website, which gives a registered office in Southampton." },
    ],
    summary: "Reset Electrical Ltd says on its website that it is based in Fareham, and construction.co.uk lists it at Segensworth Business Centre (PO15); its registered office is in Southampton (company 08165280). The website focuses on commercial work, listing lighting installations, commercial rewires, EV charger installation and smart home automation, and describes the company as a NAPIT member able to offer a NAPIT insurance-backed warranty. It covers Fareham, Portsmouth, Southampton, Winchester and Havant. Ask whether it takes on smaller domestic jobs. It also publishes a mobile number, 07540 249327.",
    sources: [
      { label: "Company website", href: "https://www.resetelectrical.co.uk/" },
      { label: "Construction.co.uk: Fareham electrical contractors", href: "https://www.construction.co.uk/d_t/2/14999/fareham/electrical-contractors" },
    ],
  },

  // Locksmiths
  {
    slug: "county-locksmiths-bitterne",
    trade: "locksmiths",
    name: "County Locksmiths (Bitterne)",
    area: "southampton",
    address: "389B Bitterne Road, Bitterne, Southampton, SO18 5RR",
    phone: "023 8098 8195",
    website: "https://www.countylocks.com/",
    services: ["Emergency locksmith", "Door and window opening", "Lock fitting and repair", "Key cutting", "Car keys", "Safe opening", "Digital locks", "Security grilles"],
    credentials: [
      { label: "MLA approved (licence 002570)", detail: "Listed in the Master Locksmiths Association directory as an MLA approved locksmith when this profile was researched." },
    ],
    summary: "County Locksmiths has a shop at 389B Bitterne Road, Southampton SO18, listed in the Master Locksmiths Association directory as an MLA approved locksmith (licence 002570). The listing covers key cutting, emergency locksmith work, door and window opening, car key cutting and lost car keys, lock fitting, changing and repair, safe opening, digital locks, CCTV, and security grilles and bars. The business also has a Chandler's Ford shop. The phone number above is the one on the company's website; the MLA listing gives 023 8042 2848.",
    sources: [
      { label: "MLA directory listing", href: "https://www.locksmiths.co.uk/find-a-locksmith/county-locksmiths-bitterne/" },
      { label: "Company website", href: "https://www.countylocks.com/" },
    ],
  },
  {
    slug: "we-are-locksmiths-ltd",
    trade: "locksmiths",
    name: "We Are Locksmiths Ltd",
    area: "southampton",
    address: "6 London Road, Southampton, SO15 2AF",
    phone: "023 8033 6468",
    website: "https://www.wearelocksmiths.co.uk/",
    services: ["24-hour emergency call-out", "Lockouts", "Lock replacement and upgrades", "uPVC and window lock repairs", "Key cutting", "Safe opening and repairs", "Access control", "Key safes"],
    credentials: [
      { label: "MLA approved (licence 003680)", detail: "Listed in the Master Locksmiths Association directory as an MLA approved locksmith when this profile was researched." },
    ],
    summary: "We Are Locksmiths Ltd is at 6 London Road, Southampton SO15, and is listed in the Master Locksmiths Association directory as an MLA approved locksmith (licence 003680). The listing describes a 24-hour mobile service and a locksmith shop, covering lockouts, domestic and commercial lock replacement and upgrades, uPVC and window lock repairs, key cutting, safe opening, antique locks, access control, garage door locks and key safe installation, within about 25 miles of Southampton.",
    sources: [
      { label: "MLA directory listing", href: "https://www.locksmiths.co.uk/find-a-locksmith/we-are-locksmiths-ltd" },
    ],
  },
  {
    slug: "advanced-locking-and-locksmithing-ltd",
    trade: "locksmiths",
    name: "Advanced Locking & Locksmithing Ltd",
    area: "southampton",
    address: "Rostron Close, West End, Southampton, SO18 3AF",
    phone: "07816 826127",
    website: "https://www.advancedlocksmiths.co.uk/",
    services: ["24-hour emergency call-out", "uPVC door lock repair", "Replacement locks", "Car keys and vehicle lockouts", "Window locks and restrictors", "Key cutting", "Safes"],
    credentials: [
      { label: "MLA approved (licence 001697)", detail: "Listed in the Master Locksmiths Association directory as an MLA approved locksmith when this profile was researched." },
      { label: "Trading since 1982", detail: "Year stated by the business in its Master Locksmiths Association listing." },
    ],
    summary: "Advanced Locking & Locksmithing Ltd, trading as Advanced Locksmiths, is based at Rostron Close, West End, Southampton SO18. It is listed in the Master Locksmiths Association directory as an MLA approved locksmith (licence 001697) and says it was established in 1982. The listing covers 24-hour call-outs, uPVC door lock repair and replacement, replacement locks for homes and businesses, window restrictors and handles, key cutting, safes, and mobile auto locksmith work including replacement car keys and vehicle lockouts.",
    sources: [
      { label: "MLA directory listing", href: "https://www.locksmiths.co.uk/find-a-locksmith/advanced-locksmiths/" },
    ],
  },
  {
    slug: "county-locksmiths-chandlers-ford",
    trade: "locksmiths",
    name: "County Locksmiths (Chandlers Ford)",
    area: "eastleigh",
    address: "11 The Mall, 120 Winchester Road, Chandler's Ford, SO53 2QD",
    phone: "023 8098 8196",
    website: "https://www.countylocks.com/",
    services: ["24-hour emergency call-out", "Lock fitting and repair", "Key cutting", "Car keys", "Smart and digital locks", "Safes", "Access control", "Key safes"],
    credentials: [
      { label: "MLA approved (licence 002882)", detail: "Listed in the Master Locksmiths Association directory as an MLA approved locksmith when this profile was researched." },
      { label: "Companies House: active", detail: "County Locksmiths (Chandlers Ford) Limited (company 03920398) was recorded as active at 11 The Mall, Chandler's Ford." },
      { label: "Incorporated 2000", detail: "Incorporation year recorded on Companies House (7 February 2000)." },
    ],
    summary: "County Locksmiths (Chandlers Ford) Limited is registered at Companies House (company 03920398) at 11 The Mall, Winchester Road, Chandler's Ford, and is listed in the Master Locksmiths Association directory as an MLA approved locksmith (licence 002882). The listing covers 24-hour call-outs, door and window opening, lock fitting, changing and repair, key cutting, car keys, smart and digital locks, safes, access control, security grilles, garage door locks and key safes. Its sister shop is in Bitterne. The phone number above is the one on the company's website; the MLA listing gives 023 8027 4844.",
    sources: [
      { label: "MLA directory listing", href: "https://www.locksmiths.co.uk/find-a-locksmith/county-locksmiths-chandlers-ford" },
      { label: "Company website", href: "https://www.countylocks.com/" },
      { label: "Companies House record", href: "https://find-and-update.company-information.service.gov.uk/company/03920398" },
    ],
  },
  {
    slug: "complete-security-holbury",
    trade: "locksmiths",
    name: "Complete Security (Holbury)",
    area: "new-forest",
    address: "Holbury, Southampton",
    phone: "023 8089 9076",
    website: "",
    services: ["Lock fitting and repair", "Key cutting", "Car keys", "Burglar alarms", "Access control", "Safe installation and opening", "Garage door locks", "Key safes"],
    credentials: [
      { label: "MLA approved (licence 001164)", detail: "Listed in the Master Locksmiths Association directory as an MLA approved locksmith when this profile was researched." },
    ],
    summary: "Complete Security has a locksmith shop in Holbury, on the Waterside near Fawley, listed in the Master Locksmiths Association directory as an MLA approved locksmith (licence 001164). The listing covers key cutting, car key cutting, lock work, garage door locks, key safes, access control, burglar alarm installation and safe installation, removal and opening, and says the company holds NSI Gold approval. A separate MLA listing gives a Romsey shop on 01794 830259. No website was published in the sources we found.",
    sources: [
      { label: "MLA directory listing (Holbury)", href: "https://locksmiths.co.uk/find-a-locksmith/complete-security-holbury" },
      { label: "MLA directory listing (Romsey)", href: "https://locksmiths.co.uk/find-a-locksmith/complete-security-romsey" },
    ],
  },
  {
    slug: "the-new-forest-locksmith-ltd",
    trade: "locksmiths",
    name: "The New Forest Locksmith Ltd",
    area: "new-forest",
    address: "Units 7-8 Millstream Trading Estate, Christchurch Road, Ringwood, BH24 3SD",
    phone: "07967 774999",
    website: "https://www.newforestlocksmith.com/",
    services: ["Lockouts", "uPVC, composite and wooden door repairs", "Insurance-approved lock upgrades", "Digital and smart locks", "Master key systems", "Safes", "Burglar alarms", "Mobile key cutting"],
    credentials: [
      { label: "MLA approved (licence 003907)", detail: "Listed in the Master Locksmiths Association directory as an MLA approved company when this profile was researched." },
    ],
    summary: "The New Forest Locksmith Ltd gives its address on its website as Millstream Trading Estate, Ringwood, and is listed in the Master Locksmiths Association directory as an MLA approved company (licence 003907). The listing names New Milton, Barton-on-Sea, Milford-on-Sea, Lymington, Ringwood, Beaulieu, Brockenhurst and Lyndhurst among the areas it covers. Services include lockouts, uPVC, composite and wooden door repairs, insurance-approved lock upgrades, digital and smart locks, master key systems, safes, alarms and mobile key cutting. The MLA listing gives an earlier Christchurch address, so confirm where the locksmith will come from when you call.",
    sources: [
      { label: "MLA directory listing", href: "https://www.locksmiths.co.uk/find-a-locksmith/the-new-forest-locksmith/" },
      { label: "Company website", href: "https://www.newforestlocksmith.com/" },
    ],
  },

  // Painters and decorators
  {
    slug: "rds-painting-and-decorating-specialists",
    trade: "painters-and-decorators",
    researchedOn: TRADE_SECOND_RESEARCH_DATE,
    name: "RDS Painting & Decorating Specialists",
    area: "southampton",
    address: "Southampton",
    phone: "07812 075482",
    website: "https://www.paintinghampshire.co.uk/",
    services: ["Interior and exterior painting", "Wallpapering", "Hand-painted kitchens and furniture", "Woodwork restoration", "Timber window restoration", "Dust-free sanding"],
    credentials: [
      { label: "Trading since 2003", detail: "Year stated by the business on its own website." },
      { label: "Trading Standards approved", detail: "The company's website describes it as a Trading Standards approved business and a Checkatrade member." },
    ],
    summary: "RDS Painting & Decorating Specialists is a Southampton decorating business that says on its website it has traded since 2003. It lists interior and exterior painting, wallpapering, hand-painted kitchens and furniture, restoration of banisters, doors, skirting boards and timber windows, and dust-free sanding with extraction, for homes, businesses and heritage properties. It covers Southampton, Winchester, Eastleigh, Chandler's Ford, Romsey, Bishop's Waltham, Lymington and the New Forest. No street address was published in the sources we found.",
    sources: [
      { label: "Company website", href: "https://www.paintinghampshire.co.uk/" },
    ],
  },
  {
    slug: "paul-hopkins-decorating-services",
    trade: "painters-and-decorators",
    researchedOn: TRADE_SECOND_RESEARCH_DATE,
    name: "Paul Hopkins Decorating Services",
    area: "hedge-end",
    address: "Hedge End, Southampton, SO30",
    phone: "01489 795188",
    website: "https://www.paulhopkinsdec.co.uk/",
    services: ["Interior and exterior painting", "Paper hanging", "Feature walls and paint effects", "Tiling", "Period feature restoration", "Listed building decorating", "Property maintenance"],
    credentials: [
      { label: "City and Guilds qualified", detail: "Stated on the company's website." },
    ],
    summary: "Paul Hopkins Decorating Services is a decorating business in Hedge End (SO30), according to a local business directory, with the same landline shown on its website. The website describes more than 30 years in the trade and lists domestic and commercial decorating, interior and exterior painting, paper hanging, feature walls and paint effects, tiling, period feature restoration, listed building decorating and maintenance, and small property maintenance jobs across Southampton and Hampshire. It also publishes a mobile number, 07985 699499.",
    sources: [
      { label: "Company website", href: "https://www.paulhopkinsdec.co.uk/" },
      { label: "Southampton.co.uk directory", href: "https://www.southampton.co.uk/painters-decorators/" },
    ],
  },
  {
    slug: "neil-bull-painters-and-decorators",
    trade: "painters-and-decorators",
    researchedOn: TRADE_SECOND_RESEARCH_DATE,
    name: "Neil Bull Painters and Decorators",
    area: "winchester",
    address: "Waltham Chase, SO32",
    phone: "01489 891324",
    website: "https://www.neilbulldecorators.co.uk/",
    services: ["Interior decorating", "Exterior decorating", "Artex and special finishes", "Domestic and commercial work"],
    credentials: [
      { label: "Dulux Select Decorator", detail: "The company's website says its work is covered by the Dulux Decorators Trade Select scheme." },
      { label: "Established 1993", detail: "Year stated on the company's website." },
    ],
    summary: "Neil Bull Painters and Decorators is based in Waltham Chase, near Bishop's Waltham in the Winchester district, according to a local business directory that lists Neil Bull Ltd with the same office number as its website. The website says the business was established in 1993, does internal and external decorating, Artex and other special finishes for domestic and commercial clients, and is a Dulux Select Decorator. It covers Hampshire, particularly Southampton, Winchester, Fareham and Portsmouth. It also publishes a mobile number, 07885 275114.",
    sources: [
      { label: "Company website", href: "https://www.neilbulldecorators.co.uk/" },
      { label: "Southampton.co.uk directory", href: "https://www.southampton.co.uk/painters-decorators/" },
    ],
  },
  {
    slug: "alan-farrar-and-son",
    trade: "painters-and-decorators",
    researchedOn: TRADE_SECOND_RESEARCH_DATE,
    name: "Alan Farrar & Son",
    area: "new-forest",
    address: "Unit 7, Lymington Enterprise Centre, Ampress Lane, Lymington, SO41 8LZ",
    phone: "01590 230516",
    website: "https://www.alanfarrarandson.co.uk/",
    services: ["Painting and decorating", "Floor and kitchen tiling", "Property maintenance", "Domestic and commercial work"],
    credentials: [
      { label: "Trading since 1974", detail: "The company's website says it has worked from its Lymington base since 1974." },
    ],
    summary: "Alan Farrar & Son is a decorating business at Lymington Enterprise Centre on Ampress Lane, Lymington, which its website says has operated from Lymington since 1974. It lists painting and decorating, floor and kitchen tiling and property maintenance for homes and businesses across Hampshire, and gives opening hours of 7:30am to 5pm on weekdays and Saturday mornings.",
    sources: [
      { label: "Company website", href: "https://www.alanfarrarandson.co.uk/" },
    ],
  },

  // Landscapers
  {
    slug: "the-driveway-division",
    trade: "landscapers",
    researchedOn: TRADE_SECOND_RESEARCH_DATE,
    name: "The Driveway Division",
    area: "southampton",
    address: "Unit 20, Longbridge Industrial Park, Southampton, SO14 3FL",
    phone: "023 8046 3778",
    website: "https://thedrivewaydivision.co.uk/",
    services: ["Resin bound driveways", "Block paving", "Patios and paths", "Tarmac", "Natural stone and porous surfacing", "Dropped kerbs", "Fencing", "Drainage and groundwork"],
    credentials: [
      { label: "Which? Trusted Trader", detail: "Listed as endorsed by Which? Trusted Traders when this profile was researched." },
      { label: "Marshalls approved installer", detail: "Stated on its Which? Trusted Traders listing." },
      { label: "Licensed for dropped kerbs", detail: "Its Which? listing says it is licensed to install dropped kerbs and vehicle crossings." },
    ],
    summary: "The Driveway Division works from Longbridge Industrial Park in Southampton (SO14). Its Which? Trusted Traders listing covers resin bound and porous driveways, block paving, tarmac, pattern imprinted concrete, natural stone, patios and paths, drainage, groundwork, concrete bases, fencing, brickwork and dropped kerbs, and says it is a Marshalls approved installer licensed to fit dropped kerbs and vehicle crossings. It names Southampton, Eastleigh, Romsey, Hedge End, West End and the New Forest among the areas it covers. It also publishes a mobile number, 07720 709049.",
    sources: [
      { label: "Which? Trusted Traders listing", href: "https://trustedtraders.which.co.uk/businesses/the-driveway-division/" },
      { label: "Company website", href: "https://thedrivewaydivision.co.uk/" },
    ],
  },
  {
    slug: "andamar-landscapes",
    trade: "landscapers",
    researchedOn: TRADE_SECOND_RESEARCH_DATE,
    name: "Andamar Landscapes",
    area: "fareham",
    address: "Tide Mark, Swanwick Shore Road, Lower Swanwick, Southampton, SO31 7EF",
    phone: "07802 222827",
    website: "https://www.andamar.co.uk/",
    services: ["Garden design", "Hard landscaping and patios", "Decking", "Turfing and artificial lawns", "Garden maintenance", "Resin bound surfacing", "Garden rooms", "Drystone walling"],
    credentials: [
      { label: "Which? Trusted Trader", detail: "Listed as endorsed by Which? Trusted Traders when this profile was researched." },
      { label: "SafeContractor accredited", detail: "Stated on its Which? Trusted Traders listing." },
    ],
    summary: "Andamar Landscapes is based on Swanwick Shore Road in Lower Swanwick, on the Hamble in Fareham borough. Its Which? Trusted Traders listing covers garden design, hard landscaping, patios, driveways and resin bound surfacing, decking, ponds and water gardens, turfing and artificial lawns, drystone walling, sheds and garden rooms, plus garden maintenance such as mowing, hedge trimming and clearance. It names Southampton, Fareham, Eastleigh, Winchester, Botley, Bishop's Waltham, Wickham and Gosport among the areas covered, and says it is SafeContractor accredited.",
    sources: [
      { label: "Which? Trusted Traders listing", href: "https://trustedtraders.which.co.uk/businesses/andamar-landscapes/" },
      { label: "Company website", href: "https://www.andamar.co.uk/" },
    ],
  },
  {
    slug: "prime-patios-and-landscapes",
    trade: "landscapers",
    researchedOn: TRADE_SECOND_RESEARCH_DATE,
    name: "Prime Patios & Landscapes",
    area: "new-forest",
    address: "Blackfield, Southampton, SO45",
    phone: "023 8089 8751",
    website: "https://www.primepatios.co.uk/",
    services: ["Patios", "Driveways", "Hard landscaping", "Decking", "Turfing and artificial lawns", "Sheds and shed bases"],
    credentials: [
      { label: "Which? Trusted Trader", detail: "Listed as endorsed by Which? Trusted Traders when this profile was researched." },
    ],
    summary: "Prime Patios & Landscapes is based in Blackfield, near Fawley on the Waterside (SO45). Its Which? Trusted Traders listing covers patio and driveway installation and maintenance, hard landscaping, decking, turfing, artificial lawns, and sheds and shed bases, across Southampton and the SO14 to SO19, SO30 to SO32, SO40 to SO45 and SO50 to SO53 postcode areas. It also publishes a mobile number, 07562 562285.",
    sources: [
      { label: "Which? Trusted Traders listing", href: "https://trustedtraders.which.co.uk/businesses/prime-patios-landscapes/" },
    ],
  },
  // Third research pass, 11 December 2026 (see research/trades-2026-12-11.md)
  {
    slug: "complete-solutions-cs-uk-ltd",
    trade: "plumbers",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "Complete Solutions CS UK Ltd",
    area: "fareham",
    address: "61 Brook Lane, Warsash, Southampton, SO31 9FF",
    phone: "01489 532300",
    website: "https://www.csheating-ltd.com/",
    services: ["Boiler installation, servicing and repairs", "Gas safety testing", "Gas cookers and fires", "Radiators and central heating", "Underfloor heating", "Power flushing", "Unvented cylinders", "Emergency plumbing"],
    credentials: [
      { label: "Which? Trusted Trader", detail: "Listed as endorsed by Which? Trusted Traders when this profile was researched." },
    ],
    summary: "Complete Solutions CS UK Ltd, which also trades as CS Plumbing & Heating, is listed by Which? Trusted Traders at Brook Lane in Warsash, in Fareham borough. Its listing covers boiler installation, repair and servicing, gas cooker and gas fire work, gas safety testing, immersion heaters, power flushing, radiators and central heating, underfloor heating, heating controls, unvented cylinders and emergency plumbing. It names Southampton, SO31, SO30, SO53 and PO14 among the areas covered. Ask for the engineer's Gas Safe number before any gas work.",
    sources: [
      { label: "Which? Trusted Traders listing", href: "https://trustedtraders.which.co.uk/businesses/c-s-plumbing-and-heating-services-ltd/" },
      { label: "Company website", href: "https://www.csheating-ltd.com/" },
    ],
  },
  {
    slug: "house-martin-heating-ltd",
    trade: "plumbers",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "House Martin Heating Ltd",
    area: "fareham",
    address: "Locks Heath, Southampton, SO31",
    phone: "01489 580145",
    website: "https://www.housemartinheating.co.uk/",
    services: ["Boiler repairs and replacement", "Gas central heating", "Landlord gas safety checks", "Gas fires, cookers and hobs", "Radiators", "Leaks, taps and burst pipes", "Bathrooms and showers"],
    credentials: [
      { label: "Gas Safe registered", detail: "Stated on the company's website, without a registration number. Ask for the engineer's Gas Safe ID before gas work starts." },
    ],
    summary: "House Martin Heating Ltd is a heating and plumbing business in Locks Heath, in Fareham borough. Its website lists boiler repairs, breakdowns and replacements, gas central heating installation, servicing and repair, gas pipework, gas fires, cookers and hobs, landlord gas safety checks, radiators, taps, burst pipes, sinks, showers, macerator toilets and bathrooms. It names Locks Heath, Fareham, Warsash, Hedge End, Hamble, Bursledon, Botley, Whiteley, Gosport and Southampton among the areas it covers, and publishes local numbers for Southampton and Fareham as well as Locks Heath.",
    sources: [
      { label: "Company website", href: "https://www.housemartinheating.co.uk/" },
    ],
  },
  {
    slug: "masons-hps-ltd",
    trade: "plumbers",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "Masons HPS Ltd",
    area: "romsey",
    address: "Romsey, Hampshire",
    phone: "01794 765774",
    website: "https://www.masonshps.co.uk/",
    services: ["Boiler servicing, repairs and installation", "Central heating", "Landlord gas safety checks", "Oil and LPG boilers", "Unvented cylinders", "Air source heat pumps", "Plumbing repairs"],
    credentials: [
      { label: "Gas Safe registered (570306)", detail: "Gas Safe number given on the company's website. Check it on the Gas Safe Register before gas work starts." },
      { label: "OFTEC registered", detail: "Stated on the company's website for oil boiler work, without a registration number." },
    ],
    summary: "Masons HPS Ltd (company 10401730) is a plumbing and heating business based near Romsey. Its website lists plumbing repairs, central heating repairs and maintenance, boiler servicing, repairs and installation, landlord gas safety checks, oil and LPG boiler work, unvented hot water cylinders and air source heat pumps. It gives Gas Safe number 570306, says it is OFTEC registered for oil work and that its founder Jaime Mason is G3 qualified for unvented cylinders, and covers Romsey, Southampton, Eastleigh, the New Forest, Totton and Winchester. It also publishes a mobile number, 07786 374624.",
    sources: [
      { label: "Company website", href: "https://www.masonshps.co.uk/plumbing-romsey/" },
    ],
  },
  {
    slug: "ts-plumbing-and-heating-services-ltd",
    trade: "plumbers",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "TS Plumbing and Heating Services Ltd",
    area: "romsey",
    address: "Sandy Lane, Romsey, SO51 0PD",
    phone: "01794 470184",
    website: "https://www.tsplumbingandheating.com/",
    services: ["Oil, gas and LPG boilers", "Boiler servicing", "Oil tanks", "Central heating", "Heat pumps", "Plumbing", "Swimming pool services"],
    credentials: [
      { label: "Gas Safe registered (617075)", detail: "Gas Safe number given on the company's website. Check it on the Gas Safe Register before gas work starts." },
      { label: "OFTEC registered (C385)", detail: "OFTEC number given on the company's website. Check it on the OFTEC register before oil work starts." },
      { label: "MCS approved contractor", detail: "Stated on the company's website, without a certificate number." },
    ],
    summary: "TS Plumbing and Heating Services Ltd (company 12279892) trades from Sandy Lane, Romsey, and gives a registered office at Poles Copse near Winchester. Its website lists oil, gas and LPG boilers, oil tanks, boiler servicing, central heating, plumbing, heat pumps and swimming pool services, plus building services such as home maintenance, guttering and extensions. It gives Gas Safe number 617075 and OFTEC number C385, and says it is an MCS approved contractor and a Grant accredited installer. It covers Romsey and the surrounding area.",
    sources: [
      { label: "Company website", href: "https://www.tsplumbingandheating.com/" },
    ],
  },
  {
    slug: "pegasus-plumbers-ltd",
    trade: "plumbers",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "Pegasus Plumbers Ltd",
    area: "romsey",
    address: "West Wellow, Romsey, SO51",
    phone: "07584 495834",
    website: "https://pegasusplumbers.co.uk/",
    services: ["Boiler installation, servicing and repair", "Central heating and controls", "Underfloor heating", "Air source heat pumps", "Bathroom installation", "Hot water cylinders", "Leak repairs and drain unblocking"],
    credentials: [
      { label: "Gas Safe and OFTEC registered", detail: "Stated on the company's website, without registration numbers. Ask for the engineer's Gas Safe ID or OFTEC number before work starts." },
      { label: "Worcester Bosch accredited", detail: "Stated on the company's website." },
    ],
    summary: "Pegasus Plumbers Ltd is a plumbing and heating business in West Wellow, near Romsey. Its website lists boiler installation, servicing and repair, central heating, heating controls, underfloor heating, air source heat pumps, bathroom installation and general plumbing such as leak repairs, taps, showers, drain unblocking and hot water cylinders. It says its engineers are Gas Safe and OFTEC registered and hold the G3 unvented cylinder qualification, and it names Romsey, Chilworth, Abbotswood, North Baddesley, Rownhams, Halterworth, West Wellow and Southampton among the areas covered.",
    sources: [
      { label: "Company website", href: "https://pegasusplumbers.co.uk/" },
    ],
  },
  {
    slug: "plumbright-southern",
    trade: "plumbers",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "Plumbright Southern",
    area: "hedge-end",
    address: "Grange Road, Hedge End, Southampton, SO30",
    phone: "07426 907577",
    website: "https://www.plumbrightsouthern.co.uk/",
    services: ["Leak and burst pipe repairs", "Bathroom installation", "Boiler repair, servicing and installation", "Gas safety certificates", "Central heating and radiators", "Underfloor heating", "Power flushing"],
    credentials: [
      { label: "Gas Safe registered", detail: "Stated on the company's website, without a registration number. Ask for the engineer's Gas Safe ID before gas work starts." },
    ],
    summary: "Plumbright Southern is a plumbing and gas business based on Grange Road in Hedge End. Its website lists leak and burst pipe repairs, toilet repairs, bathroom installation, hot water cylinder replacement, emergency plumbing, boiler repair, servicing, replacement and installation, gas safety certificates, gas cooker installation, central heating, underfloor heating, radiators and power flushing, and says the business has 25 years of experience. It names Hedge End, Boorley Green, Botley, West End, Horton Heath, Curdridge, Fareham, Swanwick and Sarisbury Green among the areas covered.",
    sources: [
      { label: "Company website", href: "https://www.plumbrightsouthern.co.uk/" },
    ],
  },
  {
    slug: "mark-oliver-plumbing-and-heating",
    trade: "plumbers",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "Mark Oliver Plumbing & Heating",
    area: "hedge-end",
    address: "Botley, Southampton, SO30",
    phone: "07476 924619",
    website: "https://moliverplumbing.co.uk/",
    services: ["Oil boiler installation, servicing and repairs", "Emergency plumbing", "Hot water cylinders", "Central heating upgrades", "Air source heating", "Underfloor heating"],
    credentials: [
      { label: "Established 2002", detail: "Year stated by the business on its own website." },
      { label: "OFTEC registered", detail: "Stated on the company's website, without a registration number. Ask for the OFTEC number before oil work starts." },
      { label: "CIPHE member", detail: "The company's website says it is a member of the Chartered Institute of Plumbing and Heating Engineering." },
    ],
    summary: "Mark Oliver Plumbing & Heating is a Botley plumbing and heating business that says on its website it was established in 2002. It lists emergency and general plumbing, oil boiler installation, servicing and repairs, hot water cylinders, central heating upgrades, air source heating, solar water heating and underfloor heating, and says it is OFTEC registered and a CIPHE member. It does not mention gas work, so it suits oil-heated homes in particular. It covers Southampton, Hedge End, Botley, Eastleigh, Winchester, Fareham, Wickham and villages such as Upham, Swanmore and Bishop's Waltham, and has a separate emergency line, 07743 386540.",
    sources: [
      { label: "Company website", href: "https://moliverplumbing.co.uk/" },
    ],
  },
  {
    slug: "r-wilson-services-ltd",
    trade: "plumbers",
    builderSlug: "r-wilson-services-limited",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "R Wilson Services Ltd",
    area: "hedge-end",
    address: "Unit 1C Herald Industrial Estate, Herald Road, Hedge End, Southampton, SO30 2JW",
    phone: "023 8060 0960",
    website: "https://www.rwilsonservices.co.uk/",
    services: ["Boiler servicing", "Boiler installation", "Power flushing", "Plumbing", "Oil boilers"],
    credentials: [
      { label: "Gas Safe and OFTEC registered", detail: "Stated on the company's website, without registration numbers. Ask for the engineer's Gas Safe ID or OFTEC number before work starts." },
    ],
    summary: "R Wilson Services Ltd is a plumbing and heating business at Herald Industrial Estate in Hedge End. Its website lists boiler servicing, condensing boiler installation with a five-year parts and labour warranty, power flushing and plumbing, and says the firm is Gas Safe registered and OFTEC registered for oil boilers. A related business, R Wilson Bathrooms, fits bathrooms. It covers Southampton, Fareham, Gosport and the surrounding areas, and also publishes a mobile number, 07711 551792.",
    sources: [
      { label: "Company website", href: "https://www.rwilsonservices.co.uk/" },
    ],
  },
  {
    slug: "rgw-heating-and-plumbing",
    trade: "plumbers",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "RGW Heating & Plumbing",
    area: "eastleigh",
    address: "Bishopstoke, Eastleigh, SO50",
    phone: "07969 110679",
    website: "https://www.rgwplumbing.co.uk/",
    services: ["Boiler installation, servicing and repairs", "Central heating", "Power flushing", "Landlord gas safety certificates", "Radiators", "General plumbing"],
    credentials: [
      { label: "Gas Safe registered (503986)", detail: "Gas Safe number given on the company's website. Check it on the Gas Safe Register before gas work starts." },
      { label: "Trading since 2009", detail: "Year stated by the business on its own website." },
    ],
    summary: "RGW Heating & Plumbing is a Bishopstoke, Eastleigh business that says on its website it has traded since 2009. It lists boiler installation, servicing and repairs, central heating, power flushing, landlord gas safety certificates, radiators and general plumbing, and gives Gas Safe number 503986. It covers Eastleigh, Hedge End, Winchester, Southampton and Romsey, including Botley, Fair Oak, Bishop's Waltham, Bursledon, West End, Chandler's Ford, Horton Heath and Upham.",
    sources: [
      { label: "Company website", href: "https://www.rgwplumbing.co.uk/areas/hedge-end" },
    ],
  },
  {
    slug: "raz-heating-ltd",
    trade: "plumbers",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "Raz Heating Ltd",
    area: "totton",
    address: "Totton, Southampton, SO40",
    phone: "07856 408269",
    website: "https://razheating.co.uk/",
    services: ["Boiler breakdowns and installation", "Radiator replacement", "Heating system installation", "Boiler and gas appliance servicing", "Landlord certificates (CP12)", "Power flushing", "24-hour emergency call-out"],
    credentials: [
      { label: "Gas Safe registered (656855)", detail: "Gas Safe number given on the company's website. Check it on the Gas Safe Register before gas work starts." },
    ],
    summary: "Raz Heating Ltd is a Totton gas and heating business. Its website lists boiler breakdowns and installation, radiator replacement, full heating system installation, annual servicing of boilers, unvented cylinders, gas fires and hobs, landlord gas safety certificates, repairs, power flushing and a 24-hour emergency call-out. It gives Gas Safe number 656855, says the owner worked for more than 15 years as a British Gas engineer, and covers Southampton, Totton, Ashurst, Lyndhurst, Brockenhurst, Lymington, New Milton and the wider New Forest.",
    sources: [
      { label: "Company website", href: "https://razheating.co.uk/" },
    ],
  },
  {
    slug: "flexible-heating-services-ltd",
    trade: "plumbers",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "Flexible Heating Services Ltd",
    area: "totton",
    address: "Totton, Southampton, SO40",
    phone: "023 8122 1991",
    website: "https://www.flexibleheating.co.uk/",
    services: ["Boiler installation, repair and servicing", "Radiators and power flushing", "Hot water cylinders", "Water softeners and filter taps", "Underfloor heating", "Air conditioning", "General plumbing"],
    credentials: [
      { label: "Gas Safe registered (626696)", detail: "Gas Safe number given on the company's website. Check it on the Gas Safe Register before gas work starts." },
      { label: "Established 2018", detail: "Year stated by the business on its own website, which gives company number 11638750." },
      { label: "Buy with Confidence member", detail: "The company's website says it is approved under the Buy with Confidence trading standards scheme." },
    ],
    summary: "Flexible Heating Services Ltd (company 11638750) is a Totton heating and plumbing business that says on its website it was set up in 2018 by two engineers who have worked in heating since 2006. It lists boiler installation, breakdowns, repairs and servicing, radiators, power flushing, hot water cylinders, water softeners and filter taps, general plumbing, underfloor heating, air conditioning and boiler care plans. It gives Gas Safe number 626696 and F-Gas number REF1025167, and covers Southampton, Totton, Marchwood, Eling, Ashurst, Hythe, Dibden Purlieu, Holbury, Chandler's Ford, Romsey, Winchester and the New Forest.",
    sources: [
      { label: "Company website", href: "https://www.flexibleheating.co.uk/" },
    ],
  },
  {
    slug: "mgl-heating-and-plumbing",
    trade: "plumbers",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "MGL Heating & Plumbing",
    area: "totton",
    address: "Marchwood, Southampton, SO40",
    phone: "07702 367399",
    website: "https://mglheating.co.uk/",
    services: ["Boiler installation, servicing and repairs", "Central heating and power flushing", "Heating health checks", "Air conditioning", "Landlord gas safety checks", "Plumbing repairs"],
    credentials: [
      { label: "Gas Safe registered (218094)", detail: "Gas Safe number given on the company's website. Check it on the Gas Safe Register before gas work starts." },
      { label: "F-Gas qualified", detail: "The company's website says its engineer is Refcom F-Gas qualified for air conditioning work." },
    ],
    summary: "MGL Heating & Plumbing is the trading name of Matt Gasnier Ltd, a heating, plumbing and air conditioning business based in Marchwood, near Totton. Its website lists boiler installation, servicing and repairs, central heating installation and repairs, power flushing, heating health checks, landlord gas safety checks, plumbing repairs and air conditioning installation and servicing. It gives Gas Safe number 218094 and says the engineer has more than 20 years of experience and is Refcom F-Gas qualified.",
    sources: [
      { label: "Company website", href: "https://mglheating.co.uk/" },
      { label: "Company website: contact page", href: "https://mglheating.co.uk/contact-us" },
    ],
  },
  // Electricians (third pass)
  {
    slug: "evr-electrical-ventilation-renewables",
    trade: "electricians",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "E V R (Electrical Ventilation Renewables)",
    area: "romsey",
    address: "Unit 9, Shorts Farm, Scallows Lane, Romsey, SO51 6DX",
    phone: "023 8212 6444",
    website: "https://www.evrltd.co.uk/",
    services: ["Electrical installations and repairs", "Rewiring and fuse boards", "Electrical testing and landlord certificates", "EV charging points", "Solar panels and battery storage", "Ventilation systems"],
    credentials: [
      { label: "Which? Trusted Trader", detail: "Listed as endorsed by Which? Trusted Traders when this profile was researched." },
      { label: "MCS certified", detail: "Its Which? listing says the business has been MCS certified for more than 14 years." },
    ],
    summary: "E V R, the trading name of Electrical Ventilation Renewables Ltd, is based at Shorts Farm on Scallows Lane, near Romsey. Its Which? Trusted Traders listing covers electrical installations, repairs, rewiring, fuse boards, electric showers, outdoor wiring, electrical testing and landlord safety certificates, plus EV charging points, solar panels, battery storage and ventilation systems. It says the team has more than 20 years of experience and has been MCS certified for over 14 years, and names Hampshire, Southampton and SO40 among the areas covered. Ask which competent person scheme covers its electrical work.",
    sources: [
      { label: "Which? Trusted Traders listing", href: "https://trustedtraders.which.co.uk/businesses/electrical-ventilation-renewables-ltd-t-a-e-v-r/" },
    ],
  },
  {
    slug: "russell-services",
    trade: "electricians",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "Russell Services",
    area: "romsey",
    address: "Romsey, Hampshire",
    phone: "01794 341883",
    website: "https://russellservices.co.uk/",
    services: ["Domestic electrical work", "Rewiring", "Socket replacement", "Distribution board changes", "Electrical design and installation", "Commercial and industrial work"],
    credentials: [
      { label: "NICEIC Approved Contractor", detail: "Stated on the company's website, which also says it is Part P registered. Check it on the NICEIC or Electrical Competent Person register." },
      { label: "Established 1989", detail: "Year stated by the business on its own website." },
    ],
    summary: "Russell Services is a Romsey electrical contractor that says on its website it was established in 1989. It takes on domestic, commercial and industrial work, from replacing a socket to complete rewires, mains distribution changes and full electrical design and installation, and says it is an NICEIC Approved Contractor and Part P registered. It covers Hampshire, the New Forest, Winchester, Dorset and Wiltshire. No street address was published in the sources we found.",
    sources: [
      { label: "Company website", href: "https://russellservices.co.uk/" },
    ],
  },
  {
    slug: "bhm-electrical-services-ltd",
    trade: "electricians",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "BHM Electrical Services Ltd",
    area: "romsey",
    address: "Unit 12 Westlink, Belbins Business Park, Cupernham Lane, Romsey, SO51 7JF",
    phone: "01794 523363",
    website: "https://www.bhmelectrical.co.uk/",
    services: ["Electrical installation and maintenance", "Inspection, testing and EICRs", "Fault finding", "EV charger installation", "Emergency lighting and PAT testing", "24/7 call-outs"],
    credentials: [
      { label: "NICEIC approved contractor", detail: "Stated on the company's website, which also names ECA membership, Constructionline and SafeContractor. Check it on the NICEIC or Electrical Competent Person register." },
    ],
    summary: "BHM Electrical Services Ltd is an electrical contractor at Belbins Business Park on Cupernham Lane, Romsey. Its website lists electrical installation and planned maintenance, inspection and testing, EICR reports, fault finding, EV charger installation, emergency lighting, PAT testing, generators and UPS, energy-efficient lighting and controls, design and build projects and 24/7 call-outs. It says the company has operated for more than 35 years, is an NICEIC approved contractor and an ECA member, and covers Romsey, Southampton and Hampshire.",
    sources: [
      { label: "Company website", href: "https://www.bhmelectrical.co.uk/electrical-maintenance-romsey/" },
    ],
  },
  {
    slug: "wtf-electrical-services-ltd",
    trade: "electricians",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "WTF Electrical Services Ltd",
    area: "new-forest",
    address: "Dibden Purlieu, Southampton, SO45",
    phone: "023 8030 8683",
    website: "https://wtfelectrical.com/",
    services: ["Electrical installations and repairs", "Rewiring and fuse boards", "Electrical testing and EICRs", "Landlord safety certificates", "Electric showers", "Outdoor lighting and CCTV"],
    credentials: [
      { label: "Which? Trusted Trader", detail: "Listed as endorsed by Which? Trusted Traders when this profile was researched." },
      { label: "NICEIC approved contractor", detail: "Stated on its Which? Trusted Traders listing, which also says it is TrustMark accredited. Check it on the NICEIC or Electrical Competent Person register." },
    ],
    summary: "WTF Electrical Services Ltd is a family electrical business in Dibden Purlieu, on the New Forest Waterside, that its Which? Trusted Traders listing says was founded in 2021. The listing covers electrical installations, repairs, rewiring, fuse boards, electric showers, electrical testing and EICRs, landlord safety certificates, outdoor wiring and lighting, CCTV, PAT testing, emergency lighting and emergency call-outs, and says it is NICEIC approved and TrustMark accredited. It covers Southampton, the New Forest, Lymington and the SO16, SO30 to SO32, SO40, SO45 and SO50 to SO53 postcodes.",
    sources: [
      { label: "Which? Trusted Traders listing", href: "https://trustedtraders.which.co.uk/businesses/wtf-electrical-services-ltd/" },
    ],
  },
  {
    slug: "renew-electrical",
    trade: "electricians",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "Renew Electrical",
    area: "new-forest",
    address: "Sway, Lymington, SO41",
    phone: "07840 862750",
    website: "https://renew-electrical.co.uk/",
    services: ["EV charger installation", "Consumer unit upgrades", "House rewires", "Lighting and sockets", "EICR testing", "Solar and battery integration", "Holiday let electrical care"],
    credentials: [
      { label: "NICEIC Domestic Installer (D609987)", detail: "Registration number given on the company's website. Check it on the NICEIC or Electrical Competent Person register." },
    ],
    summary: "Renew Electrical is an electrician based in Sway, near Lymington. Its website lists EV charger installation, consumer unit upgrades, house rewires, indoor and outdoor lighting, sockets, underfloor heating, solar and battery integration, EICR testing, door entry and access control, commercial fit-outs and a monthly care plan for holiday lets. It gives NICEIC Registered Domestic Installer number D609987 and covers Sway, Lymington, Brockenhurst, Lyndhurst, New Milton, Milford on Sea, Beaulieu, Southampton and nearby Dorset.",
    sources: [
      { label: "Company website", href: "https://renew-electrical.co.uk/" },
    ],
  },
  {
    slug: "charlton-electrical-contractors-ltd",
    trade: "electricians",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "Charlton Electrical Contractors Ltd",
    area: "new-forest",
    address: "Ringwood, Hampshire",
    phone: "01425 480291",
    website: "https://charlton-electrical.co.uk/",
    services: ["Domestic electrical work", "Commercial electrical work", "Industrial electrical work", "Construction projects", "Electrical testing"],
    credentials: [
      { label: "NICEIC approved", detail: "Stated on the company's website. Check it on the NICEIC or Electrical Competent Person register." },
    ],
    summary: "Charlton Electrical Contractors Ltd is an electrical contractor based in Ringwood, on the western edge of the New Forest. Its website lists domestic, commercial, industrial and construction electrical work and electrical testing, says the company has more than 40 years of experience and is an NICEIC approved member, and names Hampshire, Dorset and Wiltshire as its main areas. No street address was published in the sources we found.",
    sources: [
      { label: "Company website", href: "https://charlton-electrical.co.uk/" },
    ],
  },
  {
    slug: "rj-clarke-electrical",
    trade: "electricians",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "R.J. Clarke Electrical",
    area: "new-forest",
    address: "Ringwood, BH24",
    phone: "07736 110576",
    website: "https://rjclarkeelectrical.com/",
    services: ["EICR reports", "Landlord EICRs", "Fault finding", "Consumer unit upgrades", "Electrical installations", "Commercial inspection and testing"],
    credentials: [
      { label: "NICEIC Approved Contractor", detail: "Stated on the company's website. Check it on the NICEIC or Electrical Competent Person register." },
      { label: "Established 2012", detail: "Year stated by the business on its own website." },
    ],
    summary: "R.J. Clarke Electrical is a Ringwood electrician that says on its website it was established in 2012. It lists EICR reports for homeowners and landlords, fault finding and diagnostics, consumer unit upgrades, electrical installations and commercial and industrial inspection and testing, and says it is an NICEIC Approved Contractor with City & Guilds 2391 inspection and testing qualifications. It covers Ringwood, Lymington, Lyndhurst, Brockenhurst, Fordingbridge, New Milton and the wider New Forest, plus Christchurch, Bournemouth and Ferndown.",
    sources: [
      { label: "Company website", href: "https://rjclarkeelectrical.com/" },
    ],
  },
  // Painters and decorators (third pass)
  {
    slug: "jdc-painting-and-property-services",
    trade: "painters-and-decorators",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "JDC Painting & Property Services",
    area: "southampton",
    address: "Clarendon Road, Southampton, SO16",
    phone: "07493 200992",
    website: "https://www.jdcpainters.co.uk/",
    services: ["Domestic painting and decorating", "Exterior painting", "Commercial painting", "House renovations"],
    credentials: [
      { label: "City and Guilds qualified", detail: "The company's website says its team holds City and Guilds Level 1 and 2 painting and decorating qualifications." },
    ],
    summary: "JDC Painting & Property Services is a decorating business on Clarendon Road in Southampton (SO16). Its website lists domestic painting and decorating, exterior painting, commercial painting and house renovations, says the team has more than 20 years of experience and holds City and Guilds painting and decorating qualifications, and names Southampton, Winchester, Lyndhurst, Lymington, Brockenhurst and the New Forest among the areas covered.",
    sources: [
      { label: "Company website", href: "https://www.jdcpainters.co.uk/" },
    ],
  },
  {
    slug: "dectech-decorating-ltd",
    trade: "painters-and-decorators",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "DecTech Decorating Ltd",
    area: "southampton",
    address: "Southampton",
    phone: "01489 601264",
    website: "https://www.dectech-decorating.co.uk/",
    services: ["Interior and exterior painting", "Wallpapering", "Floor painting", "Feature walls", "Airless spraying", "Commercial decorating"],
    credentials: [
      { label: "CHAS accredited", detail: "The company's website says it holds CHAS painting contractor certification and its staff hold CSCS cards." },
    ],
    summary: "DecTech Decorating Ltd is a family-run decorating company based in Southampton. Its website lists interior and exterior painting, wallpapering, floor painting, feature walls, re-painting, airless spraying, commercial decorating and work for local authorities, and says it holds CHAS and CSCS certification. It covers Southampton, Portsmouth, Winchester and the rest of Hampshire, and also publishes a mobile number, 07973 849992. No street address was published in the sources we found.",
    sources: [
      { label: "Company website", href: "https://www.dectech-decorating.co.uk/" },
    ],
  },
  {
    slug: "perfectprep-decorating-service",
    trade: "painters-and-decorators",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "PerfectPrep Decorating Service",
    area: "southampton",
    address: "Southampton",
    phone: "07415 089587",
    website: "https://www.perfectprepdecorating.co.uk/",
    services: ["Interior painting", "Exterior painting", "Wallpapering", "Spray painting", "Woodwork"],
    credentials: [],
    summary: "PerfectPrep Decorating Service is a Southampton decorating business. Its website lists interior and exterior painting, decorating, spraying and wallpapering of walls, ceilings and woodwork, from full home or office makeovers to smaller jobs, for homes and businesses. It covers about 15 miles around Southampton, naming Shirley, Freemantle, Woolston, Sholing, Bitterne, Bassett, Eastleigh, Chandler's Ford, Fair Oak, West End, Hedge End, Romsey and Totton. No street address was published in the sources we found.",
    sources: [
      { label: "Company website", href: "https://www.perfectprepdecorating.co.uk/" },
    ],
  },
  // Landscapers (third pass)
  {
    slug: "beaulieu-landscapes-design-ltd",
    trade: "landscapers",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "Beaulieu Landscapes Design Ltd",
    area: "southampton",
    address: "Mountbatten House, Grosvenor Square, Southampton, SO15 2JU",
    phone: "023 8168 4382",
    website: "https://www.beaulieulandscapes.co.uk/",
    services: ["Garden design", "Patios and paths", "Planting and turfing", "Decking and pergolas", "Ponds", "Garden maintenance"],
    credentials: [],
    summary: "Beaulieu Landscapes Design Ltd (company 12500455) gives its address as Mountbatten House on Grosvenor Square, Southampton. Its website lists garden design, hard landscaping such as patios, paths and structural features, soft landscaping including planting and turfing, decking, pergolas, ponds and garden maintenance plans, and says the team has 40 years of experience. It covers Southampton, Totton, Romsey, Hythe and the Waterside, Beaulieu, Lyndhurst, Brockenhurst, Lymington, New Milton and Ringwood.",
    sources: [
      { label: "Company website", href: "https://www.beaulieulandscapes.co.uk/" },
    ],
  },
  {
    slug: "southampton-homes-ltd",
    trade: "landscapers",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "Southampton Homes Ltd",
    area: "southampton",
    address: "Wimpson Lane, Southampton, SO16",
    phone: "023 8155 0155",
    website: "https://southamptonhomes.co.uk/",
    services: ["Garden design", "Patios", "Driveways", "Decking", "Fencing", "Landscape gardening"],
    credentials: [],
    summary: "Southampton Homes Ltd is a family-run landscaping business on Wimpson Lane in Southampton (SO16). Its website lists bespoke garden design, a virtual garden design service, patios, driveways, landscape gardening, decking and fencing, and covers Southampton and the New Forest areas of Hampshire. Its website shows 023 8155 0155, but its call link dials 023 8155 0183, so try the other if one does not connect.",
    sources: [
      { label: "Company website", href: "https://southamptonhomes.co.uk/" },
    ],
  },
  {
    slug: "shaping-landscapes-ltd",
    trade: "landscapers",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "Shaping Landscapes Ltd",
    area: "southampton",
    address: "Southampton",
    phone: "07889 639182",
    website: "https://shapinglandscapesltd.co.uk/",
    services: ["Patios and paving", "Driveways", "Fencing", "Decking", "Garden and retaining walls", "Ponds"],
    credentials: [],
    summary: "Shaping Landscapes Ltd describes itself on its website as a Southampton landscaper. It lists patios and paving, block paving, resin and shingle driveways, fencing, decking, garden and retaining walls, garden transformations and pond work, and gives opening hours of 7am to 6pm, Monday to Saturday. No street address was published in the sources we found, so confirm that it covers your address when you call.",
    sources: [
      { label: "Company website", href: "https://shapinglandscapesltd.co.uk/" },
    ],
  },
  {
    slug: "tm-landscapes-and-construction-ltd",
    trade: "landscapers",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "TM Landscapes & Construction Ltd",
    area: "hedge-end",
    address: "Hedge End, Southampton, SO30",
    phone: "023 8144 9950",
    website: "https://tmconstruct.co.uk/",
    services: ["Garden design", "Patios and paving", "Driveways", "Decking", "Fencing", "Planting and garden lighting"],
    credentials: [
      { label: "APL and BALI member", detail: "The company's website says it is a member of the Association of Professional Landscapers and the British Association of Landscape Industries. Check current membership with each body." },
    ],
    summary: "TM Landscapes & Construction Ltd (company 13080991) is a landscaping company in Hedge End. Its website lists garden design, landscaping, paving, driveways, patios, decking, fencing, planting and garden lighting, says the team has more than 30 years of experience and that it is a member of the Association of Professional Landscapers and BALI, and has pages for Southampton, Winchester, Eastleigh, Fareham, Romsey and Chandler's Ford.",
    sources: [
      { label: "Company website", href: "https://tmconstruct.co.uk/about/" },
    ],
  },
  {
    slug: "alex-webster-landscapes",
    trade: "landscapers",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "Alex Webster Landscapes",
    area: "romsey",
    address: "Mainstone House, Romsey, SO51 6BA",
    phone: "07368 646496",
    website: "https://www.alexwebsterlandscapes.co.uk/",
    services: ["Landscaping", "Block paving", "Patios", "Fencing", "Resin driveways", "Garden design"],
    credentials: [],
    summary: "Alex Webster Landscapes gives its address as Mainstone House, Romsey. Its website lists landscaping, block paving, patios, fencing, resin driveways and garden design, says the business has 25 years of experience, and covers Romsey, Southampton, Eastleigh, Chandler's Ford, Winchester and the rest of the local area.",
    sources: [
      { label: "Company website", href: "https://www.alexwebsterlandscapes.co.uk/" },
    ],
  },
  // Tree surgeons (third pass)
  {
    slug: "langley-arboriculture-ltd",
    trade: "tree-surgeons",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "Langley Arboriculture Ltd",
    area: "romsey",
    address: "Unit 3 Shelley Farm, Shelley Lane, Ower, Romsey, SO51 6AS",
    phone: "0800 038 5434",
    website: "https://langleyarb.com/",
    services: ["Tree surgery", "Emergency tree work", "Stump grinding and site clearance", "Tree surveys and health reports", "Woodland management", "Utility arboriculture"],
    credentials: [
      { label: "ARB Approved Contractor", detail: "The company's website says it has been an Arboricultural Association approved contractor since 2016. Check it in the Arboricultural Association directory." },
      { label: "Established 2009", detail: "Year stated by the business on its own website." },
      { label: "TrustMark registered", detail: "Stated on the company's website." },
    ],
    summary: "Langley Arboriculture Ltd, also known as Langley Arb, has an office at Shelley Farm in Ower, near Romsey, and says on its website it was founded in 2009. It lists tree surgery, emergency tree work, stump grinding and site clearance, tree health reports, consultancy and surveys, woodland management, utility arboriculture and training. It says it has been an ARB Approved Contractor since 2016 and names TrustMark, NPTC and ISO 9001 among its accreditations. It covers Southampton, the New Forest and the rest of Hampshire, and works across much of southern England.",
    sources: [
      { label: "Company website", href: "https://langleyarb.com/about-us/" },
    ],
  },
  {
    slug: "climbers-way-tree-care-ltd",
    trade: "tree-surgeons",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "Climbers Way Tree Care Ltd",
    area: "southampton",
    address: "Southampton",
    phone: "023 8036 1062",
    website: "https://climberswaytreecare.co.uk/",
    services: ["Residential tree surgery", "Commercial tree work", "Tree surveys", "Arboricultural consultancy"],
    credentials: [
      { label: "ARB Approved Contractor", detail: "Stated on the company's website. Check it in the Arboricultural Association directory." },
      { label: "Fareham council framework contractor", detail: "Named by Fareham Borough Council as one of the tree surgeons on its Tree Maintenance Framework." },
    ],
    summary: "Climbers Way Tree Care Ltd (company 09154379) is a Southampton tree surgery company. Its website lists residential and commercial tree work, tree surveying and arboricultural consultancy, says it is an Arboricultural Association ARB Approved Contractor with ISO 9001 certification, and describes projects across Hampshire, including Winchester and Portsmouth. Fareham Borough Council names it among the tree surgeons it uses under its Tree Maintenance Framework. No street address was published in the sources we found.",
    sources: [
      { label: "Company website", href: "https://climberswaytreecare.co.uk/" },
      { label: "Fareham Borough Council: choosing your arborist", href: "https://www.fareham.gov.uk/planning/trees/arborist.aspx" },
    ],
  },
  {
    slug: "hrg-tree-surgeons-ltd",
    trade: "tree-surgeons",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "HRG Tree Surgeons Ltd",
    area: "southampton",
    address: "Mountbatten House, Grosvenor Square, Southampton, SO15 2JU",
    phone: "023 8244 0473",
    website: "https://www.hrgtreesurgeons.co.uk/",
    services: ["Tree pruning", "Tree felling", "Tree surveys (BS 5837)", "Stump removal", "Woodland and vegetation clearance", "Tree planting"],
    credentials: [
      { label: "ARB Approved Contractor", detail: "Stated on the company's website, which also says it is TrustMark registered. Check it in the Arboricultural Association directory." },
      { label: "Fareham council framework contractor", detail: "Named by Fareham Borough Council as one of the tree surgeons on its Tree Maintenance Framework." },
    ],
    summary: "HRG Tree Surgeons Ltd gives its address as Mountbatten House on Grosvenor Square, Southampton, and says on its website it has worked in Eastleigh borough since 2008. It lists tree pruning, felling, BS 5837 tree surveys, woodland and vegetation clearance, tree planting and maintenance and stump removal, and says it is an ARB Approved Contractor, TrustMark registered and CHAS accredited, with NPTC-qualified arborists. It covers Eastleigh, Chandler's Ford, Hedge End, Southampton, Winchester, Romsey, Totton, Fareham, Hythe and the New Forest, and is on Fareham Borough Council's tree contractor framework.",
    sources: [
      { label: "Company website", href: "https://www.hrgtreesurgeons.co.uk/tree-surgeon-eastleigh" },
      { label: "Fareham Borough Council: choosing your arborist", href: "https://www.fareham.gov.uk/planning/trees/arborist.aspx" },
    ],
  },
  {
    slug: "titchfield-tree-services-ltd",
    trade: "tree-surgeons",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "Titchfield Tree Services Ltd",
    area: "fareham",
    address: "Burridge, Southampton, SO31",
    phone: "01489 571103",
    website: "",
    services: ["Tree surgery", "Crown reduction", "Tree pruning", "Tree felling"],
    credentials: [
      { label: "Fareham council framework contractor", detail: "Named by Fareham Borough Council as one of the tree surgeons on its Tree Maintenance Framework." },
      { label: "Incorporated 2014", detail: "Titchfield Tree Services Limited (company 09011233) was incorporated on 25 April 2014 and recorded as active, according to Companies House." },
    ],
    summary: "Titchfield Tree Services Ltd (company 09011233) has its registered office on Botley Road in Burridge, in Fareham borough, according to Companies House, which records it as active since 2014. Fareham Borough Council names it among the tree surgeons it uses under its Tree Maintenance Framework and gives the phone number 01489 571103. Its public trade listings describe tree surgery, crown reduction, pruning and felling. No website was found, so ask for a written quote and proof of insurance before work starts.",
    sources: [
      { label: "Fareham Borough Council: choosing your arborist", href: "https://www.fareham.gov.uk/planning/trees/arborist.aspx" },
      { label: "Companies House record", href: "https://find-and-update.company-information.service.gov.uk/company/09011233" },
      { label: "Checkatrade profile", href: "https://www.checkatrade.com/trades/TitchfieldTreeServices" },
    ],
  },
  // Roofers, kitchen fitters, bathroom fitters and fencing (fourth pass, 11 December 2026)
  {
    slug: "the-roofing-division-ltd",
    trade: "roofers",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "The Roofing Division Ltd",
    area: "southampton",
    address: "Unit 20, Longbridge Industrial Park, Floating Bridge Road, Southampton, SO14 3FL",
    phone: "023 8046 3778",
    website: "https://www.theroofingdivision.com/",
    services: ["Flat, GRP and EPDM rubber roofing", "Roof repairs and emergency roofing", "Chimneys and lead work", "Guttering, fascias and soffits", "Roof lights and skylights", "Conservatory roof conversions"],
    credentials: [
      { label: "Which? Trusted Trader", detail: "Listed as endorsed by Which? Trusted Traders when this profile was researched." },
      { label: "FMB listed", detail: "Has a profile in the Federation of Master Builders directory. Check current membership on the FMB website." },
    ],
    summary: "The Roofing Division Ltd is a roofing contractor at Longbridge Industrial Park on Floating Bridge Road, near Ocean Village in Southampton. Its Which? Trusted Traders listing covers chimneys, cladding, conservatory roof conversions, emergency roofing, flat, GRP and EPDM rubber roofing, guttering, fascias and soffits, lead work, roof lights and repointing, alongside building work such as extensions, porches and garage conversions. It also has a Federation of Master Builders profile, and publishes a mobile number, 07720 709049.",
    sources: [
      { label: "Which? Trusted Traders listing", href: "https://trustedtraders.which.co.uk/businesses/the-roofing-division-ltd/" },
      { label: "FMB profile", href: "https://www.fmb.org.uk/builder/the-roofing-division-limited.html" },
    ],
  },
  {
    slug: "j-woods-guttering-and-property-repairs",
    trade: "roofers",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "J Wood's Guttering & Property Repairs",
    area: "hedge-end",
    address: "Hedge End, Southampton, SO30",
    phone: "01489 782851",
    website: "https://www.jwoodsguttering.co.uk/",
    services: ["Guttering, fascias and soffits", "Cast iron guttering", "Emergency roof repairs", "EPDM rubber roofing", "Chimney repointing and lead work", "Masonry painting"],
    credentials: [
      { label: "Established 2001", detail: "Year given on its Which? Trusted Traders listing." },
      { label: "Which? Trusted Trader", detail: "Listed as endorsed by Which? Trusted Traders when this profile was researched." },
    ],
    summary: "J Wood's Guttering & Property Repairs is a Hedge End business that its Which? Trusted Traders listing says was formed in 2001. The listing covers guttering, fascias and soffits including cast iron guttering, emergency roof repairs, EPDM rubber roofing, chimneys, chimney repointing, lead work, masonry painting and general property maintenance, across SO30, Southampton and the SO21, SO31, SO32, SO40 and SO50 to SO53 postcodes. It also publishes a mobile number, 07890 389858.",
    sources: [
      { label: "Which? Trusted Traders listing", href: "https://trustedtraders.which.co.uk/businesses/j-wood-s-guttering-property-repairs/" },
    ],
  },
  {
    slug: "pristine-property-maintenance-ltd",
    trade: "roofers",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "Pristine Property Maintenance Ltd",
    area: "eastleigh",
    address: "Bursledon, Southampton, SO31",
    phone: "07958 347101",
    website: "",
    services: ["Flat roofing", "Chimneys", "Guttering, fascias and soffits", "Roof lights", "Tiled conservatory roofs", "Emergency roofing"],
    credentials: [
      { label: "Which? Trusted Trader", detail: "Listed as endorsed by Which? Trusted Traders when this profile was researched." },
    ],
    summary: "Pristine Property Maintenance Ltd is based in Bursledon, in Eastleigh borough, according to its Which? Trusted Traders listing. The listing covers chimneys, cladding, flat roofing, guttering, fascias and soffits, roof lights and skylights, tiled conservatory roofs and emergency roofing, plus exterior decorating and general property maintenance, across Hampshire. No website was found, so ask for a written quote and proof of insurance before work starts.",
    sources: [
      { label: "Which? Trusted Traders listing", href: "https://trustedtraders.which.co.uk/businesses/pristine-property-maintenance-ltd/" },
    ],
  },
  {
    slug: "harris-roofing-limited",
    trade: "roofers",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "Harris Roofing Limited",
    area: "totton",
    address: "Brookfield, Beechwood Road, Bartley, Southampton, SO40 2LP",
    phone: "023 8029 3232",
    website: "https://www.harrisroofinglimited.co.uk/",
    services: ["Re-roofing and repairs", "Heritage and listed building roofs", "Clay tiles and natural slate", "Lead work", "Flat roofing", "Chimney rebuilds"],
    credentials: [
      { label: "NFRC member", detail: "The company's website says it has been a member of the National Federation of Roofing Contractors since 2012. Check it on the NFRC website." },
      { label: "Established 1986", detail: "Year stated by the business on its own website." },
    ],
    summary: "Harris Roofing Limited, formerly Harris Whitehorn Roofing, is based in Bartley, near Totton (SO40), and says on its website it was established in 1986. It lists new build roofing, re-roofing and repairs, work on conservation, heritage, listed and period buildings, hand-made and machine-made clay tiles, natural slate, lead work, felt and single-ply flat roofing, chimney rebuilds and emergency and insurance work, and says it has been an NFRC member since 2012. It works throughout the New Forest, including Ashurst, Lyndhurst, Brockenhurst, Lymington and Cadnam, and has an on-site number, 07801 930610.",
    sources: [
      { label: "Company website", href: "https://www.harrisroofinglimited.co.uk/" },
    ],
  },
  {
    slug: "evermore-kitchens-ltd",
    trade: "kitchen-fitters",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "Evermore Kitchens Ltd",
    area: "southampton",
    address: "Southampton, SO16",
    phone: "023 8155 0320",
    website: "https://www.evermorekitchens.co.uk/",
    services: ["Kitchen design", "Kitchen installation", "Kitchen refurbishment", "Granite and other worktops", "Kitchen tiling"],
    credentials: [
      { label: "Which? Trusted Trader", detail: "Listed as endorsed by Which? Trusted Traders when this profile was researched." },
    ],
    summary: "Evermore Kitchens Ltd is a Southampton kitchen company in the SO16 postcode, according to its Which? Trusted Traders listing. The listing covers kitchen design, installation and refurbishment, granite and other worktops and kitchen tiling, and names Southampton, Totton, Marchwood, Hythe, Romsey, North Baddesley, Eastleigh, Hedge End, Winchester, Bishop's Waltham, Whiteley, Fareham and the New Forest among the areas covered.",
    sources: [
      { label: "Which? Trusted Traders listing", href: "https://trustedtraders.which.co.uk/businesses/evermore-kitchens-ltd/" },
    ],
  },
  {
    slug: "solent-kitchen-design-ltd",
    trade: "kitchen-fitters",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "Solent Kitchen Design Ltd",
    area: "southampton",
    address: "110 Macnaghten Road, Bitterne, Southampton, SO18 1GH",
    phone: "023 8022 6000",
    website: "https://solent-kitchen-design.co.uk/",
    services: ["Kitchen design and installation", "Bathroom and wet room design and installation", "Bespoke furniture", "Tiling and splashbacks", "Accessible bathrooms"],
    credentials: [
      { label: "Companies House number 01312165", detail: "Company number given on the company's website." },
    ],
    summary: "Solent Kitchen Design Ltd (company 01312165) has a kitchen and bathroom showroom on Macnaghten Road in Bitterne, Southampton. Its website says it has fitted kitchens for about 50 years, and lists kitchen design and installation, bathroom and wet room design, full bathroom installation by an in-house fitting team, bespoke furniture, tiling and splashbacks and accessible bathrooms. It covers Southampton, Hedge End, Chandler's Ford, Winchester, Locks Heath, Fareham, Lymington and the New Forest.",
    sources: [
      { label: "Company website", href: "https://solent-kitchen-design.co.uk/bathrooms-southampton-fitted-bedrooms-southampton/bathrooms-southampton/" },
    ],
  },
  {
    slug: "mark-lloyd-carpentry",
    trade: "kitchen-fitters",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "Mark Lloyd Carpentry & Associated Works",
    area: "southampton",
    address: "Southampton, SO18",
    phone: "07970 649742",
    website: "https://www.marklloydcarpentry.co.uk/",
    services: ["Kitchen fitting", "Worktop replacement", "Staircases", "Internal doors", "Carpentry", "Disabled adaptations"],
    credentials: [],
    summary: "Mark Lloyd Carpentry & Associated Works is a Southampton carpenter in SO18. Its website lists kitchen fitting and worktop replacement alongside staircase repairs and oak cladding, fitted internal doors, general carpentry and disabled adaptations, says the business has operated for more than 30 years, and covers Southampton, Winchester, Romsey and Eastleigh. It also publishes a landline, 023 8055 2763.",
    sources: [
      { label: "Company website", href: "https://www.marklloydcarpentry.co.uk/services/kitchen-fitting-southampton/" },
    ],
  },
  {
    slug: "mint-kitchens-and-bathrooms-ltd",
    trade: "kitchen-fitters",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "Mint Kitchens and Bathrooms Ltd",
    area: "eastleigh",
    address: "Chandler's Ford, Eastleigh, SO53",
    phone: "07974 662726",
    website: "https://mintkitchensandbathrooms.co.uk/",
    services: ["Kitchen fitting", "Bathroom fitting", "Carpentry"],
    credentials: [],
    summary: "Mint Kitchens and Bathrooms Ltd is based in Chandler's Ford, in Eastleigh borough. Its website lists kitchen fitting, bathroom fitting and carpentry, says the team has more than 25 years of qualified carpentry experience, and covers Eastleigh, Southampton, Winchester, Bishop's Waltham, Fareham and Portsmouth. No full street address was published in the sources we found.",
    sources: [
      { label: "Company website", href: "https://mintkitchensandbathrooms.co.uk/kitchen-fitters/" },
    ],
  },
  {
    slug: "simon-frampton-ltd",
    trade: "kitchen-fitters",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "Simon Frampton Ltd",
    area: "fareham",
    address: "Fareham, PO15",
    phone: "07838 236893",
    website: "https://www.simonframptonltd.co.uk/",
    services: ["Kitchen design and installation", "Kitchen refurbishment", "Bathrooms", "Extensions and conversions", "Double glazing and doors"],
    credentials: [
      { label: "Which? Trusted Trader", detail: "Listed as endorsed by Which? Trusted Traders when this profile was researched." },
    ],
    summary: "Simon Frampton Ltd is a Fareham building and kitchen business in the PO15 postcode, according to its Which? Trusted Traders listing. The listing covers kitchen design, installation and refurbishment, bathrooms, extensions, loft and garage conversions, conservatories, double glazing, bi-fold and composite doors, rubber roofs and landscaping, and names Fareham, Warsash, Sarisbury Green, Wickham, Bishop's Waltham, Gosport, Southampton and Portsmouth among the areas covered.",
    sources: [
      { label: "Which? Trusted Traders listing", href: "https://trustedtraders.which.co.uk/businesses/simon-frampton-ltd/" },
    ],
  },
  {
    slug: "imagine-home-improvements-ltd",
    trade: "bathroom-fitters",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "Imagine Home Improvements Ltd",
    area: "southampton",
    address: "Southampton, SO19",
    phone: "07570 150663",
    website: "https://www.imaginehomeimprovements.co.uk/",
    services: ["Bathroom design and installation", "Bathroom refurbishment and tiling", "Electric showers", "Plumbing", "Windows and doors", "Roofline and conservatory roofs"],
    credentials: [
      { label: "Which? Trusted Trader", detail: "Listed as endorsed by Which? Trusted Traders when this profile was researched." },
    ],
    summary: "Imagine Home Improvements Ltd is based in the SO19 area of Southampton, according to its Which? Trusted Traders listing, which says it was founded by two cousins with more than 40 years of combined experience. The listing covers bathroom design, installation, refurbishment and tiling, electric showers, plumbing, doors and windows, guttering, fascias and soffits, conservatory roof conversions and decking, and names Southampton, Hedge End, Eastleigh, Romsey, Fareham, Totton and Winchester among the areas covered.",
    sources: [
      { label: "Which? Trusted Traders listing", href: "https://trustedtraders.which.co.uk/businesses/imagine-home-improvements-ltd/" },
    ],
  },
  {
    slug: "sm-systems-plumbing-and-heating-ltd",
    trade: "bathroom-fitters",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "SM Systems Plumbing & Heating Ltd",
    area: "southampton",
    address: "Lordshill, Southampton, SO16",
    phone: "07850 127689",
    website: "https://smsystemsplumbing.co.uk/",
    services: ["Full bathroom installation", "General plumbing", "Central heating", "Boiler servicing", "Power flushing"],
    credentials: [
      { label: "Gas Safe registered", detail: "Stated on the company's website, without a registration number. Ask for the engineer's Gas Safe ID before gas work starts." },
    ],
    summary: "SM Systems Plumbing & Heating Ltd is a plumbing and heating business in Lordshill, Southampton. Its website describes full bathroom installations from start to finish, alongside general plumbing, central heating, boiler servicing and power flushing, says it is Gas Safe registered, and covers Southampton, Eastleigh, Winchester and Romsey.",
    sources: [
      { label: "Company website", href: "https://smsystemsplumbing.co.uk/bathroom-installations-southampton/" },
    ],
  },
  {
    slug: "southern-bathroom-installations-ltd",
    trade: "bathroom-fitters",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "Southern Bathroom Installations Ltd",
    area: "fareham",
    address: "Warsash, Southampton, SO31",
    phone: "07468 497504",
    website: "https://www.southernbathroominstallations.co.uk/",
    services: ["Bathroom design, supply and installation", "Cloakrooms", "Wet rooms", "Accessible bathrooms"],
    credentials: [
      { label: "Buy with Confidence member", detail: "The company's website says it is approved under the Buy with Confidence trading standards scheme." },
    ],
    summary: "Southern Bathroom Installations Ltd (company 15289324) is registered in Warsash, in Fareham borough. Its website lists the design, supply and installation of bathrooms, cloakrooms and wet rooms, including disabled-access bathrooms, says it is Buy with Confidence approved, and names Warsash, Locks Heath, Whiteley, Fareham, Gosport, Eastleigh and Winchester among the areas covered.",
    sources: [
      { label: "Company website", href: "https://www.southernbathroominstallations.co.uk/" },
    ],
  },
  {
    slug: "aqua-bathrooms-installations-ltd",
    trade: "bathroom-fitters",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "Aqua Bathrooms Installations Ltd",
    area: "fareham",
    address: "Locks Heath, Southampton, SO31",
    phone: "01489 579461",
    website: "https://aquabathrooms.com/",
    services: ["Bathroom design and installation", "Shower rooms and wet rooms", "Disabled adaptations", "Tiling and plumbing", "Electrical work", "Water softeners"],
    credentials: [
      { label: "Companies House number 4490857", detail: "Company number given on the company's website, with a registered office in Chandler's Ford." },
    ],
    summary: "Aqua Bathrooms Installations Ltd (company 4490857) says on its website that it is based in Locks Heath, with a registered office in Chandler's Ford. It lists bathroom, shower room, WC and wet room design and installation, special needs rooms and disabled adaptations, plumbing, tiling, carpentry, electrical work certified to NICEIC standards, water softeners, and building, plastering and decorating. It usually works within about 20 miles, naming Locks Heath, Warsash, Hamble, Bursledon, Hedge End, Whiteley, Fareham, Stubbington and Chandler's Ford.",
    sources: [
      { label: "Company website", href: "https://aquabathrooms.com/" },
    ],
  },
  {
    slug: "perimeter-fencing-and-gates-ltd",
    trade: "fencing-contractors",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "Perimeter Fencing and Gates Ltd",
    area: "southampton",
    address: "Unit 104 Solent Business Centre, 343 Millbrook Road West, Southampton, SO15 0HW",
    phone: "023 8155 0345",
    website: "https://perimeterfencingandgates.co.uk/",
    services: ["Garden and boundary fencing", "Security fencing", "Driveway and aluminium gates", "Electric gates and automation", "Gate servicing and repairs", "Barriers and access control"],
    credentials: [
      { label: "Gate Safe accredited installer (13368)", detail: "Accreditation number given on the company's website." },
      { label: "Established 2015", detail: "Year stated by the business on its own website." },
    ],
    summary: "Perimeter Fencing and Gates Ltd (company 16323525) has its registered office at the Solent Business Centre on Millbrook Road West, Southampton, and says it is based near Romsey and Totton. Its website lists garden, boundary and security fencing, bespoke and aluminium driveway gates, electric gates and automation, gate servicing and repairs, intercoms, barriers and CCTV, gives Gate Safe accredited installer number 13368, and says the business started in 2015. It covers Southampton, Totton, Romsey, Eastleigh, Chandler's Ford, Winchester, Fareham, Lymington and Ringwood.",
    sources: [
      { label: "Company website", href: "https://perimeterfencingandgates.co.uk/" },
    ],
  },
  {
    slug: "eastleigh-fencing",
    trade: "fencing-contractors",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "Eastleigh Fencing",
    area: "eastleigh",
    address: "Unit 1, Withy Park, Withy Meadows, Dutton Lane, Eastleigh",
    phone: "023 8001 1777",
    website: "https://eastleighfencing.co.uk/",
    services: ["Fence supply and installation", "Gates", "Security fencing", "Decking and trellis", "Timber, concrete and aggregates"],
    credentials: [
      { label: "Trading since 2010", detail: "Year stated by the business on its own website." },
    ],
    summary: "Eastleigh Fencing trades from Withy Park on Dutton Lane, Eastleigh, and says on its website it has been a fencing specialist since 2010. It supplies and installs fencing, gates, security fencing, decking and trellis, and sells timber, concrete products, aggregates and ironmongery. It covers Eastleigh, Southampton and the rest of Hampshire.",
    sources: [
      { label: "Company website", href: "https://eastleighfencing.co.uk/about-us/" },
    ],
  },
  {
    slug: "clarke-fencing",
    trade: "fencing-contractors",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "Clarke Fencing",
    area: "eastleigh",
    address: "Eastleigh",
    phone: "07518 943073",
    website: "https://www.clarke1fencing.com/",
    services: ["Garden fence installation", "Fence repairs", "Gates", "Pergolas"],
    credentials: [],
    summary: "Clarke Fencing is a family-run fencing business based in Eastleigh. Its website lists garden fence installation, fence repairs, gates and pergolas, and covers Eastleigh, Southampton and Winchester. No street address was published in the sources we found.",
    sources: [
      { label: "Company website", href: "https://www.clarke1fencing.com/" },
    ],
  },
  {
    slug: "aline-construction",
    trade: "fencing-contractors",
    builderSlug: "aline-construction",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "Aline Construction",
    area: "totton",
    address: "Totton, Southampton, SO40",
    phone: "023 8272 1949",
    website: "https://alineconstruction.co.uk/",
    services: ["Close-board and feather-edge fencing", "Bespoke timber fencing", "Gates", "Fence repairs", "Patios and resin driveways"],
    credentials: [
      { label: "City and Guilds qualified", detail: "Stated on the company's website." },
    ],
    summary: "Aline Construction is a Totton building firm that also installs garden fencing. Its fencing page lists close-board, feather-edge and bespoke timber fencing, gates and fence repairs, alongside its building work such as extensions, groundworks, patios and resin driveways. It covers Totton, Calmore, Eling, Hounsdown, Marchwood, Ashurst, Netley Marsh, Southampton and the New Forest, and gives a correspondence address on Severn Road, Southampton.",
    sources: [
      { label: "Company website", href: "https://alineconstruction.co.uk/garden-fencing-installation" },
    ],
  },
  {
    slug: "rts-fencing",
    trade: "fencing-contractors",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "RTS Fencing",
    area: "new-forest",
    address: "Emery Down, Lyndhurst, SO43",
    phone: "07760 228798",
    website: "https://rtsfencing.co.uk/",
    services: ["Domestic fencing", "Security fencing", "Deer and stock fencing", "Equestrian fencing", "Gates"],
    credentials: [],
    summary: "RTS Fencing is based at Emery Down, near Lyndhurst, in the New Forest. Its website lists domestic, security, deer and stock, and equestrian fencing and gates, says the team has more than 20 years of experience and carries £5 million public liability insurance, and covers the New Forest, Southampton, Romsey and Bournemouth.",
    sources: [
      { label: "Company website", href: "https://rtsfencing.co.uk/sitefiles/" },
    ],
  },
  {
    slug: "outpost-fencing",
    trade: "fencing-contractors",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "Outpost Fencing",
    area: "new-forest",
    address: "New Forest, Hampshire",
    phone: "07377 657053",
    website: "https://outpostfencing.com/",
    services: ["Fencing and fence repairs", "Gates", "Pergolas and shelters", "Patios and decking", "Timber cladding and bin stores", "Hedge work and stump grinding"],
    credentials: [],
    summary: "Outpost Fencing is a New Forest fencing business. Its website lists fencing, including repairs to fences damaged by wind, gates, pergolas and shelters, patios and decking, timber cladding, wood and bin stores, tree and hedge work and stump grinding, and names Lyndhurst, Brockenhurst, Lymington, New Milton, Hythe, Holbury, Marchwood, Totton, Cadnam, Romsey and parts of Southampton among the areas covered. No street address was published in the sources we found.",
    sources: [
      { label: "Company website", href: "https://outpostfencing.com/" },
    ],
  },
  {
    slug: "turners-fencing-and-landscaping",
    trade: "fencing-contractors",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "Turners Fencing & Landscaping",
    area: "new-forest",
    address: "Lymington, Hampshire",
    phone: "07541 082075",
    website: "https://turnersfencingandlandscaping.co.uk/",
    services: ["Close-boarded and panel fencing", "Post and rail and stock fencing", "Gates", "Landscaping", "Block, gravel and resin driveways", "Patios and brickwork"],
    credentials: [
      { label: "Family run since 2001", detail: "Year stated by the business on its own website." },
      { label: "Registered waste carrier", detail: "The company's website gives Environment Agency waste carrier registration CBDU592434." },
    ],
    summary: "Turners Fencing & Landscaping is a family business based in Lymington that says on its website it has worked in the New Forest since 2001. It lists close-boarded, panel, post and rail and stock fencing, slatted screens and gates, plus landscaping, block, gravel and resin driveways, patios and brickwork, and gives an Environment Agency waste carrier registration. It covers Lymington, Brockenhurst, Sway, Lyndhurst, Boldre, Burley, Milford on Sea, Hordle, New Milton, Ringwood and Fordingbridge, and also lists a landline, 01590 466567.",
    sources: [
      { label: "Company website", href: "https://turnersfencingandlandscaping.co.uk/fencing-and-gates/" },
    ],
  },
  {
    slug: "swift-fencing-and-landscaping-ltd",
    trade: "fencing-contractors",
    researchedOn: TRADE_THIRD_RESEARCH_DATE,
    name: "Swift Fencing and Landscaping Ltd",
    area: "new-forest",
    address: "Lymington, Hampshire",
    phone: "01590 479940",
    website: "https://www.swiftfnl.co.uk/",
    services: ["Domestic fencing and gates", "Commercial and security fencing", "Agricultural fencing", "Patios, paths and decking", "Garden buildings and sheds"],
    credentials: [
      { label: "Jacksons Fencing approved installer", detail: "Stated on the company's website." },
      { label: "Registered waste carrier", detail: "The company's website gives Environment Agency waste carrier registration CBDU603337." },
    ],
    summary: "Swift Fencing and Landscaping Ltd (company 15817690) is based in Lymington and New Milton. Its website lists domestic fencing and gates, commercial fencing such as chain link, steel security fencing and site hoarding, agricultural fencing, patios, paths, decking, raised beds, garden buildings and sheds, and waste removal, and says it is an approved installer for Jacksons Fencing. It covers Lymington, New Milton, Brockenhurst, Sway, Lyndhurst, Beaulieu, Milford on Sea, Burley, Ringwood and nearby Dorset.",
    sources: [
      { label: "Company website", href: "https://www.swiftfnl.co.uk/" },
    ],
  },
  // Security companies: listed on request only (owner, 12 Dec 2026). Do not research other security firms.
  {
    slug: "executive-securities-personnel-ltd",
    trade: "security-companies",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Executive Securities Personnel Ltd",
    area: "southampton",
    address: "Southampton, SO18",
    phone: "023 8210 9211",
    website: "",
    services: ["Static guarding", "Keyholding", "Mobile patrols", "Event security", "CCTV operatives", "Front of house security", "Ad-hoc and short-notice security"],
    credentials: [
      { label: "Companies House", detail: "Private limited company 09482807, incorporated 11 March 2015, status active, nature of business private security activities (SIC 80100)." },
    ],
    summary: "Executive Securities Personnel Ltd is a private security company registered at Companies House (company 09482807) with a registered office in the SO18 area of Southampton. It was incorporated in March 2015 and its filings were up to date when this profile was researched. Public business listings describe keyholding, event security, static guarding, CCTV operatives, patrolling, specialised guarding, front of house and ad-hoc security. Ask for the SIA licence numbers of the officers who will attend and check them on the SIA register.",
    sources: [
      { label: "Companies House record", href: "https://find-and-update.company-information.service.gov.uk/company/09482807" },
      { label: "Endole business listing", href: "https://open.endole.co.uk/insight/brand/85322-executive-securities-personnel-ltd" },
    ],
  },
  // heating-engineers: researched 12 December 2026
  {
    slug: "gasworks-limited",
    trade: "heating-engineers",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Gasworks",
    area: "southampton",
    address: "299 Shirley Road, Southampton, SO15 3HU",
    phone: "023 8078 3031",
    website: "https://gasworks.co.uk/",
    services: ["Boiler installation", "Boiler servicing and repairs", "Central heating and radiators", "Heating controls", "Hot water cylinders", "Gas fires"],
    credentials: [
      { label: "Gas Safe registered", detail: "Stated on the company's website. Ask for the engineer's Gas Safe number and check it on the register." },
    ],
    summary: "Gasworks Limited (company 04808939) gives its address as 299 Shirley Road, Southampton, and says it has served Hampshire since 1969. Its website lists boiler installation, servicing and repair, central heating, radiators, controls, cylinders and water heaters, warm air heating, gas fires, plumbing and renewables, and publishes separate numbers for Winchester (01962 877735), the New Forest (023 8084 0257), Salisbury and Portsmouth.",
    sources: [
      { label: "Company website", href: "https://gasworks.co.uk/boiler-installation-southampton/" },
    ],
  },
  {
    slug: "rlph-heating-and-plumbing",
    trade: "heating-engineers",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "RLPH Heating & Plumbing",
    area: "southampton",
    address: "Southampton",
    phone: "0800 999 1568",
    website: "https://rlphplumbing.co.uk/",
    services: ["Boiler installation", "Boiler servicing", "Central heating", "Unvented cylinders and water systems", "Bathroom plumbing"],
    credentials: [
      { label: "Gas Safe registered", detail: "Stated on the company's website." },
      { label: "Buy With Confidence", detail: "The company's website says it is approved by the Trading Standards Buy With Confidence scheme." },
      { label: "Worcester Bosch accredited installer", detail: "Stated on the company's website." },
      { label: "Viessmann approved installer", detail: "Stated on the company's website." },
    ],
    summary: "RLPH Heating & Plumbing is the trading name of RLPH Ltd (company 12855475), which says on its website that it is based in Southampton. It lists boiler installation and servicing, central heating, hot and cold water systems including unvented cylinders, bathroom plumbing and general plumbing, and covers Eastleigh, Chandler's Ford, Hedge End, Totton, Romsey, Winchester, Fareham, Gosport and Portsmouth. Ask for the engineer's Gas Safe number before any gas work.",
    sources: [
      { label: "Company website", href: "https://rlphplumbing.co.uk/" },
    ],
  },
  {
    slug: "better-call-wes",
    trade: "heating-engineers",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Better Call Wes",
    area: "southampton",
    address: "Southampton",
    phone: "07700 155655",
    website: "https://bettercallwes.co.uk/",
    services: ["Boiler installation", "Boiler repairs and breakdowns", "Boiler servicing", "Central heating", "Power flushing", "Plumbing repairs"],
    credentials: [
      { label: "Gas Safe registered", detail: "The website gives Gas Safe registration number 558654." },
    ],
    summary: "Better Call Wes is a Southampton gas engineer whose website gives Gas Safe registration number 558654. It lists boiler installation, repairs, emergency breakdowns and servicing, central heating, power flushing and plumbing and toilet repairs, covering the SO14 to SO53 postcodes including Eastleigh, Chandler's Ford and Hedge End, Monday to Friday. It offers a 12-month workmanship guarantee.",
    sources: [
      { label: "Company website", href: "https://bettercallwes.co.uk/" },
    ],
  },
  // window-and-door-fitters: researched 12 December 2026
  {
    slug: "ridon-glass-limited",
    trade: "window-and-door-fitters",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Ridon Glass Limited",
    area: "southampton",
    address: "Bridge House, 120-124 Macnaghten Road, Southampton, SO18 1GH",
    phone: "023 8022 5622",
    website: "https://www.ridonglass.co.uk/",
    services: ["Double glazed windows", "Replacement doors", "Composite doors", "Glass supply, fitting and repair", "Mirrors"],
    credentials: [
      { label: "Approved Solidor installer", detail: "Listed on Solidor's installer finder." },
    ],
    summary: "Ridon Glass Limited (company 02242342) was incorporated in April 1988 and trades from Bridge House on Macnaghten Road in Bitterne, Southampton. Solidor's installer listing describes double glazed window and door replacement, a full glazing service of supply, installation and repair, and mirrors, and says it has worked for Hampshire and Southampton councils, main contractors and property management companies. Ask which competent person scheme will certify your windows.",
    sources: [
      { label: "Solidor installer listing", href: "https://www.solidor.co.uk/installers/ridon-glass" },
      { label: "Endole company record", href: "https://open.endole.co.uk/insight/company/02242342-ridon-glass-limited" },
    ],
  },
  {
    slug: "p-and-k-lacey-southampton-ltd",
    trade: "window-and-door-fitters",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "P & K Lacey (Southampton) Ltd",
    area: "southampton",
    address: "5-7 Park Road, Freemantle, Southampton, SO15 3AS",
    phone: "023 8063 1555",
    website: "https://www.pklacey-southampton.co.uk/",
    services: ["Windows made and fitted", "Doors made and fitted", "Composite doors", "Conservatories", "Commercial and new-build glazing"],
    credentials: [
      { label: "Approved Solidor installer", detail: "Listed on Solidor's installer finder." },
    ],
    summary: "P & K Lacey (Southampton) Ltd is based at Park Road in Freemantle, Southampton. Solidor's installer listing says it makes and installs windows and doors and builds conservatories for homes and commercial projects, including new builds and renovations along the south coast, and gives opening hours of 8am to 4.30pm on weekdays. It is also in the builder catalogue for renovation work.",
    sources: [
      { label: "Solidor installer listing", href: "https://solidor.co.uk/installers/p-k-lacey-southampton-ltd" },
    ],
    builderSlug: "p-and-k-lacey-southampton-ltd",
  },
  {
    slug: "aldridge-installations-ltd",
    trade: "window-and-door-fitters",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Aldridge Installations Ltd",
    area: "totton",
    address: "60 High Street, Totton, Southampton, SO40 9HN",
    phone: "023 8086 5685",
    website: "https://aldridgeinstallations.co.uk/",
    services: ["Double glazed windows", "Composite, uPVC and aluminium doors", "Bi-fold, patio and sliding doors", "Conservatories", "Roof lanterns and rooflights"],
    credentials: [
      { label: "FENSA", detail: "The company's website shows FENSA registration." },
      { label: "REHAU Authorised Partner", detail: "Stated on the company's website." },
    ],
    summary: "Aldridge Installations Ltd has a base on Totton High Street and says on its website that it was established in 2013. It lists double glazed windows, composite, uPVC, aluminium, French, patio, bi-fold and sliding doors, conservatories, roof lanterns, rooflights and outdoor living spaces, and covers Southampton, Totton, the New Forest, Winchester and the rest of Hampshire.",
    sources: [
      { label: "Company website", href: "https://aldridgeinstallations.co.uk/" },
    ],
  },
  {
    slug: "south-coast-window-solutions-ltd",
    trade: "window-and-door-fitters",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "South Coast Window Solutions Ltd",
    area: "fareham",
    address: "Unit 1, Horseshoe Paddocks Business Centre, Laveys Lane, Titchfield, Fareham, PO15 6RT",
    phone: "01489 799964",
    website: "https://southcoastinstallations.co.uk/",
    services: ["Windows", "Composite front and back doors", "French and stable doors", "Conservatories"],
    credentials: [
      { label: "Approved Solidor installer", detail: "Listed on Solidor's installer finder." },
      { label: "Which? Trusted Trader", detail: "Listed as endorsed by Which? Trusted Traders when this profile was researched." },
    ],
    summary: "South Coast Window Solutions Ltd is a family-owned window, door and conservatory firm with a showroom near Titchfield, Fareham. Solidor's installer listing says it has been established in the Southampton area since 1985 and uses its own workforce rather than subcontractors or commission-only sales staff. Its Which? Trusted Traders listing also mentions a showroom on West Street, Fareham.",
    sources: [
      { label: "Solidor installer listing", href: "https://www.solidor.co.uk/installers/south-coast-window-solutions-ltd" },
      { label: "Which? Trusted Traders", href: "https://trustedtraders.which.co.uk/businesses/south-coast-window-solutions-ltd" },
    ],
  },
  // solar-installers: researched 12 December 2026
  {
    slug: "powerforce-renewables",
    trade: "solar-installers",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Powerforce Renewables",
    area: "eastleigh",
    address: "Unit 16, East Horton Business Park, Eastleigh, SO50 7DZ",
    phone: "023 8155 0161",
    website: "https://pfrenewables.co.uk/",
    services: ["Solar panels", "Home battery storage", "EV charger installation", "Heat pumps", "Commercial solar"],
    credentials: [
      { label: "MCS certified", detail: "Stated on the company's website." },
      { label: "NICEIC", detail: "The company's website says it is NICEIC approved." },
      { label: "RECC", detail: "The company's website says it is a Renewable Energy Consumer Code member." },
    ],
    summary: "Powerforce Renewables is based at East Horton Business Park near Fair Oak, Eastleigh. Its website lists solar panels, home battery storage, EV charger installation, heat pumps and air conditioning, commercial solar, solar for flats and maintenance, and covers Southampton, Eastleigh, Winchester, Romsey, Totton, Fareham, Portsmouth and the rest of Hampshire. Ask for its MCS certificate number before you sign.",
    sources: [
      { label: "Company website", href: "https://pfrenewables.co.uk/home-solar-installer-southampton/" },
    ],
  },
  {
    slug: "energize-uk-limited",
    trade: "solar-installers",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Energize (UK) Limited",
    area: "eastleigh",
    address: "Unit 8, East Horton Business Park, Knowle Lane, Eastleigh, SO50 7DZ",
    phone: "01329 800680",
    website: "https://energize.uk.com/",
    services: ["Solar panels", "Battery storage", "Air source heat pumps", "Underfloor heating"],
    credentials: [
      { label: "MCS certified", detail: "Stated on the company's website." },
      { label: "RECC", detail: "The company's website says it is a Renewable Energy Consumer Code member." },
      { label: "Tesla Certified installer", detail: "Stated on the company's website." },
    ],
    summary: "Energize (UK) Limited (company 08256452) says on its website that it was founded in 2012 and works from East Horton Business Park near Eastleigh. It lists solar panels, battery storage, heat pumps and underfloor heating, says it is an Octopus Energy trusted partner and Tesla certified, offers IWA insurance-backed warranties, and covers Hampshire, Dorset, Wiltshire, Surrey, Sussex, Berkshire, Oxfordshire and Somerset.",
    sources: [
      { label: "Company website", href: "https://energize.uk.com/" },
    ],
  },
  {
    slug: "infinity-energy-services-ltd",
    trade: "solar-installers",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Infinity Energy Services Ltd",
    area: "fareham",
    address: "Swanwick, Hampshire",
    phone: "0800 909 8882",
    website: "https://www.infinity-energy.co.uk/",
    services: ["Solar panels", "Battery storage", "EV charging points", "Air source heat pumps", "Air conditioning"],
    credentials: [
      { label: "MCS certified", detail: "Stated on the company's website." },
      { label: "RECC", detail: "The company's website says it is a Renewable Energy Consumer Code member." },
    ],
    summary: "Infinity Energy Services Ltd (company 07776432) says on its website that it is based at Swanwick, between Southampton and Fareham, and has installed solar since 2011. It lists solar panels, battery storage, EV charging points, air source heat pumps, air conditioning and commercial LED lighting, covering Southampton, Totton, Chandler's Ford, Hedge End, Netley, Hamble, Warsash, Eastleigh, Fareham, Winchester and Portsmouth.",
    sources: [
      { label: "Company website", href: "https://www.infinity-energy.co.uk/solar-panels-southampton/" },
    ],
  },
  // drainage-engineers: researched 12 December 2026
  {
    slug: "1st-porter-call-ltd",
    trade: "drainage-engineers",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "1st Porter Call Ltd",
    area: "eastleigh",
    address: "Chandler's Ford, SO53",
    phone: "023 8026 5599",
    website: "https://1stportercall.co.uk/",
    services: ["Drain unblocking", "CCTV drain surveys", "Emergency drain clearance", "Drain repairs", "Rat-proofing drains", "Water supply pipe replacement"],
    credentials: [
      { label: "Buy With Confidence", detail: "The company's website says it is a member of the Trading Standards Buy With Confidence scheme." },
      { label: "DBS-checked engineers", detail: "Stated on the company's website." },
    ],
    summary: "1st Porter Call Ltd (company 09447759) was founded in 2008 by Alan Porter and gives a trading address in Chandler's Ford, with engineers based around Eastleigh. Its website lists drain unblocking, CCTV drain surveys, 24-hour emergency drain clearance, drain repairs, rat-proofing and water supply pipe replacement across Southampton, Eastleigh, Chandler's Ford, Hedge End, Romsey, Winchester, Fareham and Portsmouth. It also lists a mobile, 07920 752572.",
    sources: [
      { label: "Company website", href: "https://1stportercall.co.uk/" },
    ],
  },
  {
    slug: "clear-drainage-ltd",
    trade: "drainage-engineers",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Clear Drainage Ltd",
    area: "southampton",
    address: "Southampton, SO18",
    phone: "023 8198 0110",
    website: "https://clear-drainage.co.uk/",
    services: ["Drain unblocking", "24-hour emergency call-outs", "Drain jetting", "CCTV drain surveys", "Drain repairs", "Commercial drainage"],
    credentials: [
      { label: "Companies House", detail: "Private limited company 17027788 registered in England and Wales." },
    ],
    summary: "Clear Drainage Ltd (company 17027788) has a registered office in the SO18 area of Southampton. Its website lists 24-hour drain unblocking, jetting and cleaning, CCTV surveys, drain repairs and maintenance, commercial drainage and blocked toilets, sinks and showers, and says it covers Southampton and towns within about 60 miles. It is a recently incorporated company, so ask how long the engineers have worked in drainage.",
    sources: [
      { label: "Company website", href: "https://clear-drainage.co.uk/" },
      { label: "Companies House record", href: "https://find-and-update.company-information.service.gov.uk/company/17027788" },
    ],
  },
  {
    slug: "smart-drainz-ltd",
    trade: "drainage-engineers",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Smart Drainz Ltd",
    area: "new-forest",
    address: "Unit 3, Old Brickyard Road, Sandleheath, Fordingbridge, SP6 1PA",
    phone: "0333 202 7129",
    website: "https://www.smartdrainz.co.uk/",
    services: ["Blocked drains", "CCTV drain surveys", "Drain relining and repairs", "Septic tanks and treatment plants", "Soakaways"],
    credentials: [
      { label: "Which? Trusted Trader", detail: "Listed as endorsed by Which? Trusted Traders when this profile was researched." },
    ],
    summary: "Smart Drainz Ltd is based at Sandleheath, near Fordingbridge on the western edge of the New Forest. Its Which? Trusted Traders listing covers blocked drains, CCTV drain surveys, emergency drain clearance, drain installation, high-pressure jetting, drain relining, septic tank emptying and installation, treatment plant servicing, pump stations and soakaways, across Hampshire, Dorset and Wiltshire including Winchester and Salisbury.",
    sources: [
      { label: "Which? Trusted Traders", href: "https://trustedtraders.which.co.uk/businesses/smart-drainz-ltd" },
    ],
  },
  // damp-proofing-specialists: researched 12 December 2026
  {
    slug: "timberwise-warsash",
    trade: "damp-proofing-specialists",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Timberwise (UK) Ltd, Warsash",
    area: "fareham",
    address: "24 Shore Road, Warsash, Southampton, SO31 9FU",
    phone: "01489 807063",
    website: "https://www.timberwise.co.uk/locations/south-west/southampton/",
    services: ["Damp surveys and reports", "Rising and penetrating damp", "Condensation and mould control", "Dry rot, wet rot and woodworm", "Basement waterproofing", "Wall tie replacement"],
    credentials: [
      { label: "Property Care Association", detail: "Listed as a PCA member, and the PCA logo is shown on the company's website." },
      { label: "Which? Trusted Trader", detail: "Listed as endorsed by Which? Trusted Traders when this profile was researched." },
      { label: "TrustMark", detail: "Listed on TrustMark at the Warsash address." },
    ],
    summary: "Timberwise (UK) Ltd is a national damp and timber firm with a branch at Shore Road in Warsash, between Southampton and Fareham. Its website lists damp surveys, rising and penetrating damp, condensation and mould, dry rot, wet rot and woodworm, structural repairs, basement waterproofing and wall tie replacement. Its Which? Trusted Traders listing covers Southampton, Eastleigh, Fareham and Portsmouth, and the PCA member list also shows a Winchester office on 01962 706120.",
    sources: [
      { label: "Company website", href: "https://www.timberwise.co.uk/locations/south-west/southampton/" },
      { label: "Which? Trusted Traders", href: "https://trustedtraders.which.co.uk/businesses/timberwise-fareham" },
      { label: "Damp register (PCA members)", href: "https://thedampregister.co.uk/city/southampton/" },
    ],
  },
  {
    slug: "new-forest-property-care-ltd",
    trade: "damp-proofing-specialists",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "New Forest Property Care Ltd",
    area: "new-forest",
    address: "Lymington, SO41",
    phone: "01590 610069",
    website: "https://newforestpropertycare.co.uk/",
    services: ["Damp proofing", "Timber preservation", "Condensation and ventilation", "Structural repairs"],
    credentials: [
      { label: "Property Care Association", detail: "Listed as a PCA member contractor when this profile was researched." },
    ],
    summary: "New Forest Property Care Ltd is a damp and timber contractor based in Lymington, listed as a Property Care Association member. The PCA member listing covers damp proofing, timber preservation, condensation and ventilation, and structural repairs. Ask for a written survey that names the cause of the damp before agreeing to treatment.",
    sources: [
      { label: "Damp register (PCA members)", href: "https://thedampregister.co.uk/city/southampton/" },
    ],
  },
  {
    slug: "iddis-independent-damp-and-decay-inspection",
    trade: "damp-proofing-specialists",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "IDDIS (Independent Damp & Decay Inspection Services)",
    area: "southampton",
    address: "Southampton, SO31",
    phone: "07789 200833",
    website: "https://johngoble.com/",
    services: ["Independent damp surveys", "Timber decay and woodworm inspections", "Basement waterproofing advice", "Structural repair advice"],
    credentials: [
      { label: "Property Care Association", detail: "Listed as a PCA member independent surveyor when this profile was researched." },
    ],
    summary: "IDDIS (Independent Damp & Decay Inspection Services) is an independent damp and timber surveyor in the SO31 area of Southampton, listed as a Property Care Association member. An independent surveyor reports on the cause of damp or decay without selling the treatment, which can help when a mortgage lender asks for a damp report or you want a second opinion.",
    sources: [
      { label: "Damp register (PCA members)", href: "https://thedampregister.co.uk/city/southampton/" },
    ],
  },
  // pest-control: researched 12 December 2026
  {
    slug: "hampshire-pest-control-247",
    trade: "pest-control",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Hampshire Pest Control 247",
    area: "southampton",
    address: "Southampton",
    phone: "023 8218 2784",
    website: "https://hpc247.co.uk/",
    services: ["Rats and mice", "Wasp nests", "Bird proofing", "Insects and bed bugs", "Commercial pest control contracts"],
    credentials: [
      { label: "BPCA member", detail: "The company's website shows British Pest Control Association membership." },
      { label: "SafeContractor approved", detail: "Stated on the company's website." },
    ],
    summary: "Hampshire Pest Control 247 (HPC247) says on its website that it has worked for nearly 30 years and covers Southampton, Portsmouth, Eastleigh, Winchester and Basingstoke. It lists rodent, wasp, bird, flying and crawling insect control, bed bug heat treatment, solar panel bird proofing and commercial pest control, washroom and hygiene services. It is a member of the Hampshire Chamber of Commerce and has a Portsmouth number, 023 9309 2974.",
    sources: [
      { label: "Company website", href: "https://hpc247.co.uk/" },
    ],
  },
  {
    slug: "mikes-pest-solutions",
    trade: "pest-control",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Mike's Pest Solutions",
    area: "eastleigh",
    address: "Eastleigh, SO50",
    phone: "07985 330920",
    website: "https://www.mikes-pest-solutions.co.uk/",
    services: ["Rats and mice", "Wasps and ants", "Fleas, bed bugs and cockroaches", "Pest surveys and proofing", "Mole control"],
    credentials: [
      { label: "NPTA", detail: "The website shows National Pest Technicians Association membership." },
      { label: "BASIS PROMPT", detail: "The website shows BASIS PROMPT registration." },
      { label: "British Mole Catchers Register", detail: "Stated on the website." },
    ],
    summary: "Mike's Pest Solutions is based in Eastleigh. Its website lists rat and mouse control, wasps, ants, cockroaches, fleas and bed bugs, sanitation and remedial proofing work, pest surveys and inspections and drainage surveys, and covers Eastleigh, Southampton, the New Forest and the rest of Hampshire.",
    sources: [
      { label: "Company website", href: "https://www.mikes-pest-solutions.co.uk/" },
    ],
  },
  {
    slug: "latham-pest-control",
    trade: "pest-control",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Latham Pest Control",
    area: "eastleigh",
    address: "Chandler's Ford, SO53",
    phone: "023 8027 1491",
    website: "https://www.lathampestcontrol.co.uk/",
    services: ["Rats and mice", "Wasp nests", "Ants and bed bugs", "Commercial pest contracts", "Loft clearance"],
    credentials: [
      { label: "Local business", detail: "Gives a Chandler's Ford address and a landline on its website." },
    ],
    summary: "Latham Pest Control is based in Chandler's Ford. Its website lists rodent prevention and removal, wasps, ants, bed bugs, commercial pest control contracts and loft clearance, covering Eastleigh, Southampton, Hampshire and Wiltshire, Monday to Saturday from 8am to 8pm. The website does not name a trade body, so ask about the technician's qualifications.",
    sources: [
      { label: "Company website", href: "https://www.lathampestcontrol.co.uk/" },
    ],
  },
  // plasterers: researched 12 December 2026
  {
    slug: "gj-lovell-plastering-ltd",
    trade: "plasterers",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "GJ Lovell Plastering Ltd",
    area: "southampton",
    address: "Southampton, SO16",
    phone: "07718 316961",
    website: "https://www.gjlovellplastering.co.uk/",
    services: ["Plastering and skimming", "Rendering", "K-Rend", "Dry lining", "Floor screeding", "Coving"],
    credentials: [
      { label: "Companies House", detail: "Private limited company 08348362 registered in England and Wales." },
      { label: "K-Rend installer", detail: "The website says the company is a certified K-Rend installer." },
    ],
    summary: "GJ Lovell Plastering Ltd (company 08348362) is based in the SO16 area of Southampton. Its website lists general plastering, rendering including K-Rend silicone render, dry lining, floor screeding and coving, and covers Southampton, Eastleigh, Romsey, Winchester and the rest of Hampshire, with office hours of 8am to 6pm on weekdays.",
    sources: [
      { label: "Company website", href: "https://www.gjlovellplastering.co.uk/" },
    ],
  },
  {
    slug: "the-proper-plaster-company",
    trade: "plasterers",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "The Proper Plaster Company",
    area: "southampton",
    address: "Southampton",
    phone: "07842 840876",
    website: "https://properplastercompany.co.uk/",
    services: ["Plastering", "Skimming", "Dry lining", "Rendering", "Decorative plasterwork and repairs"],
    credentials: [
      { label: "Limited company", detail: "Trades as The Proper Plaster Company LTD, according to its website." },
    ],
    summary: "The Proper Plaster Company says on its website that it is based in Southampton and has more than 15 years of experience. It lists plastering, skimming, dry lining, rendering, decorative work and repairs, and covers Southampton, Chandler's Ford, Romsey, Winchester and the rest of Hampshire.",
    sources: [
      { label: "Company website", href: "https://properplastercompany.co.uk/plastering" },
    ],
  },
  // flooring-fitters: researched 12 December 2026
  {
    slug: "mr-h-carpets-and-flooring",
    trade: "flooring-fitters",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Mr H Carpets & Flooring",
    area: "southampton",
    address: "1 Bevois Hill, Southampton, SO14 0SJ",
    phone: "023 8063 7859",
    website: "https://www.mrhcarpets.com/",
    services: ["Carpets and stair runners", "LVT", "Vinyl flooring", "Hardwood flooring", "Rugs", "Fitting and installation"],
    credentials: [
      { label: "Carpet Foundation", detail: "The Carpet Foundation logo is shown on the company's website." },
    ],
    summary: "Mr H Carpets & Flooring has a showroom at Bevois Hill, Southampton, and describes itself as a family business with more than 45 years of experience. Its website lists carpets, stair runners, LVT, vinyl, hardwood flooring and rugs, with fitting and free quotes. The showroom opens 9.30am to 5pm on weekdays and 9.30am to 2pm on Saturdays.",
    sources: [
      { label: "Company website", href: "https://www.mrhcarpets.com/" },
    ],
  },
  {
    slug: "feature-floors-and-carpets",
    trade: "flooring-fitters",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Feature Floors & Carpets",
    area: "southampton",
    address: "12 Hann Road, Southampton, SO16 8LN",
    phone: "023 8073 6004",
    website: "https://www.featurefloorsandcarpets.co.uk/",
    services: ["Carpets", "Laminate flooring", "Hardwood flooring", "Carpet fitting", "Uplift and disposal of old carpet", "Door trimming"],
    credentials: [
      { label: "Mobile showroom", detail: "Brings flooring samples to the customer's home, according to its website." },
    ],
    summary: "Feature Floors & Carpets is based on Hann Road, Southampton, and says it has traded for more than 20 years. Its website lists carpets, laminate and hardwood flooring, carpet fitting, uplift and disposal of old carpet, door trimming and home measuring with a visiting showroom, and covers Southampton, Eastleigh, Winchester, Fareham, Romsey and as far as Bournemouth and Poole.",
    sources: [
      { label: "Company website", href: "https://www.featurefloorsandcarpets.co.uk/carpets-southampton/" },
    ],
  },
  {
    slug: "waterside-carpets",
    trade: "flooring-fitters",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Waterside Carpets",
    area: "new-forest",
    address: "53 Long Lane, Holbury, Southampton, SO45 2LG",
    phone: "023 8089 8460",
    website: "https://www.watersidecarpets.co.uk/",
    services: ["Carpets", "Sheet and cushioned vinyl", "LVT", "Laminate", "Fitting by its own fitters", "Uplift and disposal"],
    credentials: [
      { label: "Own fitters", detail: "The website says fitting is done by its own fitters." },
    ],
    summary: "Waterside Carpets has a showroom on Long Lane in Holbury, near Hythe on the Waterside. Its website lists carpets, sheet and cushioned vinyl, LVT and laminate, fitted by its own fitters, with free estimates and samples and uplift of old flooring. It covers Southampton, Hythe, Totton, Romsey, Eastleigh, the New Forest, Lyndhurst, Ringwood, Fordingbridge, Winchester and Fareham.",
    sources: [
      { label: "Company website", href: "https://www.watersidecarpets.co.uk/" },
    ],
  },
  {
    slug: "g-e-nichols-flooring-ltd",
    trade: "flooring-fitters",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "G E Nichols Flooring Ltd",
    area: "eastleigh",
    address: "Chandler's Ford, SO53",
    phone: "023 8026 5048",
    website: "https://www.gnicholsflooring.co.uk/",
    services: ["Carpets and stair carpets", "LVT and vinyl", "Contract and safety flooring", "Wet room flooring", "Floor preparation and damp-proof membranes"],
    credentials: [
      { label: "Companies House", detail: "Private limited company 07988208 registered in England and Wales." },
    ],
    summary: "G E Nichols Flooring Ltd (company 07988208) trades from Chandler's Ford and says it has worked in flooring since 1980. Its website lists carpets and rugs, vinyl, LVT including Amtico and Karndean, contract and safety flooring, wet room flooring, stair carpets and floor preparation with damp-proof membranes, with a mobile showroom. It covers Eastleigh, Southampton, Romsey and Hampshire and also lists a mobile, 07860 348245.",
    sources: [
      { label: "Company website", href: "https://www.gnicholsflooring.co.uk/" },
    ],
  },
  // driveway-installers: researched 12 December 2026
  {
    slug: "southern-surfacing-solutions-limited",
    trade: "driveway-installers",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Southern Surfacing Solutions Limited",
    area: "southampton",
    address: "Southampton",
    phone: "07360 270380",
    website: "https://southern-surfacing.co.uk/",
    services: ["Block paving driveways", "Tarmac surfacing", "Dropped kerbs", "Paths and hard landscaping", "Groundworks"],
    credentials: [
      { label: "Brett approved installer", detail: "Stated on its TrustATrader listing." },
      { label: "NRSWA registered", detail: "Its TrustATrader listing says it is registered under the New Roads and Street Works Act, needed for work on the highway." },
    ],
    summary: "Southern Surfacing Solutions Limited was incorporated in May 2013 and is based in Southampton. Its TrustATrader listing covers block paving and driveways, tarmac, paths, drop kerbs, groundworks, hard landscaping, road and line marking, tarmac delivery and plant hire, across Southampton, Winchester and Hampshire.",
    sources: [
      { label: "TrustATrader listing", href: "https://www.trustatrader.com/traders/southern-surfacing-solutions-limited-blockpaving-driveways-portswood-and-bitterne" },
    ],
  },
  {
    slug: "county-block-paving-and-surfacing",
    trade: "driveway-installers",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "County Block Paving & Surfacing",
    area: "romsey",
    address: "Landford, SP5",
    phone: "023 8235 7279",
    website: "https://countyblockpaving.co.uk/",
    services: ["Block paving", "Resin driveways", "Tarmac driveways", "Patios"],
    credentials: [
      { label: "Marshalls and Brett approved", detail: "The company's website lists Marshalls, Brett, Bradstone, Stonemarket and Tobermore." },
      { label: "Guild of Master Craftsmen", detail: "Stated on the company's website." },
    ],
    summary: "County Block Paving & Surfacing is based at Landford, just over the Wiltshire border west of Romsey, and says on its website that it was established in 1990. It lists resin, tarmac and block paved driveways and patios, and covers Southampton, Romsey, Totton, Eastleigh, Winchester, the rest of Hampshire, Salisbury and parts of Dorset.",
    sources: [
      { label: "Company website", href: "https://countyblockpaving.co.uk/" },
    ],
  },
  {
    slug: "newdrives-fareham",
    trade: "driveway-installers",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Newdrives",
    area: "fareham",
    address: "Fareham, Hampshire",
    phone: "01329 847777",
    website: "https://newdrives.co.uk/",
    services: ["Driveways", "Block paving", "Tarmac and macadam", "Concrete", "Paths and patios", "Landscaping"],
    credentials: [
      { label: "Buy With Confidence", detail: "The website says it is a member of Hampshire Trading Standards' Buy With Confidence scheme." },
      { label: "Marshalls and Brett approved", detail: "The website says it is on the Marshalls approved register and a Brett approved installer." },
    ],
    summary: "Newdrives is a Fareham driveway firm that says it has more than 40 years of experience. Its website lists driveways, roads, paths and patios in block paving, macadam, tarmac and concrete, resurfacing, landscaping and restoration, across Fareham, Gosport, Stubbington, Lee-on-the-Solent, Warsash, Locks Heath, Park Gate, Portchester, Portsmouth, Southampton and Romsey.",
    sources: [
      { label: "Company website", href: "https://newdrives.co.uk/" },
    ],
  },
  // removals: researched 12 December 2026
  {
    slug: "smith-bradbeers-removals",
    trade: "removals",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Bradbeers Removals & Storage",
    area: "romsey",
    address: "Budds Lane, Romsey, SO51 0EZ",
    phone: "01794 523022",
    website: "https://bradbeersremovals.co.uk/",
    services: ["House removals", "National and international removals", "Packing service", "Storage", "Overseas shipping"],
    credentials: [
      { label: "British Association of Removers", detail: "The company's website shows BAR membership and the BAR advance payment guarantee." },
      { label: "Furniture & Home Improvement Ombudsman", detail: "Logo shown on the company's website." },
    ],
    summary: "Bradbeers Removals & Storage is the removals arm of Smith Bradbeers & Co Ltd (company 00036724), with a depot on Budds Lane in Romsey. Its website lists local, national and international house moves, overseas shipping, packing and storage, and covers Southampton, Winchester, the New Forest, Andover, Salisbury and Bournemouth. It says the family business name goes back more than 180 years.",
    sources: [
      { label: "Company website", href: "https://bradbeersremovals.co.uk/" },
    ],
  },
  {
    slug: "white-and-company-southampton",
    trade: "removals",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "White & Company (Southampton)",
    area: "hedge-end",
    address: "Hillsons Road, Botley, Southampton, SO30 2DY",
    phone: "01489 858692",
    website: "https://www.whiteandcompany.co.uk/removals-southampton/",
    services: ["House removals", "Packing and wrapping", "Storage", "Overseas and corporate relocation", "Vehicle shipping"],
    credentials: [
      { label: "British Association of Removers", detail: "Stated on the company's website." },
      { label: "BS EN 12522", detail: "The company's website says it works to the European removals standard." },
    ],
    summary: "White & Company is a removals and storage firm founded in 1871 with a Southampton branch on Hillsons Road in Botley. Its website lists local and national house removals, packing, self storage, overseas shipping, corporate relocation and vehicle shipping, and names Chandler's Ford, Eastleigh, Fareham, Hedge End, Hythe, Lymington, Romsey, Totton, West End and Whiteley among the areas it covers.",
    sources: [
      { label: "Company website", href: "https://www.whiteandcompany.co.uk/removals-southampton/" },
    ],
  },
  {
    slug: "fox-moving-and-storage-southampton",
    trade: "removals",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Fox Moving & Storage (Southampton)",
    area: "totton",
    address: "Unit 38, Calmore Industrial Estate, Totton, Southampton, SO40 3SA",
    phone: "023 8042 8559",
    website: "https://www.fox-moving.com/locations/southampton/",
    services: ["Home moving", "Worldwide moving", "Commercial moving", "Domestic and business storage", "Self storage"],
    credentials: [
      { label: "British Association of Removers", detail: "Stated on the company's website." },
      { label: "Self Storage Association", detail: "Stated on the company's website." },
    ],
    summary: "Fox Moving & Storage, part of Fox Group (Moving & Storage) Ltd (company 10954428), has a Southampton depot on the Calmore Industrial Estate in Totton. Its website lists home, worldwide and commercial moves and domestic, business and self storage, and says the business was founded in 1971 by Roy Fox in South Wales.",
    sources: [
      { label: "Company website", href: "https://www.fox-moving.com/locations/southampton/" },
    ],
  },
  {
    slug: "mac-removals",
    trade: "removals",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "MAC Removals",
    area: "totton",
    address: "Old Pollards Moor, Newbridge Road, Cadnam, SO40 2NX",
    phone: "023 8066 3783",
    website: "https://mac-removals.co.uk/",
    services: ["House removals", "Man with a van and small moves", "Office removals", "Packing and packing materials", "Storage"],
    credentials: [
      { label: "Local business", detail: "Gives a Cadnam address and a Southampton landline on its website." },
    ],
    summary: "MAC Removals gives its address at Old Pollards Moor near Cadnam, west of Totton, and says it has more than 40 years of experience. Its website lists house and office removals, a man with a van service for small moves, packing, packing materials and storage, covering Southampton, Hampshire and moves across the UK.",
    sources: [
      { label: "Company website", href: "https://mac-removals.co.uk/man-with-a-van" },
    ],
  },
  // cleaners: researched 12 December 2026
  {
    slug: "south-coast-cleaning-services",
    trade: "cleaners",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "South Coast Cleaning Services",
    area: "southampton",
    address: "Netley Abbey, SO31",
    phone: "07771 655449",
    website: "https://www.southcoastcleaningservices.com/",
    services: ["End of tenancy cleaning", "Carpet cleaning", "Oven cleaning", "Regular house cleaning", "Office and communal cleaning", "Airbnb cleaning"],
    credentials: [
      { label: "Local business", detail: "Gives a Netley Abbey address on its website." },
    ],
    summary: "South Coast Cleaning Services is based in Netley Abbey, on the eastern side of Southampton Water. Its website lists weekly, fortnightly and monthly house cleaning, office cleaning, carpet and oven cleaning, end of tenancy cleans, communal area maintenance and Airbnb changeovers across Southampton and nearby areas.",
    sources: [
      { label: "Company website", href: "https://www.southcoastcleaningservices.com/" },
    ],
  },
  {
    slug: "clean-club-services",
    trade: "cleaners",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Clean Club Services",
    area: "southampton",
    address: "Southampton",
    phone: "07835 266600",
    website: "https://www.clean-club.co.uk/",
    services: ["End of tenancy cleaning", "Oven cleaning", "Carpet cleaning", "Domestic cleaning", "Commercial cleaning", "After-builders cleaning"],
    credentials: [
      { label: "Limited company", detail: "Trades as Clean Club Services LTD, according to its website." },
    ],
    summary: "Clean Club Services LTD is a Southampton cleaning company that says it has worked since 2021. Its website lists domestic, commercial, end of tenancy, oven, carpet and after-builders cleaning, disinfection, and laundry and ironing, across Southampton and Hampshire.",
    sources: [
      { label: "Company website", href: "https://www.clean-club.co.uk/services" },
    ],
  },
  {
    slug: "the-oven-cleaners-southampton",
    trade: "cleaners",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "The Oven Cleaners",
    area: "southampton",
    address: "2A Charlotte Place, Southampton, SO14 0TB",
    phone: "023 8020 1342",
    website: "",
    services: ["Oven cleaning", "End of tenancy cleaning", "Carpet cleaning"],
    credentials: [
      { label: "Listed address", detail: "Address and landline taken from a public cleaning directory." },
    ],
    summary: "The Oven Cleaners is listed at Charlotte Place in central Southampton, with oven cleaning, end of tenancy cleans and carpet cleaning. No website was published in the source we found, so ask for a written quote and what is included before booking.",
    sources: [
      { label: "UK Cleaning Company directory", href: "https://www.ukcleaningcompany.co.uk/1515/the-oven-cleaners" },
    ],
  },
  {
    slug: "carpet-refresh-south-ltd",
    trade: "cleaners",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Carpet Refresh South Ltd",
    area: "fareham",
    address: "Locks Heath, Hampshire",
    phone: "07766 093430",
    website: "https://carpetrefreshsouth.co.uk/",
    services: ["Carpet cleaning", "End of tenancy carpet cleaning", "Upholstery cleaning", "Rug and mattress cleaning", "Stain removal"],
    credentials: [
      { label: "Insured", detail: "The website says the business is fully insured and its technicians are checked and qualified." },
    ],
    summary: "Carpet Refresh South Ltd is a carpet and upholstery cleaning business based in Locks Heath. Its website lists domestic, commercial and end of tenancy carpet cleaning, rugs, mattresses, curtains, upholstery and stain removal, across Southampton, Fareham, Warsash, Titchfield, Park Gate, Gosport and Portsmouth.",
    sources: [
      { label: "Company website", href: "https://carpetrefreshsouth.co.uk/" },
    ],
  },
  // window-cleaners: researched 12 December 2026
  {
    slug: "perfect-window-cleaning-limited",
    trade: "window-cleaners",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Perfect Window Cleaning Limited",
    area: "southampton",
    address: "Southampton",
    phone: "023 8181 8181",
    website: "https://www.perfect-windows.co.uk/",
    services: ["Window, frame and sill cleaning", "Gutter, fascia and soffit cleaning", "Conservatory roof cleaning", "Leaded windows", "Commercial window cleaning"],
    credentials: [
      { label: "Federation of Small Businesses", detail: "Membership shown on the company's website." },
    ],
    summary: "Perfect Window Cleaning Limited cleans windows, frames, sills and doors, conservatory roofs, gutters, fascias and soffits. Its website lists rounds across Southampton, Bitterne, Sholing, Woolston, Hedge End, Botley, Eastleigh, Chandler's Ford, Romsey, Totton, Marchwood, Hythe and Holbury, and into the New Forest and Christchurch, where it has a separate number, 01202 805400.",
    sources: [
      { label: "Company website", href: "https://www.perfect-windows.co.uk/" },
    ],
  },
  {
    slug: "neptune-window-cleaning-ltd",
    trade: "window-cleaners",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Neptune Window Cleaning Ltd",
    area: "hedge-end",
    address: "Botley, SO30",
    phone: "01489 785525",
    website: "https://www.neptunewindowcleaning.co.uk/",
    services: ["Window cleaning", "Gutter cleaning", "Conservatory roof cleaning", "Solar panel cleaning", "Roof, render and patio cleaning"],
    credentials: [
      { label: "IPAF and PASMA", detail: "The company's website shows IPAF and PASMA training for access equipment." },
      { label: "SafeContractor", detail: "Stated on the company's website." },
    ],
    summary: "Neptune Window Cleaning Ltd is based in Botley. Its website lists window, gutter, conservatory roof and solar panel cleaning, roof, render, patio and stone cleaning, and atrium and cladding cleaning for commercial clients, across Southampton and Hampshire.",
    sources: [
      { label: "Company website", href: "https://www.neptunewindowcleaning.co.uk/" },
    ],
  },
  {
    slug: "aqua-cleaning-services",
    trade: "window-cleaners",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Aqua Cleaning Services",
    area: "southampton",
    address: "Southampton",
    phone: "07766 824926",
    website: "https://www.aquacleaningservice.co.uk/",
    services: ["Residential window cleaning", "Gutter vacuum cleaning", "uPVC frame and sill cleaning", "Commercial contract cleaning", "Cherry picker hire"],
    credentials: [
      { label: "Local business", detail: "Says on its website it is based in Southampton with more than 25 years of experience." },
    ],
    summary: "Aqua Cleaning Services is a Southampton window and gutter cleaning business that says it has more than 25 years of experience. Its website lists residential window cleaning, gutter vacuum cleaning, uPVC frame and sill cleaning, commercial contract cleaning, boat cleaning and cherry picker hire along the south coast.",
    sources: [
      { label: "Company website", href: "https://www.aquacleaningservice.co.uk/" },
    ],
  },
  // gardeners: researched 12 December 2026
  {
    slug: "wessex-gardeners-limited",
    trade: "gardeners",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Wessex Gardeners Ltd",
    area: "southampton",
    address: "Bursledon, Southampton, SO31",
    phone: "023 8168 3949",
    website: "https://www.wessexgardeners.co.uk/",
    services: ["Domestic garden maintenance", "Commercial grounds maintenance", "Lawn care and turfing", "Hedges and tree work", "Paving, patios and fencing"],
    credentials: [
      { label: "Trading Standards approved", detail: "Stated on the company's website." },
      { label: "SafeContractor", detail: "Stated on the company's website." },
    ],
    summary: "Wessex Gardeners Ltd (company 04910789) has a registered address in Bursledon and says it has looked after Southampton gardens since 1980. Its website lists domestic and commercial gardening, grounds maintenance including winter gritting, lawn care and turfing, hedges and tree work, landscaping, paving and fencing, across Southampton, Hampshire, West Sussex and Wiltshire.",
    sources: [
      { label: "Company website", href: "https://www.wessexgardeners.co.uk/gardening-services" },
    ],
  },
  {
    slug: "1st-garden-maintenance-ltd",
    trade: "gardeners",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "1st Garden Maintenance Ltd",
    area: "eastleigh",
    address: "Eastleigh, SO50",
    phone: "023 8007 0121",
    website: "https://www.1stgardenmaintenance.co.uk/",
    services: ["Fortnightly garden maintenance", "Lawn mowing", "Hedge trimming", "Weed control", "Border maintenance"],
    credentials: [
      { label: "PA1/PA6 pesticide certificates", detail: "The website says its staff hold PA1 and PA6 certificates for applying weedkillers." },
    ],
    summary: "1st Garden Maintenance Ltd (company 07840763) has a registered office in the SO50 area of Eastleigh. Its website lists fortnightly garden maintenance, lawn mowing from February to November, hedge trimming, weed control and border care, covering Winchester, Chandler's Ford, Romsey, North Baddesley, Hursley, Chilworth, Eastleigh, Southampton and Hedge End.",
    sources: [
      { label: "Company website", href: "https://www.1stgardenmaintenance.co.uk/" },
    ],
  },
  {
    slug: "trymar-garden-maintenance",
    trade: "gardeners",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "TryMar Garden Maintenance",
    area: "southampton",
    address: "Southampton",
    phone: "07833 561288",
    website: "https://www.trymar.co.uk/",
    services: ["Mowing and garden maintenance", "Hedge cutting", "Pruning, planting and weeding", "Fence repairs and painting", "Patio and drive washing", "Garden clearance"],
    credentials: [
      { label: "Local business", detail: "Says on its website it covers Southampton and nearby areas." },
    ],
    summary: "TryMar Garden Maintenance works in Southampton and the surrounding area. Its website lists mowing, hedge cutting, pruning, planting, weeding, gravelling, fence erecting, painting and repairs, patio and drive pressure washing, conservatory cleaning, and garden and house clearance.",
    sources: [
      { label: "Company website", href: "https://www.trymar.co.uk/" },
    ],
  },
  // skip-hire: researched 12 December 2026
  {
    slug: "collard-skip-hire-southampton",
    trade: "skip-hire",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Collard Skip Hire",
    area: "southampton",
    address: "Nursling Recycling Facility, Lee Lane, Nursling, Southampton, SO16 0AD",
    phone: "023 8129 0835",
    website: "https://rcollard.com/skip-hire-southampton/",
    services: ["Skip hire, 4 to 12 yards", "Mini skips", "Skip bags", "Roll-on roll-off containers", "Man and van rubbish removal", "Commercial waste"],
    credentials: [
      { label: "Companies House", detail: "Collard Group Ltd, company 3002310, according to its website." },
    ],
    summary: "Collard Skip Hire is run by Collard Group Ltd (company 3002310) from the Nursling Recycling Facility on Lee Lane, on the north-west edge of Southampton. Its website lists 4, 6, 8 and 12 yard skips with published prices, mini skips, skip bags, roll-on roll-off containers, man and van rubbish removal and commercial waste, and says it has offered skip hire in Southampton since 1994.",
    sources: [
      { label: "Company website", href: "https://rcollard.com/skip-hire-southampton/" },
    ],
  },
  {
    slug: "adams-waste-fareham-skips",
    trade: "skip-hire",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Adams Waste",
    area: "fareham",
    address: "1A Pegham Coppice, Fareham, PO15 6RX",
    phone: "01329 841842",
    website: "https://www.farehamskips.co.uk/",
    services: ["Domestic skip hire", "Commercial skip hire", "Midi to maxi skips", "Waste disposal", "Waste transfer station"],
    credentials: [
      { label: "Licensed waste transfer station", detail: "Stated on the company's website." },
    ],
    summary: "Adams Waste is a family-run skip hire business with a yard at Pegham Coppice, Fareham, that says it started in the mid-1980s. Its website lists domestic and commercial skip hire from midi to maxi sizes and waste disposal through its own licensed transfer station, covering Southampton, Eastleigh, Winchester, Fareham, Gosport and Portsmouth. It also lists 01489 581736.",
    sources: [
      { label: "Company website", href: "https://www.farehamskips.co.uk/" },
    ],
  },
  {
    slug: "romsey-skip-and-bag-hire",
    trade: "skip-hire",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Romsey Skip & Bag Hire",
    area: "romsey",
    address: "Romsey, Hampshire",
    phone: "01794 379016",
    website: "https://www.romseyskipbaghire.co.uk/",
    services: ["Mini, midi and builders skips", "Skip bags", "Garden and household clearance", "Office and shop clearance", "Man and van"],
    credentials: [
      { label: "Waste carrier licence", detail: "The website gives waste carrier licence 133805 and says it is registered with the Environment Agency." },
    ],
    summary: "Romsey Skip & Bag Hire is a family-run business that says it has more than 25 years of experience. Its website lists mini, midi and builders skips, skip bags, garden, household, office and shop clearances, shed dismantling and man and van hire, with delivery within 48 hours, seven days a week. It also lists a Southampton number, 023 8073 7898.",
    sources: [
      { label: "Company website", href: "https://www.romseyskipbaghire.co.uk/" },
    ],
  },
  // handymen: researched 12 December 2026
  {
    slug: "oddjob-handyman-services",
    trade: "handymen",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Oddjob Handyman Services",
    area: "southampton",
    address: "Southampton",
    phone: "023 8000 0234",
    website: "https://oddjobhandymanservices.co.uk/",
    services: ["General handyman work", "Flat-pack assembly", "Painting and decorating", "Carpentry and flooring", "Small plumbing and bathroom jobs"],
    credentials: [
      { label: "Quality Business Awards 2024", detail: "The website says it won Best Handyman in Southampton in the 2024 Quality Business Awards." },
    ],
    summary: "Oddjob Handyman Services is a Southampton handyman business run by a sole operator named Jim. Its website lists general odd jobs, flat-pack assembly, painting and decorating, carpentry, flooring, masonry and small plumbing and bathroom jobs across Southampton, Portsmouth, Fareham, Winchester and Ringwood. Ask before booking any electrical work beyond like-for-like replacements.",
    sources: [
      { label: "Company website", href: "https://oddjobhandymanservices.co.uk/" },
    ],
  },
  {
    slug: "timbafix",
    trade: "handymen",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Timbafix",
    area: "southampton",
    address: "Southampton",
    phone: "07379 631889",
    website: "https://timbafix.com/",
    services: ["Carpentry, skirting and panelling", "Doors and lock fitting", "Flat-pack assembly and wall hanging", "Flooring, fencing and decking", "Property maintenance"],
    credentials: [
      { label: "Insured", detail: "The website says the work is fully insured and guaranteed." },
    ],
    summary: "Timbafix is a handyman and carpentry business covering Southampton, Whiteley, Fareham, Gosport, Eastleigh, Winchester and Romsey. Its website lists skirting, architraves and panelling, internal and external doors, lock fitting, flooring, fencing, decking, flat-pack, wall hanging, blinds, dry lining, painting, jet washing and waste removal, charged by the hour with a one-hour minimum.",
    sources: [
      { label: "Company website", href: "https://timbafix.com/handyman/" },
    ],
  },
  {
    slug: "handyman-in-southampton",
    trade: "handymen",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Handyman In Southampton",
    area: "southampton",
    address: "Southampton",
    phone: "023 8244 9018",
    website: "https://handyman-southampton.com/",
    services: ["Odd jobs and repairs", "Furniture assembly and shelving", "Doors, windows and blinds", "Painting and decorating", "Appliance installation"],
    credentials: [
      { label: "Insured", detail: "The website links to the business's insurance certificate." },
    ],
    summary: "Handyman In Southampton, also called Southampton Maintenance, says it has worked in the city for more than 18 years. Its website lists odd jobs, plumbing and bathroom tasks, doors, windows, blinds and curtains, shelving and custom furniture, painting and decorating, guttering, garden jobs, appliance installation and furniture assembly. It also lists a mobile, 07822 012286.",
    sources: [
      { label: "Company website", href: "https://handyman-southampton.com/odd-jobs-southampton/" },
    ],
  },
  // carpenters: researched 12 December 2026
  {
    slug: "bishops-joinery-ltd",
    trade: "carpenters",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Bishops Joinery Ltd",
    area: "southampton",
    address: "Unit 6, The Sidings Industrial Estate, Hound Road, Netley Abbey, SO31 5QA",
    phone: "023 8045 5445",
    website: "https://www.bishopsjoinery.co.uk/",
    services: ["Bespoke joinery", "Carpentry", "Doors and windows", "Kitchens", "Shopfitting"],
    credentials: [
      { label: "Guild of Master Craftsmen", detail: "Membership shown on the company's website." },
    ],
    summary: "Bishops Joinery Ltd (company 05409660) was founded by Jason Bishop and is based at The Sidings Industrial Estate in Netley Abbey. Its website lists bespoke joinery, carpentry, doors, windows, kitchens and shopfitting for domestic, retail and commercial clients in Southampton and the surrounding area.",
    sources: [
      { label: "Company website", href: "https://www.bishopsjoinery.co.uk/" },
    ],
  },
  {
    slug: "bassett-carpentry-and-construction-ltd",
    trade: "carpenters",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Bassett Carpentry & Construction Ltd",
    area: "southampton",
    address: "Bassett, Southampton, SO16",
    phone: "07795 285495",
    website: "https://bassettcarpentry.co.uk/",
    services: ["Fitted wardrobes", "Staircases and handrails", "Stud walls and partitions", "Decking and garden buildings", "Roofing and loft work"],
    credentials: [
      { label: "Limited company", detail: "Trades as Bassett Carpentry & Construction Ltd, according to its website." },
    ],
    summary: "Bassett Carpentry & Construction Ltd is based in Bassett, Southampton. Its website lists fitted wardrobes, bespoke bunk beds, staircases, handrails, stud partitions, suspended ceilings, kitchens, flooring, decking, summer houses and garden buildings, as well as roofing, skylights, loft ladders, loft conversions and extensions.",
    sources: [
      { label: "Company website", href: "https://bassettcarpentry.co.uk/" },
    ],
  },
  // glaziers: researched 12 December 2026
  {
    slug: "jg-glazing-services",
    trade: "glaziers",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "J.G. Glazing Services",
    area: "southampton",
    address: "Southampton, SO16",
    phone: "023 8026 5026",
    website: "https://jgglazingservices.co.uk/",
    services: ["24-hour emergency glazing", "Misted double glazed units", "Double glazing repairs", "uPVC and composite doors", "Fascias and soffits"],
    credentials: [
      { label: "FENSA", detail: "The company's website shows FENSA approval." },
      { label: "Police approved", detail: "Stated on the company's website." },
    ],
    summary: "J.G. Glazing Services is a Southampton glazier that says it has served the city for more than 30 years. Its website lists 24-hour emergency glazing repairs, misted and steamy unit replacement, double glazing installation and repair, uPVC and composite doors, conservatories, and fascias and soffits, across Southampton, Eastleigh, Chandler's Ford, Romsey and Winchester. It also lists a mobile, 07789 888747.",
    sources: [
      { label: "Company website", href: "https://jgglazingservices.co.uk/" },
    ],
  },
  {
    slug: "samuel-charles-glass-and-glazing-ltd",
    trade: "glaziers",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Samuel Charles Glass and Glazing Ltd",
    area: "southampton",
    address: "Bitterne, Southampton, SO19",
    phone: "023 8111 2910",
    website: "https://www.samuelcharlesglazing.co.uk/",
    services: ["Misted unit replacement", "Emergency boarding up", "Glass supply", "Window and door repairs and spares", "Cat flaps in glass"],
    credentials: [
      { label: "Limited company", detail: "Trades as Samuel Charles Glass and Glazing Ltd, according to its website." },
    ],
    summary: "Samuel Charles Glass and Glazing Ltd is based in Bitterne, Southampton. Its website lists replacement of misted double glazed units, glass supply, uPVC and aluminium windows, sash windows, composite doors, cat flaps fitted in glass, window and door spares and repairs, and emergency boarding up, across Southampton, Eastleigh, Hedge End, Chandler's Ford, Winchester, Fareham and the Waterside.",
    sources: [
      { label: "Company website", href: "https://www.samuelcharlesglazing.co.uk/double-glazing-repairs-eastleigh" },
    ],
  },
  {
    slug: "itchen-glass-and-glazing",
    trade: "glaziers",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Itchen Glass & Glazing",
    area: "southampton",
    address: "Smiths Quay, Hazel Road, Woolston, Southampton, SO19 7GB",
    phone: "023 8044 7075",
    website: "https://itchenglassglazing.co.uk/",
    services: ["Glass repair and replacement", "Failed double glazed units", "Window and door repairs", "Security and acoustic glass", "Glass balustrades"],
    credentials: [
      { label: "Local business", detail: "Gives a Woolston address and landline on its website." },
    ],
    summary: "Itchen Glass & Glazing works from Smiths Quay on Hazel Road in Woolston and says it has more than 30 years of experience. Its website lists residential and commercial glazing, glass repair and replacement including failed sealed units, window and door repairs, integral blinds, smart, security, acoustic and solar control glass, and balustrades, across Southampton, Totton, Eastleigh, Hedge End, Netley and Marchwood.",
    sources: [
      { label: "Company website", href: "https://itchenglassglazing.co.uk/glaziers-southampton/" },
    ],
  },
  // garage-door-specialists: researched 12 December 2026
  {
    slug: "ador-garage-doors",
    trade: "garage-door-specialists",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Ador Garage Doors",
    area: "southampton",
    address: "Southampton",
    phone: "01489 788887",
    website: "https://adorgaragedoors.co.uk/",
    services: ["Garage door repairs", "New up and over, sectional and roller doors", "Electric operators", "Spare parts", "Roller shutter repairs"],
    credentials: [
      { label: "Repairs most makes", detail: "The website lists Henderson, Hormann, Garador, Cardale, Novoferm and other makes." },
    ],
    summary: "Ador Garage Doors says on its website that it is based in Southampton and has served the area for 25 years. It supplies and fits up and over, sectional, roller and side-hinged garage doors and electric operators, repairs most makes including Henderson, Hormann, Garador and Cardale, and sells spare parts online. It covers Hampshire and neighbouring counties.",
    sources: [
      { label: "Company website", href: "https://adorgaragedoors.co.uk/about/" },
    ],
  },
  {
    slug: "access-garage-doors-southampton",
    trade: "garage-door-specialists",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Access Garage Doors (Southampton)",
    area: "eastleigh",
    address: "Unit 1, Rookery Farm, Portsmouth Road, Fisher's Pond, Eastleigh, SO50 7HF",
    phone: "023 8060 0027",
    website: "https://accessgaragedoors.com/",
    services: ["Garage door supply and installation", "Garage door repairs", "Automation", "Front, bifold and sliding doors", "Security shutters"],
    credentials: [
      { label: "Established 1976", detail: "Year stated by the business on its website." },
    ],
    summary: "Access Garage Doors Ltd, founded in 1976 and based in Crawley, has a Southampton branch at Rookery Farm, Fisher's Pond, near Eastleigh, which its website says it took over from Don's Doors. It lists garage door supply, fitting, repair and automation, double door conversions, front, bifold and sliding doors, and security shutters, covering Southampton, Eastleigh, Winchester, Romsey, Fareham and Portsmouth.",
    sources: [
      { label: "Company website", href: "https://accessgaragedoors.com/" },
    ],
  },
  // appliance-repair: researched 12 December 2026
  {
    slug: "nac-domestic-appliances-ltd",
    trade: "appliance-repair",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Appliance Care Southampton (NAC Domestic Appliances Ltd)",
    area: "southampton",
    address: "Southampton",
    phone: "023 8235 5255",
    website: "https://appliancecare-southampton.co.uk/",
    services: ["Washing machine repairs", "Tumble dryer repairs", "Dishwasher repairs", "Oven, cooker and hob repairs", "Fridge freezer repairs"],
    credentials: [
      { label: "Companies House", detail: "NAC (Domestic Appliances) Ltd, company 07531907, according to its website." },
    ],
    summary: "Appliance Care Southampton is the trading name of NAC (Domestic Appliances) Ltd (company 07531907), which describes itself as family run with more than 40 years of experience. Its website lists repairs to washing machines, tumble dryers, dishwashers, cookers, ovens, hobs, fridge freezers and microwaves across Southampton, Eastleigh, Chandler's Ford, Hedge End, Romsey, Totton, Winchester and Lymington.",
    sources: [
      { label: "Company website", href: "https://appliancecare-southampton.co.uk/" },
    ],
  },
  {
    slug: "on-point-appliances",
    trade: "appliance-repair",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "On Point Appliances",
    area: "southampton",
    address: "2 Bridge Road, Woolston, Southampton, SO19 7GQ",
    phone: "023 8019 3265",
    website: "https://onpointappliances.com/",
    services: ["Washing machine repairs", "Dishwasher repairs", "Fridge freezer repairs", "Cooker, oven and hob repairs", "Appliance sales and installation"],
    credentials: [
      { label: "Euronics partner", detail: "Stated on the company's website." },
    ],
    summary: "On Point Appliances is a family-run appliance repair and sales business in Woolston, Southampton. Its website lists repairs to washing machines, washer dryers, tumble dryers, dishwashers, fridge freezers, cookers, ovens, hobs and cooker hoods, plus appliance sales, delivery and installation, across Southampton, Eastleigh, Hedge End, Totton, Hythe, Fareham and Portsmouth.",
    sources: [
      { label: "Company website", href: "https://onpointappliances.com/washing-machine-repairs-southampton/" },
    ],
  },
  // chimney-sweeps: researched 12 December 2026
  {
    slug: "goodfires-chimney-sweeping-ltd",
    trade: "chimney-sweeps",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "GoodFires Chimney Sweeping Ltd",
    area: "southampton",
    address: "Southampton",
    phone: "01489 581371",
    website: "https://www.goodfires.co.uk/",
    services: ["Chimney sweeping", "Bird guards and cowls", "Bird nest removal", "CCTV chimney inspections", "Stove repairs"],
    credentials: [
      { label: "Guild of Master Sweeps", detail: "The company's website says it is registered with the Guild of Master Sweeps." },
    ],
    summary: "GoodFires Chimney Sweeping Ltd (company 08177975) sweeps chimneys for solid fuel, oil and gas appliances and open fires in Southampton and the surrounding area. Its website also lists bird guards and cowls, nest and bee removal, CCTV and drone inspections, tar removal and stove repairs. It also lists a mobile, 07930 899163.",
    sources: [
      { label: "Company website", href: "https://www.goodfires.co.uk/" },
    ],
  },
  {
    slug: "hegg-sweep-and-stoves",
    trade: "chimney-sweeps",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Hegg Sweep & Stoves",
    area: "fareham",
    address: "Fareham, Hampshire",
    phone: "07737 249989",
    website: "https://www.sweepandstoves.com/",
    services: ["Chimney sweeping", "Stove installation", "Bird nest removal", "Cowls and chimney capping", "CCTV chimney and liner inspections"],
    credentials: [
      { label: "HETAS", detail: "The website says the owner is HETAS certified." },
      { label: "NACS", detail: "The website says the owner is certified by the National Association of Chimney Sweeps." },
    ],
    summary: "Hegg Sweep & Stoves sweeps chimneys and installs stoves across Fareham, Southampton, Portsmouth and the rest of Hampshire. Its website lists chimney sweeping, stove installations, bird nest removal, cowl fitting, chimney capping and CCTV inspections of chimneys and liners, with free home visits for estimates.",
    sources: [
      { label: "Company website", href: "https://www.sweepandstoves.com/" },
    ],
  },
  {
    slug: "zoe-elizabeth-sweeps",
    trade: "chimney-sweeps",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Zoe Elizabeth Sweeps",
    area: "eastleigh",
    address: "Eastleigh, SO50",
    phone: "07455 062706",
    website: "https://zesweeps.co.uk/",
    services: ["Chimney sweeping", "Safety checks and smoke testing", "Bird nest removal", "CCTV inspections", "Stove and log burner sweeping"],
    credentials: [
      { label: "NACS", detail: "Membership of the National Association of Chimney Sweeps is stated on the website." },
    ],
    summary: "Zoe Elizabeth Sweeps is a chimney sweep based in Eastleigh. Its website lists sweeping, maintenance and safety checks for log burners, multi-fuel stoves and open fires, bird nest removal, CCTV inspection and smoke testing, across Eastleigh, Southampton, Winchester, Romsey, Chandler's Ford, Hedge End, Fareham and Lyndhurst.",
    sources: [
      { label: "Company website", href: "https://zesweeps.co.uk/" },
    ],
  },
  {
    slug: "mr-sweep-lymington",
    trade: "chimney-sweeps",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Mr Sweep (Lymington)",
    area: "new-forest",
    address: "Lymington, SO41",
    phone: "07971 280906",
    website: "https://www.mrsweeplymington.com/",
    services: ["Traditional and power sweeping", "Chimney testing", "Certificate with every sweep", "Landlord chimney sweeps"],
    credentials: [
      { label: "Guild of Master Sweeps", detail: "Membership stated on the website." },
      { label: "HETAS", detail: "The website says the sweep is HETAS registered." },
    ],
    summary: "Mr Sweep is a chimney sweep based in Lymington covering the New Forest. Its website says chimneys are swept by traditional brush or power sweeping, cleaned and tested, with a certificate issued after every sweep, and it has a page for landlords.",
    sources: [
      { label: "Company website", href: "https://www.mrsweeplymington.com/" },
    ],
  },
  // scaffolders: researched 12 December 2026
  {
    slug: "s-and-k-scaffolding-ltd",
    trade: "scaffolders",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "S&K Scaffolding Ltd",
    area: "eastleigh",
    address: "Lotus House, Deer Park Farm Industrial Estate, Knowle Lane, Horton Heath, Eastleigh, SO50 7DZ",
    phone: "01794 324768",
    website: "https://www.sandkscaffolding.co.uk/",
    services: ["Scaffolding design", "Scaffolding erection", "Scaffolding hire", "Domestic scaffolding", "Commercial scaffolding"],
    credentials: [
      { label: "NASC", detail: "Full contracting member of the National Access & Scaffolding Confederation, according to its website." },
      { label: "CHAS and SafeContractor", detail: "Logos shown on the company's website." },
    ],
    summary: "S&K Scaffolding Ltd (company 4038978) was founded in 1980 and works from Deer Park Farm Industrial Estate at Horton Heath, near Eastleigh. Its website describes scaffolding design, erection and hire for clients across Southampton and the south of England, and says it is a full contracting member of the NASC.",
    sources: [
      { label: "Company website", href: "https://www.sandkscaffolding.co.uk/" },
    ],
  },
  {
    slug: "vision-scaffolding-solutions-limited",
    trade: "scaffolders",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Vision Scaffolding Solutions Limited",
    area: "southampton",
    address: "Unit B2, Empress Park, Empress Road, Southampton, SO14 0JX",
    phone: "023 8022 7088",
    website: "https://www.vision-scaffolding.co.uk/",
    services: ["Domestic scaffolding", "Commercial and industrial scaffolding", "Marine scaffolding", "Temporary roofs", "Solar panel scaffolding"],
    credentials: [
      { label: "NASC", detail: "Member of the National Access and Scaffolding Confederation, according to its website." },
      { label: "CHAS, SafeContractor and CISRS", detail: "Stated on the company's website." },
    ],
    summary: "Vision Scaffolding Solutions Limited (company 8105335) is based at Empress Park in Northam, Southampton, and says it has more than three decades of experience. Its website lists domestic, commercial, industrial, marine, temporary roof, solar panel and specialist scaffolding across Hampshire, Dorset, Wiltshire, Sussex, Surrey, Berkshire and London.",
    sources: [
      { label: "Company website", href: "https://www.vision-scaffolding.co.uk/" },
    ],
  },
  {
    slug: "formula-scaffolding-ltd",
    trade: "scaffolders",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "Formula Scaffolding Ltd",
    area: "hedge-end",
    address: "70 High Street, West End, Southampton, SO30 3DU",
    phone: "023 8046 6900",
    website: "https://formulascaffolding.co.uk/",
    services: ["Commercial scaffolding", "Industrial scaffolding", "Marine scaffolding", "Temporary roofs", "Scaffold design and drawings"],
    credentials: [
      { label: "NASC", detail: "Member of the National Access and Scaffolding Confederation since 2006, according to its website." },
      { label: "CHAS and Constructionline", detail: "Stated on the company's website." },
    ],
    summary: "Formula Scaffolding Ltd was founded in 1991 and has its office on the High Street in West End, Southampton. Its website lists commercial, industrial, marine, historic building and temporary roof scaffolding, and scaffold design with calculations and drawings, and says its workforce holds CISRS and CSCS cards. It also lists a mobile, 07860 829091.",
    sources: [
      { label: "Company website", href: "https://formulascaffolding.co.uk/" },
    ],
  },
  // plasterers: researched 12 December 2026
  {
    slug: "lw-plastering-and-rendering-ltd",
    trade: "plasterers",
    researchedOn: TRADE_FOURTH_RESEARCH_DATE,
    name: "LW Plastering and Rendering Ltd",
    area: "totton",
    address: "Totton, SO40",
    phone: "07894 101017",
    website: "https://lwplasteringandrendering.co.uk/",
    services: ["Thin coat silicone render", "K-Rend", "Monocouche render", "External wall insulation", "Plastering"],
    credentials: [
      { label: "EWI installer", detail: "The website says it is an authorised installer of external wall insulation systems." },
    ],
    summary: "LW Plastering and Rendering Ltd is based in Totton and says it has served domestic and commercial customers for more than 22 years. Its website lists thin coat silicone render, K-Rend, coloured monocouche and spray render, external wall insulation and plastering across Southampton and Hampshire.",
    sources: [
      { label: "Company website", href: "https://lwplasteringandrendering.co.uk/" },
    ],
  },  // Fifth pass (12 December 2026 daily run): thin town pages for tree surgeons, solar and windows
  {
    slug: "wgs-tree-services",
    trade: "tree-surgeons",
    researchedOn: TRADE_FIFTH_RESEARCH_DATE,
    name: "WGS Tree Services",
    area: "fareham",
    address: "Lee Ground, Fareham, PO15",
    phone: "07810 044420",
    website: "https://wgstreeservices.co.uk/",
    services: ["Tree removal and felling", "Tree pruning and crown reduction", "Hedge trimming", "Stump removal", "Site clearance", "Emergency call-outs", "Cabling and bracing"],
    credentials: [
      { label: "NPTC qualified", detail: "Its TrustATrader listing names an NPTC chainsaw qualification." },
      { label: "Insurance on file", detail: "Its TrustATrader listing showed insurance that was checked in June 2026." },
    ],
    summary: "WGS Tree Services gives Lee Ground, between Titchfield and Fareham, as its base on its website. It lists tree removal, pruning, hedge trimming, stump removal, site clearance, tree planting, cabling and bracing, mobile milling and emergency call-outs, and publishes local numbers for Southampton, Hedge End, Portsmouth and Winchester. It also says it covers Salisbury and the New Forest. Ask whether a tree has a preservation order before any work is booked.",
    sources: [
      { label: "Company website", href: "https://wgstreeservices.co.uk/" },
      { label: "TrustATrader profile", href: "https://trustatrader.com/traders/wgs-tree-services-tree-surgeons-east-leigh" },
    ],
  },
  {
    slug: "southern-arboriculture-ltd",
    trade: "tree-surgeons",
    researchedOn: TRADE_FIFTH_RESEARCH_DATE,
    name: "Southern Arboriculture Ltd",
    area: "fareham",
    address: "Southwick, Fareham, PO17",
    phone: "07950 926525",
    website: "https://www.southernarboriculture.co.uk/",
    services: ["Tree felling and pruning", "Hedge cutting and reducing", "Stump grinding", "Tree planting", "Tree inspections and reports", "TPO and conservation area applications", "24-hour emergency call-outs"],
    credentials: [
      { label: "Fareham council contractor list", detail: "Named by Fareham Borough Council on its list of tree contractors under the Tree Maintenance Framework." },
      { label: "Companies House: active", detail: "Southern Arboriculture Ltd (company 12284478) was incorporated on 28 October 2019, with its registered office in Southwick, according to Companies House." },
      { label: "NPTC certified", detail: "The company's website says it is NPTC certified and works to BS 3998:2010." },
    ],
    summary: "Southern Arboriculture Ltd is registered at Companies House (company 12284478) with an office in Southwick, north of Portsdown Hill, and Fareham Borough Council names it on its list of tree contractors. Its website lists felling, pruning, hedge work, stump grinding, planting, site clearance, tree inspections, ash dieback and disease identification, written tree reports, and help with tree preservation order and conservation area applications. It says the director holds a level 4 diploma in arboriculture.",
    sources: [
      { label: "Fareham Borough Council: choosing your arborist", href: "https://www.fareham.gov.uk/planning/trees/arborist.aspx" },
      { label: "Company website", href: "https://www.southernarboriculture.co.uk/" },
      { label: "Companies House record", href: "https://find-and-update.company-information.service.gov.uk/company/12284478" },
    ],
  },
  {
    slug: "jn-treecare",
    trade: "tree-surgeons",
    researchedOn: TRADE_FIFTH_RESEARCH_DATE,
    name: "JN Treecare",
    area: "fareham",
    address: "Stubbington, Fareham, PO14",
    phone: "07738 388726",
    website: "https://www.jntreecare.co.uk/",
    services: ["Tree pruning and canopy work", "Tree removal", "Woodland management", "Development site tree work", "Tree consultancy"],
    credentials: [
      { label: "Fareham council contractor list", detail: "Named by Fareham Borough Council on its list of tree contractors under the Tree Maintenance Framework." },
      { label: "Lantra and City & Guilds", detail: "Shown on the company's website, which also says it works to BS 3998 and holds public and employer's liability insurance." },
    ],
    summary: "JN Treecare is based in Stubbington, according to its website, and Fareham Borough Council names it on its list of tree contractors. The website lists canopy work such as pruning and crown reduction, tree removal, woodland services, tree work for development sites and consultancy, and says the firm works to the British Standard for tree work, BS 3998. Ask for proof of insurance and whether the tree is protected before work starts.",
    sources: [
      { label: "Fareham Borough Council: choosing your arborist", href: "https://www.fareham.gov.uk/planning/trees/arborist.aspx" },
      { label: "Company website", href: "https://www.jntreecare.co.uk/" },
    ],
  },
  {
    slug: "c2-renewable-solutions-ltd",
    trade: "solar-installers",
    researchedOn: TRADE_FIFTH_RESEARCH_DATE,
    name: "C2 Renewable Solutions Ltd",
    area: "eastleigh",
    address: "Horton Heath, Eastleigh, SO50",
    phone: "023 8111 2296",
    website: "https://www.c2renewablesolutions.co.uk/",
    services: ["Solar panel installation", "Battery storage", "EV chargers", "Solar servicing and repairs", "Commercial solar"],
    credentials: [
      { label: "MCS certified", detail: "MCS is shown on the company's website and on its Checkatrade profile." },
      { label: "NAPIT", detail: "Shown on the company's website and Checkatrade profile." },
      { label: "RECC", detail: "The company's website shows Renewable Energy Consumer Code membership." },
    ],
    summary: "C2 Renewable Solutions Ltd is listed on Checkatrade as based in Horton Heath, Eastleigh. Its website lists solar panel systems for homes and businesses, battery storage including Tesla Powerwall, EV chargers and finance through a credit broker, and covers Hampshire and the Isle of Wight. Ask for the MCS certificate number and the battery and inverter warranties in writing.",
    sources: [
      { label: "Company website", href: "https://www.c2renewablesolutions.co.uk/" },
      { label: "Checkatrade profile", href: "https://www.checkatrade.com/trades/c2renewablesolutionsltd" },
    ],
  },
  {
    slug: "advanced-exterior-plastics-ltd",
    trade: "window-and-door-fitters",
    researchedOn: TRADE_FIFTH_RESEARCH_DATE,
    name: "Advanced Exterior Plastics Ltd",
    area: "eastleigh",
    address: "168 Fair Oak Road, Eastleigh, SO50 8HA",
    phone: "023 8069 2447",
    website: "https://www.advancedexteriorplastics.co.uk/",
    services: ["Double and triple glazed windows", "Composite, bi-fold, French and patio doors", "Conservatories and orangeries", "Replacement conservatory roofs", "Fascias, soffits and guttering", "Double glazing repairs"],
    credentials: [
      { label: "FENSA", detail: "The company's website gives FENSA registration 30945." },
      { label: "Which? Trusted Trader", detail: "Listed as endorsed by Which? Trusted Traders when this profile was researched." },
      { label: "Trading since 1997", detail: "Year stated on its Which? Trusted Traders listing." },
    ],
    summary: "Advanced Exterior Plastics Ltd (company 06408505) gives 168 Fair Oak Road, Eastleigh, as its address and says it has traded since 1997. Its website and Which? Trusted Traders listing cover uPVC and aluminium windows, composite, bi-fold, French and patio doors, conservatories, replacement conservatory roofs, fascias, soffits and guttering, cladding and repairs, across Eastleigh, Southampton, Winchester and Romsey.",
    sources: [
      { label: "Which? Trusted Traders listing", href: "https://trustedtraders.which.co.uk/businesses/advanced-exterior-plastics-ltd/" },
      { label: "Company website", href: "https://www.advancedexteriorplastics.co.uk/" },
    ],
  },
  {
    slug: "clearview-window-systems-ltd",
    trade: "window-and-door-fitters",
    researchedOn: TRADE_FIFTH_RESEARCH_DATE,
    name: "Clearview Window Systems Ltd",
    area: "southampton",
    address: "Acorn Industrial Estate, 137a Warren Avenue, Shirley, Southampton, SO16 6AF",
    phone: "023 8078 6004",
    website: "https://www.clearviewsystemsltd.com/",
    services: ["uPVC and aluminium windows", "Composite, French, patio and bi-fold doors", "Conservatories and porches", "Secondary glazing", "Glass replacement"],
    credentials: [
      { label: "Companies House: active", detail: "Clearview Window Systems Limited (company 03398769) was incorporated on 30 June 1997, according to Companies House." },
      { label: "FENSA", detail: "Listed on its Checkatrade profile as self-certified by the business." },
    ],
    summary: "Clearview Window Systems Ltd (company 03398769) is based on the Acorn Industrial Estate off Warren Avenue in Shirley, Southampton, and says on its website that it was established in 1997. It covers windows, doors, conservatories and porches, and its Checkatrade profile adds secondary glazing, bay windows, stable doors, glass replacement and repairs. Ask for the FENSA certificate when the job is finished.",
    sources: [
      { label: "Company website", href: "https://www.clearviewsystemsltd.com/" },
      { label: "Companies House record", href: "https://find-and-update.company-information.service.gov.uk/company/03398769" },
      { label: "Checkatrade profile", href: "https://www.checkatrade.com/trades/clearviewwindowsystems" },
    ],
  },
  {
    slug: "crofton-windows",
    trade: "window-and-door-fitters",
    researchedOn: TRADE_FIFTH_RESEARCH_DATE,
    name: "Crofton Windows & Conservatories",
    area: "fareham",
    address: "Fareham, Hampshire",
    phone: "01329 663901",
    website: "https://www.croftonwindows.co.uk/",
    services: ["uPVC, aluminium and hardwood windows", "Double glazed doors", "Conservatories", "Fascias and soffits", "Carports and canopies", "Sealed unit replacement"],
    credentials: [
      { label: "FENSA", detail: "FENSA logo shown on the company's website." },
      { label: "Guarantees", detail: "The website states a 10-year guarantee on windows and 5 years on sealed glass units." },
    ],
    summary: "Crofton Windows & Conservatories is a Fareham business, according to its website and its Checkatrade profile, which shows membership since 2012. It lists uPVC, aluminium and hardwood windows, double glazed doors, lean-to, Victorian, Edwardian and gable-end conservatories, uPVC fascias and soffits, carports, canopies and replacement sealed units. No street address is published, so ask where the firm is based when you get a quote.",
    sources: [
      { label: "Company website", href: "https://www.croftonwindows.co.uk/" },
      { label: "Checkatrade profile", href: "https://www.checkatrade.com/trades/croftonwindows" },
    ],
  },
  {
    slug: "forest-edge-home-improvements-ltd",
    trade: "window-and-door-fitters",
    researchedOn: TRADE_FIFTH_RESEARCH_DATE,
    name: "Forest Edge Home Improvements Ltd",
    area: "new-forest",
    address: "62-64 South Street, Pennington, Lymington, SO41 8DX",
    phone: "01425 541100",
    website: "https://www.forestedgehomeimprovements.com/",
    services: ["Aluminium, uPVC, timber and sash windows", "Composite, bi-fold, French and patio doors", "Conservatories and orangeries", "Tiled conservatory roofs", "Fascias, soffits and guttering"],
    credentials: [
      { label: "Which? Trusted Trader", detail: "Listed as endorsed by Which? Trusted Traders when this profile was researched." },
      { label: "Approved Solidor installer", detail: "Listed on Solidor's installer finder." },
    ],
    summary: "Forest Edge Home Improvements Ltd is based on South Street in Pennington, Lymington. Its Which? Trusted Traders listing covers aluminium, uPVC, timber and sash windows, double and triple glazing, composite, bi-fold, French and patio doors, conservatories, tiled conservatory roofs, orangeries, glass extensions and rooflines, and names Hampshire, Dorset, Lymington, Christchurch, Bournemouth and Southampton among the areas covered. It is also in the builder catalogue for extensions.",
    sources: [
      { label: "Which? Trusted Traders listing", href: "https://trustedtraders.which.co.uk/businesses/forest-edge-home-improvements-ltd/" },
      { label: "Solidor installer finder", href: "https://www.solidor.co.uk/installer-results/?search_installer=Eastleigh#installers" },
    ],
    builderSlug: "forest-edge-home-improvements-ltd",
  },
  {
    slug: "clear-vision-window-cleaning-ltd",
    trade: "window-cleaners",
    researchedOn: TRADE_FIFTH_RESEARCH_DATE,
    name: "Clear Vision Window Cleaning Ltd",
    area: "romsey",
    address: "Unit 1, Fernacre Business Park, Budds Lane, Romsey, SO51 0HA",
    phone: "023 8047 7912",
    website: "https://www.clearvisionservices.co.uk/",
    services: ["Window cleaning", "Gutter clearance", "Fascia, soffit and conservatory roof cleaning", "Jet and soft washing", "Solar panel cleaning", "Commercial and office cleaning"],
    credentials: [
      { label: "Companies House", detail: "The company's website gives company number 09395179." },
      { label: "CHAS", detail: "Listed on its Checkatrade profile as self-certified by the business." },
    ],
    summary: "Clear Vision Window Cleaning Ltd (company 09395179) gives its head office as Fernacre Business Park on Budds Lane, Romsey. Its website lists residential and commercial window cleaning, gutter clearance, cleaning of fascias, soffits and conservatory roofs, jet and soft washing and office cleaning, and names areas across Southampton, Eastleigh, Chandler's Ford, Totton, Hythe, Hedge End, Hamble, Warsash, Fareham and Gosport. It also publishes a freephone number, 0800 567 7169.",
    sources: [
      { label: "Company website", href: "https://www.clearvisionservices.co.uk/" },
      { label: "Checkatrade profile", href: "https://www.checkatrade.com/trades/clearvisionwindowcleaningltd" },
    ],
  },
  {
    slug: "ml-carpets-and-flooring-ltd",
    trade: "flooring-fitters",
    researchedOn: TRADE_FIFTH_RESEARCH_DATE,
    name: "ML Carpets & Flooring Ltd",
    area: "totton",
    address: "223 Salisbury Road, Totton, Southampton, SO40 3PF",
    phone: "023 8036 7098",
    website: "https://mlcarpets.direct/",
    services: ["Carpet supply and fitting", "Vinyl flooring", "Luxury vinyl tiles (LVT)", "Underlay and accessories", "Subfloor preparation", "Carpet whipping"],
    credentials: [
      { label: "Companies House: active", detail: "ML Carpets & Flooring Limited (company 05160873) was incorporated on 23 June 2004 at 223 Salisbury Road, Totton, according to Companies House." },
      { label: "Family run since 1987", detail: "Year stated by the business on its website." },
    ],
    summary: "ML Carpets & Flooring Ltd has a showroom at 223 Salisbury Road, Totton, and is registered there at Companies House (company 05160873). Its website says the business has been family run since 1987 and sells carpets, vinyl and luxury vinyl tiles, with underlay, subfloor preparation and carpet whipping, measured and fitted by its own team. Free samples can be collected from the showroom, and it delivers around Southampton.",
    sources: [
      { label: "Company website", href: "https://mlcarpets.direct/" },
      { label: "Companies House record", href: "https://find-and-update.company-information.service.gov.uk/company/05160873" },
    ],
  },
  {
    slug: "locks-heath-removals-ltd",
    trade: "removals",
    researchedOn: TRADE_FIFTH_RESEARCH_DATE,
    name: "Locks Heath Removals Ltd",
    area: "hedge-end",
    address: "Grove Farm, Upper Northam Drive, Hedge End, Southampton, SO30 4BG",
    phone: "023 8044 4319",
    website: "https://www.locksheathremovals.co.uk/",
    services: ["House removals", "Office and business moves", "Storage", "Packing materials", "Crate hire"],
    credentials: [
      { label: "Which? Trusted Trader", detail: "Listed as endorsed by Which? Trusted Traders when this profile was researched." },
      { label: "Companies House: active", detail: "Locks Heath Removals Limited (company 08332100) was incorporated on 14 December 2012, according to Companies House." },
    ],
    summary: "Locks Heath Removals Ltd (company 08332100) runs its yard office at Grove Farm on Upper Northam Drive, Hedge End, according to its website, which says it has moved Hampshire households for more than 30 years. It lists household and office removals, storage and packing materials, and its Which? Trusted Traders listing names Southampton, Winchester, Fareham, Stubbington, Hedge End and Warsash among the areas covered, along with longer moves across England.",
    sources: [
      { label: "Company website", href: "https://www.locksheathremovals.co.uk/" },
      { label: "Which? Trusted Traders listing", href: "https://trustedtraders.which.co.uk/businesses/locks-heath-removals/" },
    ],
  },
  {
    slug: "fosters-tree-surgeons-ltd",
    trade: "tree-surgeons",
    researchedOn: TRADE_SIXTH_RESEARCH_DATE,
    name: "Fosters Tree Surgeons Ltd",
    area: "southampton",
    address: "West End, Southampton, SO18",
    phone: "07770 873509",
    website: "https://www.fosterstreesurgeonsltd.co.uk/",
    services: ["Tree surgery and pruning", "Crown thinning, lifting and reduction", "Tree felling and removal", "Stump grinding", "Hedge trimming and removal", "Deadwood removal"],
    credentials: [
      { label: "Companies House", detail: "Fosters Tree Surgeons Ltd (company 05182322) was incorporated on 19 July 2004, according to Companies House." },
      { label: "NPTC tree surgery (CS39)", detail: "Shown as verified on its Checkatrade profile." },
    ],
    summary: "Fosters Tree Surgeons Ltd is a tree surgery firm based in West End, Southampton, and is registered at Companies House as company 05182322. Its website lists tree surgery, crown thinning, lifting and reductions, felling and removal, stump grinding, hedge trimming and deadwood removal for homes and businesses, and names Southampton, Eastleigh, Fareham, the New Forest and Romsey among the areas it covers. Its Checkatrade profile says the business was established in 1996.",
    sources: [
      { label: "Company website", href: "https://www.fosterstreesurgeonsltd.co.uk/" },
      { label: "Checkatrade profile", href: "https://www.checkatrade.com/trades/FostersTreeSurgeons" },
      { label: "Companies House search", href: "https://find-and-update.company-information.service.gov.uk/search/companies?q=fosters+tree+surgeons" },
    ],
  },
  {
    slug: "advanced-appliance-care",
    trade: "appliance-repair",
    researchedOn: TRADE_SIXTH_RESEARCH_DATE,
    name: "Advanced Appliance Care",
    area: "southampton",
    address: "Southampton, SO19",
    phone: "023 8098 2855",
    website: "https://www.advancedappliancecare.co.uk/",
    services: ["Washing machine and washer dryer repair", "Tumble dryer repair", "Dishwasher repair", "Fridge freezer repair", "Oven, cooker and extractor hood repair", "Miele commercial appliance repair"],
    credentials: [
      { label: "Sole trader", detail: "Its website says it trades as Matthew Roberts t/a Advanced Appliance Care; Checkatrade lists it as a sole trader." },
      { label: "Over 25 years' experience", detail: "Stated by the business on its website." },
    ],
    summary: "Advanced Appliance Care is a Southampton domestic appliance repair business run by Matthew Roberts. Its website lists repairs to washing machines, washer dryers, tumble dryers, dishwashers, fridge freezers, ovens, cookers and extractor hoods from brands including Bosch, Hotpoint, Miele, Neff, Beko, Zanussi, AEG and Siemens, and covers SO and mainland PO postcodes. It also lists local numbers for Portsmouth (023 9298 4553), Winchester (01962 658750) and Romsey (01794 840005).",
    sources: [
      { label: "Company website", href: "https://www.advancedappliancecare.co.uk/" },
      { label: "Checkatrade profile", href: "https://www.checkatrade.com/trades/AdvancedApplianceCare" },
      { label: "Whitegoods Help engineer list", href: "https://www.whitegoodshelp.co.uk/engineers/southampton" },
    ],
  },
  {
    slug: "wellness-bathrooms-by-pipescenes",
    trade: "bathroom-fitters",
    researchedOn: TRADE_SIXTH_RESEARCH_DATE,
    name: "Wellness Bathrooms by Pipescenes",
    area: "eastleigh",
    address: "Unit 3, M3 Trade Park, Manor Way, Eastleigh, SO50 9YA",
    phone: "023 8055 7555",
    website: "https://www.wellnessbathrooms.co.uk/",
    services: ["Bathroom showroom", "Bathroom design", "Supply only, or design and supply", "Full bathroom installation, project managed", "Shower enclosures, steam rooms and towel rails", "Plumbing trade counter and spare parts"],
    credentials: [
      { label: "Companies House", detail: "Pipe Scenes Ltd (company 06549890) was incorporated on 31 March 2008 and is registered at Unit 3, Manor Way, Eastleigh, according to Companies House." },
    ],
    summary: "Wellness Bathrooms is the bathroom showroom of Pipe Scenes Ltd (company 06549890) at the M3 Trade Park on Manor Way, Eastleigh. Its website offers supply only, design and supply, or full bathroom installations project managed by the business, with baths, basins, tiles, shower enclosures, towel rails and steam rooms. It also runs a trade counter for plumbing fittings and spare parts, and says its staff have over 75 years' combined experience in plumbing and heating.",
    sources: [
      { label: "Company website", href: "https://www.wellnessbathrooms.co.uk/" },
      { label: "Capietra stockist listing", href: "https://capietra.com/store-locator/capietra-stockist-pipescenes/" },
      { label: "Companies House search", href: "https://find-and-update.company-information.service.gov.uk/search/companies?q=pipescenes" },
    ],
  },
  {
    slug: "ideal-window-solutions-ltd",
    trade: "window-and-door-fitters",
    researchedOn: TRADE_SIXTH_RESEARCH_DATE,
    name: "Ideal Window Solutions Ltd",
    area: "fareham",
    address: "The Unity Building, Fort Fareham Industrial Estate, Newgate Lane, Fareham, PO14 1AH",
    phone: "0800 731 8761",
    website: "https://www.idealwindowsolutions.co.uk/",
    services: ["uPVC, timber and aluminium windows", "Front, French, sliding patio and bifold doors", "Composite doors", "Conservatories, orangeries and roof lanterns", "Porches and verandas", "Window, door and conservatory repairs"],
    credentials: [
      { label: "Companies House: active", detail: "Ideal Window Solutions Limited (company 03623785) was incorporated on 28 August 1998 and is registered at Fort Fareham, according to Companies House." },
      { label: "DGCOS and Assure Certified", detail: "Logos shown on the company's website." },
    ],
    summary: "Ideal Window Solutions Ltd (company 03623785) has its head office at the Unity Building on the Fort Fareham Industrial Estate and a second showroom in Chichester. Its website lists double glazed windows in uPVC, timber and aluminium, front, French, sliding patio, bifold and composite doors, conservatories, orangeries, roof lanterns, porches and repairs, and says it has over 30 years' experience. It covers Hampshire and West Sussex, naming Southampton, Winchester, Portsmouth and Basingstoke.",
    sources: [
      { label: "Company website", href: "https://www.idealwindowsolutions.co.uk/" },
      { label: "Companies House record", href: "https://find-and-update.company-information.service.gov.uk/company/03623785" },
      { label: "Checkatrade profile", href: "https://www.checkatrade.com/trades/idealwindowsolutionsfareham1074735" },
    ],
  },
  {
    slug: "hds-windows-and-doors",
    trade: "window-and-door-fitters",
    researchedOn: TRADE_SIXTH_RESEARCH_DATE,
    name: "HDS Windows & Doors",
    area: "fareham",
    address: "Fareham, Hampshire",
    phone: "07938 133246",
    website: "https://hdswindowsanddoors.co.uk/",
    services: ["uPVC windows", "Composite front doors", "Patio and bifold doors", "Conservatories and roof lanterns", "Aluminium windows and doors", "Canopies, fascias, guttering and repairs"],
    credentials: [
      { label: "FENSA registered (43815)", detail: "Registration number given on the company's website; its TrustATrader profile also lists FENSA." },
    ],
    summary: "HDS Windows & Doors is a Fareham window and door installer run by Joe Shaw, according to its TrustATrader profile. Its website lists uPVC windows, composite front doors, patio and bifold doors, conservatories and roof lanterns, aluminium windows and doors, canopies, fascias, guttering and repairs, and covers Fareham, Portsmouth, Havant, Gosport, Southampton and Winchester. No street address was published in the sources we found.",
    sources: [
      { label: "Company website", href: "https://hdswindowsanddoors.co.uk/" },
      { label: "TrustATrader profile", href: "https://www.trustatrader.com/traders/hds-windows-and-doors-upvc-windows-fareham" },
    ],
  },
  {
    slug: "oakwood-carpentry-and-maintenance",
    trade: "carpenters",
    researchedOn: TRADE_SIXTH_RESEARCH_DATE,
    name: "Oakwood Carpentry & Maintenance",
    area: "eastleigh",
    address: "Chandler's Ford, Eastleigh, SO53",
    phone: "07985 617712",
    website: "",
    services: ["Carpentry and joinery", "Internal and external timber doors", "Staircases, handrails and spindles", "Built-in furniture and kitchen cabinets", "Laminate and wood flooring", "Furniture repair and general maintenance"],
    credentials: [
      { label: "Which? Trusted Trader", detail: "Listed on Which? Trusted Traders when this profile was researched." },
      { label: "Over 30 years' experience", detail: "Stated on its Which? Trusted Traders profile." },
    ],
    summary: "Oakwood Carpentry & Maintenance is a Chandler's Ford carpentry business listed on Which? Trusted Traders. Its profile lists carpentry and joinery, timber doors, staircases, handrails and spindles, skirting, built-in furniture, kitchen cabinets, laminate and wood flooring, furniture repair and loft conversions, and covers Chandler's Ford, Eastleigh, Romsey and Winchester. It also gives a landline, 023 8000 8008.",
    sources: [
      { label: "Which? Trusted Traders profile", href: "https://trustedtraders.which.co.uk/businesses/oakwood-carpentry-maintenance/" },
    ],
  },
  {
    slug: "shakespeare-carpentry",
    trade: "carpenters",
    researchedOn: TRADE_SIXTH_RESEARCH_DATE,
    name: "Shakespeare Carpentry",
    area: "eastleigh",
    address: "Eastleigh, SO50",
    phone: "07979 407733",
    website: "https://www.shakespearecarpentry.com/",
    services: ["Internal and fire doors", "Timber front, French and bi-fold doors", "Loft ladders and loft boarding", "Stair spindles and handrails", "Fencing and gates", "General carpentry and joinery"],
    credentials: [
      { label: "Which? Trusted Trader", detail: "Listed on Which? Trusted Traders when this profile was researched." },
      { label: "Registered waste carrier", detail: "Stated on its Which? Trusted Traders profile." },
    ],
    summary: "Shakespeare Carpentry is an Eastleigh carpenter listed on Which? Trusted Traders, run by Alister, who has over 20 years' experience according to the profile. It lists internal, fire, French, bi-fold and timber front doors, loft ladders and boarding, stair spindle and handrail replacement, fencing and gates and general joinery, with labour-only or full service, and covers Eastleigh, Fareham and surrounding SO postcodes.",
    sources: [
      { label: "Which? Trusted Traders profile", href: "https://trustedtraders.which.co.uk/businesses/shakespeare-carpentry/" },
      { label: "Company website", href: "https://www.shakespearecarpentry.com/" },
    ],
  },
  {
    slug: "carpentry-services-timsbury",
    trade: "carpenters",
    researchedOn: TRADE_SIXTH_RESEARCH_DATE,
    name: "Carpentry Services",
    area: "romsey",
    address: "Unit B1, Hunt's Farm, Rudd Lane, Timsbury, Romsey, SO51 0NU",
    phone: "07770 757207",
    website: "https://www.southamptoncarpentry.com/",
    services: ["Carpentry and joinery", "Timber, French and front doors", "Timber windows and glazing", "Cabinet making", "Garage door repair and installation", "Period joinery and furniture repairs"],
    credentials: [
      { label: "Which? Trusted Trader", detail: "Listed on Which? Trusted Traders when this profile was researched." },
      { label: "Sole trader for about 15 years", detail: "Stated on its Which? Trusted Traders profile, with over 30 years' experience as a carpenter." },
    ],
    summary: "Carpentry Services is a carpentry and joinery business with a workshop at Hunt's Farm on Rudd Lane, Timsbury, near Romsey, listed on Which? Trusted Traders. It lists timber, French and front doors, timber windows and glazing, cabinet making, garage door repair and installation, furniture repairs and period joinery, and covers Southampton, Eastleigh, Romsey, Winchester, the New Forest, Totton, Hedge End and Salisbury.",
    sources: [
      { label: "Which? Trusted Traders profile", href: "https://trustedtraders.which.co.uk/businesses/carpentry-services/" },
      { label: "Company website", href: "https://www.southamptoncarpentry.com/" },
    ],
  },
  {
    slug: "cp-carpentry-and-flooring",
    trade: "flooring-fitters",
    researchedOn: TRADE_SIXTH_RESEARCH_DATE,
    name: "CP Carpentry & Flooring",
    area: "hedge-end",
    address: "Southampton, SO30",
    phone: "07476 972763",
    website: "",
    services: ["Carpet supply and fitting", "Luxury vinyl tiles (LVT)", "Laminate, wood and hardwood flooring", "Tile flooring", "Floor levelling"],
    credentials: [
      { label: "TrustATrader member (TT33700)", detail: "TrustATrader says it checked identity, address and customer references; insurance shown as verified in October 2026." },
      { label: "20 years' experience", detail: "Stated on its TrustATrader profile." },
    ],
    summary: "CP Carpentry & Flooring is a sole trader flooring fitter in the SO30 area around Hedge End, listed on TrustATrader. Its profile lists carpet supply and fitting, luxury vinyl tiles, laminate, wood and hardwood flooring, tile flooring and floor levelling, and says the fitter has 20 years' experience. No website or street address was published in the sources we found.",
    sources: [
      { label: "TrustATrader profile", href: "https://www.trustatrader.com/traders/cp-carpentry-flooring-carpet-fitters-hedge-end-and-hamble" },
      { label: "TrustATrader carpet fitters in Southampton", href: "https://www.trustatrader.com/carpet-fitters-in-southampton" },
    ],
  },
  // Thin-trade fill: researched 13 December 2026 (see research/trades-2026-12-13b.md)
  {
    slug: "roost-heating-winchester",
    trade: "heating-engineers",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "ROOST (Roost Services Ltd)",
    area: "winchester",
    address: "Unit 8, Suite 3, Four Dells Farm, Poles Lane, Winchester, SO21 2DY",
    phone: "01962 217917",
    website: "https://roostheating.co.uk/",
    services: ["Gas and LPG boiler installation", "Boiler servicing and repair", "Air source heat pumps", "Underfloor heating", "Smart heating controls"],
    credentials: [
      { label: "Gas Safe registered", detail: "Stated on the company's website. Ask for the engineer's Gas Safe number and check it on the register." },
      { label: "MCS certified heat pump installer", detail: "Stated on the company's website." },
      { label: "Worcester Bosch accredited installer", detail: "Stated on the company's website." },
    ],
    summary: "ROOST is the trading name of Roost Services Ltd (company 10594775), based at Four Dells Farm on Poles Lane near Winchester. Its website lists new gas and LPG boilers, boiler servicing and repair, heat pumps and heat pump servicing, underfloor heating, air conditioning and smart controls, and covers Winchester, Kings Worthy, Alresford, Chandler's Ford, Romsey and Stockbridge. It also says it is TrustMark registered.",
    sources: [
      { label: "Company website", href: "https://roostheating.co.uk/" },
    ],
  },
  {
    slug: "jps-plumbing-gas-and-electrical",
    trade: "heating-engineers",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "JPS Plumbing, Gas & Electrical",
    area: "winchester",
    address: "Winchester, SO22",
    phone: "01962 448013",
    website: "https://jpsplumbingandelectrical.co.uk/",
    services: ["Combi, system and regular boiler installation", "Boiler servicing", "Boiler breakdowns and repairs", "Gas safety certificates", "Unvented hot water cylinders"],
    credentials: [
      { label: "Gas Safe registered engineers", detail: "Stated on the company's website. Ask for the engineer's Gas Safe number before any gas work." },
      { label: "Limited company", detail: "JPS Plumbing (Winchester) Limited, company 09011555, is active on Companies House with a Winchester registered office." },
    ],
    summary: "JPS Plumbing, Gas & Electrical is the trading name of JPS Plumbing (Winchester) Limited (company 09011555), registered in Winchester. Its website lists combi, system and regular boiler installation and replacement, servicing, breakdown repairs, gas safety certificates and unvented cylinders, and covers Winchester, Eastleigh, Southampton, Romsey, Chandler's Ford, Fareham and Whiteley. It also gives a Southampton number, 023 8173 3139.",
    sources: [
      { label: "Company website", href: "https://jpsplumbingandelectrical.co.uk/services/boiler-installations/eastleigh/" },
      { label: "Companies House", href: "https://find-and-update.company-information.service.gov.uk/company/09011555" },
    ],
  },
  {
    slug: "emit-heat",
    trade: "heating-engineers",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "Emit Heat Ltd",
    area: "southampton",
    address: "Southampton, SO15",
    phone: "07495 438159",
    website: "https://emitheat.com/",
    services: ["Boiler installation", "Boiler servicing and repairs", "Radiators and underfloor heating", "Power flushing", "Heating controls", "Gas safety inspections"],
    credentials: [
      { label: "Limited company", detail: "Emit Heat Limited, company 15134860, incorporated in September 2023 with a Southampton SO15 address on Companies House." },
    ],
    summary: "Emit Heat Ltd (company 15134860) is a heating company registered in Southampton. Its website lists boiler, radiator and underfloor heating installation, gas cooker fitting, boiler servicing and repairs, power flushing, heating controls, hot water systems, gas leak repairs and gas safety inspections, and covers Southampton, Chandler's Ford, Eastleigh, Romsey, Totton, Winchester and West End. Ask for the engineer's Gas Safe number before any gas work.",
    sources: [
      { label: "Company website", href: "https://emitheat.com/services" },
      { label: "Companies House search", href: "https://find-and-update.company-information.service.gov.uk/search/companies?q=emit+heat" },
    ],
  },
  {
    slug: "hydro-heat-south",
    trade: "heating-engineers",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "Hydro Heat South Ltd",
    area: "new-forest",
    address: "Lyndhurst, SO43",
    phone: "023 8028 3921",
    website: "https://hydroheat.uk/",
    services: ["Oil and gas boiler installation", "Oil and gas boiler servicing", "Aga and Rayburn servicing and repair", "Landlord gas safety certificates", "Gas appliance servicing"],
    credentials: [
      { label: "Gas Safe registered engineers", detail: "Stated on the company's website. Ask for the engineer's Gas Safe number, or OFTEC registration for oil work." },
      { label: "Vaillant Advance Plus installer", detail: "Stated on the company's website." },
    ],
    summary: "Hydro Heat South Ltd (company 14247211) is a heating firm based in Lyndhurst. Its website lists oil and gas boiler installation and servicing, servicing of other gas appliances, Aga and Rayburn service and repair, landlord gas safety certificates and boiler cover, with installations across the New Forest and servicing across the New Forest and Hampshire.",
    sources: [
      { label: "Company website", href: "https://hydroheat.uk/about/" },
      { label: "Companies House search", href: "https://find-and-update.company-information.service.gov.uk/search/companies?q=hydro+heat+south" },
    ],
  },
  {
    slug: "advanced-hampshire-heating",
    trade: "heating-engineers",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "Advanced Hampshire Heating",
    area: "fareham",
    address: "Fareham, Hampshire",
    phone: "023 9298 3471",
    website: "https://advancedhampshireheating.co.uk/",
    services: ["Boiler installation", "Boiler servicing and repair", "Gas safety checks", "System flushing", "Smart thermostat installation"],
    credentials: [
      { label: "Gas Safe registered", detail: "Stated on the company's website. Ask for the engineer's Gas Safe number and check it on the register." },
      { label: "Worcester Bosch accredited installer", detail: "Stated on the company's website." },
    ],
    summary: "Advanced Hampshire Heating is a Fareham heating firm that says it covers Fareham and a 10-mile radius. Its website lists boiler installation, servicing and repair, gas safety checks, system flushing and smart thermostat installation, with engineers trained on Worcester Bosch, Vaillant, Ideal and Viessmann boilers. No street address or company number was published in the source we found.",
    sources: [
      { label: "Company website", href: "https://advancedhampshireheating.co.uk/about-us/" },
    ],
  },
  {
    slug: "smh-plumbing-and-heating",
    trade: "heating-engineers",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "SMH Plumbing and Heating Ltd",
    area: "southampton",
    address: "Southampton, Hampshire",
    phone: "07307 238505",
    website: "",
    services: ["Boiler installation, servicing and repair", "Central heating upgrades", "Radiators", "Unvented systems and hot water cylinders", "Power flushing", "Landlord certificates"],
    credentials: [
      { label: "Gas Safe registered", detail: "Stated on its TrustATrader profile. Ask for the engineer's Gas Safe number." },
      { label: "TrustATrader member (TT31459)", detail: "TrustATrader says it checked identity, address and references; verified September 2025." },
    ],
    summary: "SMH Plumbing and Heating Ltd (company 12632239, registered at Netley Abbey) is a Southampton heating and plumbing firm listed on TrustATrader. Its profile lists boiler servicing, repair, installation and breakdowns, power flushing, central heating maintenance and upgrades, radiators, unvented systems, hot water cylinders and landlord certificates, covering Hampshire and Dorset.",
    sources: [
      { label: "TrustATrader profile", href: "https://www.trustatrader.com/traders/smh-plumbing-and-heating-limited-heating-engineers-gas-fitters-southampton-east" },
      { label: "Companies House search", href: "https://find-and-update.company-information.service.gov.uk/search/companies?q=smh+plumbing+and+heating" },
    ],
  },
  {
    slug: "gsb-drainage",
    trade: "drainage-engineers",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "GSB Drainage",
    area: "southampton",
    address: "Sholing, Southampton, SO19",
    phone: "07738 181472",
    website: "https://www.gsb-drainage.co.uk/",
    services: ["Drain unblocking", "CCTV drain surveys", "Drain repairs and relining", "High-pressure jetting", "Tree root removal", "Soakaways and French drains"],
    credentials: [
      { label: "Registered company", detail: "The website gives company number 16403397." },
    ],
    summary: "GSB Drainage is a Sholing drainage business whose website gives company number 16403397. It lists emergency drain unblocking, CCTV surveys, drain repairs and relining, high-pressure jetting, blocked toilets and sinks, descaling, tree root removal, soakaways and French drains, and names Bitterne, Woolston, Hedge End, Eastleigh and Netley among the areas it covers.",
    sources: [
      { label: "Company website", href: "https://www.gsb-drainage.co.uk/" },
    ],
  },
  {
    slug: "s-and-s-drainage-solutions",
    trade: "drainage-engineers",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "S&S Drainage Solutions",
    area: "southampton",
    address: "Southampton, SO15",
    phone: "07460 094136",
    website: "https://sandsdrainage.co.uk/",
    services: ["Blocked drains and toilets", "CCTV drain surveys", "Drain lining", "Descaling", "Soakaways and new gullies", "Drain renewal"],
    credentials: [
      { label: "TrustATrader member (TT32530)", detail: "TrustATrader says it checked identity, address and references; verified September 2026." },
    ],
    summary: "S&S Drainage Solutions is a Southampton drainage partnership listed on TrustATrader with an SO15 postcode. Its profile lists blocked drains and toilets, bad smells, descaling, soakaways, renewing drain systems, new gullies, drain lining and CCTV surveys, with a 24-hour emergency service.",
    sources: [
      { label: "TrustATrader profile", href: "https://www.trustatrader.com/traders/s-s-drainage-solutions-drainage-specialists-southampton-central" },
      { label: "TrustATrader drainage specialists in Winchester", href: "https://www.trustatrader.com/drainage-specialists-in-Winchester" },
    ],
  },
  {
    slug: "flow-force-ltd",
    trade: "drainage-engineers",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "Flow Force Ltd",
    area: "winchester",
    address: "Winchester, SO21",
    phone: "07782 223870",
    website: "https://www.flowforceltd.co.uk/",
    services: ["Blocked drains", "Drain lining and patch repairs", "CCTV drain surveys", "Emergency plumbing", "Saniflo repairs"],
    credentials: [
      { label: "TrustATrader member (TT33617)", detail: "TrustATrader says it checked identity, address and references; verified October 2026." },
      { label: "Drain lining training", detail: "Its profile lists an RSM Lining Supplies certificate for lining, patching and CCTV work." },
    ],
    summary: "Flow Force Ltd is a Winchester drainage and plumbing company, incorporated in 2026, listed on TrustATrader with an SO21 postcode. Its profile lists blocked drains, drain lining, CCTV surveys, burst pipes, Saniflo repairs, radiators and general plumbing, with a 24-hour emergency service.",
    sources: [
      { label: "TrustATrader profile", href: "https://www.trustatrader.com/traders/flow-force-ltd-drainage-specialists-whitchurch-and-winchester-rural" },
    ],
  },
  {
    slug: "mouland-drainage",
    trade: "drainage-engineers",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "Mouland Drainage",
    area: "new-forest",
    address: "Unit 8D, Kings Farm Rural Workshops, Kings Farm Lane, Everton Road, Hordle, SO41 0HD",
    phone: "01590 435100",
    website: "https://www.moulanddrainage.co.uk/",
    services: ["Drain unblocking and cleaning", "CCTV drain surveys", "High-pressure jetting", "Drain repairs and relining", "Pitch fibre refurbishment", "Sewage treatment plant servicing"],
    credentials: [
      { label: "Workshop address published", detail: "The website gives a unit at Kings Farm Rural Workshops, Hordle." },
    ],
    summary: "Mouland Drainage (also trading as Mouland Plumbing & Drainage New Forest) works from Kings Farm Rural Workshops in Hordle, near Lymington. Its website lists drain unblocking and cleaning, repairs, CCTV surveys, jetting, pitch fibre refurbishment, relining and sewage treatment plant servicing, covering Lymington, Brockenhurst, Sway, Milford on Sea, New Milton, Hythe and the wider New Forest, Monday to Friday.",
    sources: [
      { label: "Company website", href: "https://www.moulanddrainage.co.uk/who-are-we/" },
    ],
  },
  {
    slug: "kjc-drainage",
    trade: "drainage-engineers",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "KJC Drainage",
    area: "fareham",
    address: "Gosport, PO13",
    phone: "01329 310630",
    website: "https://kjcdrainage.co.uk/",
    services: ["Blocked drain clearance", "CCTV drain surveys", "Drain repairs and relining", "Drain jetting", "Drain testing", "Gutter cleaning"],
    credentials: [
      { label: "Which? Trusted Trader", detail: "Stated on the company's website." },
    ],
    summary: "KJC Drainage describes itself as a local, family-run drainage company based in Gosport and Fareham. Its website lists blocked drain clearance, repairs, CCTV surveys, testing, relining, jetting, sewer cleaning, groundworks and gutter cleaning, and covers Fareham, Southampton, Eastleigh, Portsmouth and much of south Hampshire. It also gives a mobile number, 07496 771999.",
    sources: [
      { label: "Company website", href: "https://kjcdrainage.co.uk/services/blocked-drains/southampton/" },
    ],
  },
  {
    slug: "don-hobbs-preservation",
    trade: "damp-proofing-specialists",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "Don Hobbs Preservation Ltd",
    area: "southampton",
    address: "Bitterne, Southampton, SO18",
    phone: "023 8032 6500",
    website: "https://www.dh-propertytreatments.co.uk/",
    services: ["Chemical damp proofing", "Cellar and basement tanking", "Woodworm treatment", "Dry rot and wet rot treatment", "Floor repairs and replacement", "Cavity wall tie replacement"],
    credentials: [
      { label: "Over 30 years' experience", detail: "Stated on the company's website, which says it has worked for councils, housing societies, landlords and on listed buildings." },
    ],
    summary: "Don Hobbs Preservation Ltd is a damp and timber treatment firm based in Bitterne, Southampton. Its website lists chemical damp proofing, cellar and basement tanking, woodworm, dry rot and wet rot treatments, floor repairs, wall tie replacement and property repairs, and covers Southampton, Eastleigh, Romsey, Winchester, Fareham, the New Forest and most of Hampshire. It also gives a mobile, 07831 135940.",
    sources: [
      { label: "Company website", href: "https://www.dh-propertytreatments.co.uk/property-repairs/hampshire/southampton" },
    ],
  },
  {
    slug: "insite-group-southampton",
    trade: "damp-proofing-specialists",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "Insite Group (Insite Southern)",
    area: "southampton",
    address: "53-57 Park Road, Shirley, Southampton, SO15 3BA",
    phone: "023 8063 7264",
    website: "https://insitegroup.co.uk/",
    services: ["Damp proofing", "Tanking", "Woodworm treatment", "Dry rot and wet rot", "Condensation control", "Wall tie replacement and structural repairs"],
    credentials: [
      { label: "Guarantee", detail: "The website says covered work has a 30-year guarantee and that it does not use subcontractors." },
    ],
    summary: "Insite Group, trading locally as Insite Southern, has a Southampton office at 53-57 Park Road, Shirley, and a Portsmouth office (023 9388 0002). Its website lists damp proofing, tanking, woodworm, dry and wet rot, condensation control, wall tie replacement and structural stabilisation, says it has traded since 1970, and offers surveyor and mortgage reports.",
    sources: [
      { label: "Company website", href: "https://insitegroup.co.uk/damp-proofing-eastleigh/" },
    ],
  },
  {
    slug: "peter-cox-fareham",
    trade: "damp-proofing-specialists",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "Peter Cox (Southampton branch)",
    area: "fareham",
    address: "6 Crompton Way, Fareham, PO15 5SP",
    phone: "0808 250 8820",
    website: "https://www.petercox.com/southampton/",
    services: ["Damp surveys and damp proofing", "Condensation and mould control", "Woodworm, wet rot and dry rot", "Basement waterproofing", "Wall tie and crack repairs"],
    credentials: [
      { label: "Qualified surveyors", detail: "Its Southampton page says surveyors hold CSTDB and CSRT (timber and damp) and CSSW (basements) qualifications." },
      { label: "Which? Trusted Trader", detail: "Stated on its Southampton page, alongside CHAS, Constructionline and SafeContractor." },
    ],
    summary: "Peter Cox Ltd, part of Rentokil, serves Southampton from 6 Crompton Way, Fareham, according to its Southampton branch page. It lists damp proofing and surveys, condensation and mould control, woodworm, wet and dry rot, timber resin repairs, basement and structural waterproofing, wall tie and crack repairs and CCTV drain surveys.",
    sources: [
      { label: "Southampton branch page", href: "https://www.petercox.com/southampton/" },
    ],
  },
  {
    slug: "eco-shield-ringwood",
    trade: "damp-proofing-specialists",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "Eco Shield",
    area: "new-forest",
    address: "Ringwood, BH24",
    phone: "07369 286705",
    website: "https://ecoshield.uk/",
    services: ["Damp proofing", "Mould treatment", "Ventilation", "Insulation", "Roof repairs", "Exterior coatings"],
    credentials: [
      { label: "Biokil Crown approved contractor", detail: "Shown on the company's website." },
    ],
    summary: "Eco Shield is a damp proofing and insulation business with an office in Ringwood (BH24). Its website lists damp proofing, ventilation, mould treatment and diagnostics, roof repairs, flooring, insulation and exterior coatings, covering the New Forest, Southampton, Ringwood, Bournemouth and Salisbury, Monday to Saturday. No company number was published in the source we found.",
    sources: [
      { label: "Company website", href: "https://ecoshield.uk/" },
    ],
  },
  {
    slug: "canning-property-services",
    trade: "damp-proofing-specialists",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "Canning Property Services",
    area: "southampton",
    address: "Southampton, SO15",
    phone: "07367 184296",
    website: "",
    services: ["Damp surveys", "Damp proofing", "Basement waterproofing and tanking", "Dry rot, wet rot and woodworm", "Crack repairs"],
    credentials: [
      { label: "Safeguard damp proofing certificate", detail: "Listed on its TrustATrader profile." },
      { label: "TrustATrader member", detail: "TrustATrader says it checked identity and business details; verified February 2026." },
    ],
    summary: "Canning Property Services is a Southampton sole trader listed on TrustATrader with an SO15 postcode. Its profile lists damp surveys and diagnostics, damp proofing, basement waterproofing and tanking, dry rot, wet rot and woodworm treatment, crack repairs, renovations and decorating. No website or street address was published in the sources we found.",
    sources: [
      { label: "TrustATrader profile", href: "https://www.trustatrader.com/traders/canning-property-services-damp-proofing-southampton-central-1" },
      { label: "TrustATrader damp proofing in Southampton", href: "https://www.trustatrader.com/damp-proofing-in-southampton" },
    ],
  },
  {
    slug: "seamless-preservation",
    trade: "damp-proofing-specialists",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "Seamless Preservation",
    area: "winchester",
    address: "Winchester, SO23",
    phone: "07401 269911",
    website: "",
    services: ["Damp proofing", "Timber treatment", "Structural waterproofing", "Helical crack repairs", "Condensation control", "Damp and timber surveys"],
    credentials: [
      { label: "Property Care Association (PCA)", detail: "Listed on its TrustATrader profile, with PCA surveyor training." },
      { label: "TrustATrader member", detail: "TrustATrader says it checked identity and references; verified May 2026." },
    ],
    summary: "Seamless Preservation is a family-run Winchester damp and timber business listed on TrustATrader with an SO23 postcode. Its profile lists damp proofing, timber treatment, structural waterproofing, helical crack repairs, condensation control, period property restoration and surveys, and PCA and BiokilCrown training.",
    sources: [
      { label: "TrustATrader profile", href: "https://www.trustatrader.com/traders/seamless-preservation-damp-proofing-winchester-central" },
      { label: "TrustATrader damp proofing in Southampton", href: "https://www.trustatrader.com/damp-proofing-in-southampton" },
    ],
  },
  {
    slug: "solent-garage-doors",
    trade: "garage-door-specialists",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "Solent Garage Doors Limited",
    area: "hedge-end",
    address: "Curbridge, Southampton, SO30",
    phone: "01489 786273",
    website: "https://solentgaragedoors.co.uk/",
    services: ["Garage door installation", "Garage door servicing and repairs", "Electric and automated garage doors", "Roller, sectional, up and over and side-hinged doors"],
    credentials: [
      { label: "Limited company", detail: "The website gives the name Solent Garage Doors Limited." },
    ],
    summary: "Solent Garage Doors Limited is based at Curbridge, near Botley and Hedge End. Its website lists garage door installation, servicing and repairs and electric automation, for roller, sectional, up and over and side-hinged doors, and covers Southampton, Eastleigh, Fareham, Winchester and Portsmouth.",
    sources: [
      { label: "Company website", href: "https://solentgaragedoors.co.uk/" },
    ],
  },
  {
    slug: "the-garage-door-company-southampton",
    trade: "garage-door-specialists",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "The Garage Door Company Southampton",
    area: "southampton",
    address: "Unit 3, Second Avenue, Southampton, SO15 0LP",
    phone: "023 8070 4141",
    website: "",
    services: ["Garage door repairs", "Garage door installation", "Replacement garage doors"],
    credentials: [
      { label: "Which? Trusted Trader", detail: "Listed on Which? Trusted Traders when this profile was researched." },
    ],
    summary: "The Garage Door Company Southampton works from Unit 3, Second Avenue, Millbrook, and is listed on Which? Trusted Traders for garage door repairs and installation. The profile also gives a freephone number, 0800 046 7576.",
    sources: [
      { label: "Which? Trusted Traders profile", href: "https://trustedtraders.which.co.uk/businesses/the-garage-door-company-southampton/" },
    ],
  },
  {
    slug: "meon-valley-garage-doors",
    trade: "garage-door-specialists",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "Meon Valley Garage Doors Ltd",
    area: "fareham",
    address: "Frith Farm, Frith Lane, Wickham, PO17 5AW",
    phone: "01489 222566",
    website: "https://www.meonvalleygaragedoors.co.uk/",
    services: ["Roller, sectional and up and over doors", "Automated garage doors", "Garage door repairs and servicing", "Spares", "Composite front doors"],
    credentials: [
      { label: "Authorised distributor", detail: "The website says it is an authorised distributor for Novoferm and Cardale." },
    ],
    summary: "Meon Valley Garage Doors Ltd works from Frith Farm on Frith Lane, Wickham. Its website lists roller, sectional and up and over garage doors, automation, spares, repairs and servicing, composite front doors and new build projects, and covers Southampton, Fareham, Winchester and much of Hampshire, Monday to Friday.",
    sources: [
      { label: "Company website", href: "https://www.meonvalleygaragedoors.co.uk/" },
    ],
  },
  {
    slug: "west-end-plastering",
    trade: "plasterers",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "West End Plastering",
    area: "hedge-end",
    address: "West End, Southampton, SO30",
    phone: "07403 605642",
    website: "",
    services: ["Plastering and re-skimming", "Plastering over Artex", "Ceiling replacement", "Dry lining and dot and dab", "K Rend rendering", "Coving"],
    credentials: [
      { label: "TrustATrader member (TT33232)", detail: "TrustATrader says it checked identity, address and references; verified July 2026." },
    ],
    summary: "West End Plastering is a sole trader plasterer listed on TrustATrader with an SO30 postcode in West End. Its profile lists plastering and screeding, re-skimming, plastering over Artex, ceiling removal and replacement, plasterboarding, coving, K Rend rendering, dry lining and tape and jointing.",
    sources: [
      { label: "TrustATrader profile", href: "https://www.trustatrader.com/traders/west-end-plastering-plastering-screeding-hedge-end-and-hamble" },
      { label: "TrustATrader plasterers in Southampton", href: "https://www.trustatrader.com/plasterers-in-southampton" },
    ],
  },
  {
    slug: "rh-plastering",
    trade: "plasterers",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "RH Plastering",
    area: "totton",
    address: "Southampton, SO40",
    phone: "07446 980322",
    website: "https://rh-plastering.com/",
    services: ["Plastering and screeding", "Ceiling replacement", "Plastering over Artex", "Dry lining", "Internal and external rendering"],
    credentials: [
      { label: "TrustATrader member (TT32309)", detail: "TrustATrader says it checked identity, address and references; verified February 2026." },
    ],
    summary: "RH Plastering is a sole trader plasterer listed on TrustATrader with an SO40 postcode on the Totton and Waterside side of Southampton. Its profile lists plastering and screeding, ceiling replacement, plastering over Artex, dot and dab, tape and jointing, dry lining, and internal and external rendering.",
    sources: [
      { label: "TrustATrader profile", href: "https://www.trustatrader.com/traders/rh-plastering-plastering-screeding-new-forest-north" },
      { label: "TrustATrader plasterers in Southampton", href: "https://www.trustatrader.com/plasterers-in-southampton" },
    ],
  },
  {
    slug: "c-aston-plastering",
    trade: "plasterers",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "C Aston Plastering",
    area: "new-forest",
    address: "Ringwood, BH24",
    phone: "07307 203811",
    website: "",
    services: ["Plastering and screeding", "Ceiling replacement", "Plastering over Artex", "Dry lining", "Internal and external rendering", "Chimney breast removal"],
    credentials: [
      { label: "TrustATrader member (TT30797)", detail: "TrustATrader says it checked identity, address and references; verified June 2025." },
    ],
    summary: "C Aston Plastering is a Ringwood sole trader plasterer listed on TrustATrader. Its profile lists plastering and screeding, ceiling replacement, plastering over Artex, dry lining, internal and external rendering, chimney breast removal and general renovation. No website or street address was published in the sources we found.",
    sources: [
      { label: "TrustATrader profile", href: "https://www.trustatrader.com/traders/c-aston-plastering-plastering-screeding-new-forest-north" },
      { label: "TrustATrader plasterers in Southampton", href: "https://www.trustatrader.com/plasterers-in-southampton" },
    ],
  },
  {
    slug: "misty-handymen",
    trade: "handymen",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "Misty Handymen Ltd",
    area: "new-forest",
    address: "Lymington, SO41",
    phone: "07727 291124",
    website: "",
    services: ["Odd jobs and repairs", "Flat-pack assembly", "Painting and wallpapering", "Tiling", "Small plumbing jobs", "Garden clearance"],
    credentials: [
      { label: "TrustATrader member (TT33915)", detail: "TrustATrader says it checked identity, address and references; verified December 2026." },
      { label: "Limited company", detail: "Its TrustATrader profile says it was incorporated in February 2024." },
    ],
    summary: "Misty Handymen Ltd is a Lymington handyman company listed on TrustATrader with an SO41 postcode. Its profile lists plumbing, painting, wallpapering, kitchen and bathroom work, tiling, flat-pack assembly, hanging pictures and mirrors, plastering, refurbishments, clearances and garden work.",
    sources: [
      { label: "TrustATrader profile", href: "https://www.trustatrader.com/traders/misty-handymen-ltd-handyman-new-forest-south" },
    ],
  },
  {
    slug: "the-handyman-hero",
    trade: "handymen",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "The Handyman Hero",
    area: "southampton",
    address: "South Hampshire",
    phone: "07921 121544",
    website: "https://www.thehandymanhero.co.uk/",
    services: ["Property maintenance", "Fitting wardrobes and blinds", "Decking", "Kitchen fitting", "Bathroom fitting"],
    credentials: [
      { label: "Public liability insurance", detail: "The website says it holds public liability insurance up to £2 million." },
    ],
    summary: "The Handyman Hero is a handyman business run by Colin Lovelock that covers Southampton, Eastleigh, Romsey, Chandler's Ford and Winchester, according to its website. It lists property maintenance such as fitting wardrobes and blinds and laying decking, as well as kitchen and bathroom fitting. No street address was published in the source we found.",
    sources: [
      { label: "Company website", href: "https://www.thehandymanhero.co.uk/" },
    ],
  },
  {
    slug: "elite-scaffolding-southern",
    trade: "scaffolders",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "Elite Scaffolding (Southern) Ltd",
    area: "southampton",
    address: "Southampton, Hampshire",
    phone: "023 8083 7130",
    website: "https://elite-scaffolding.co.uk/",
    services: ["Domestic scaffolding for roofs, extensions and lofts", "Chimney access", "Temporary roofs", "Commercial scaffolding", "Heritage and marine access"],
    credentials: [
      { label: "NASC full contracting member", detail: "Stated on the company's website." },
      { label: "CISRS qualified scaffolders", detail: "Stated on the company's website, with CITB registration and £10 million public liability insurance." },
    ],
    summary: "Elite Scaffolding (Southern) Ltd says it is based in Southampton, with a Winchester number (01962 713335) as well. Its website lists domestic scaffolding for roofing, extensions, loft conversions and chimneys, temporary roofs, commercial and industrial scaffolding and heritage and marine access, covering Southampton, Winchester, Portsmouth and the south coast.",
    sources: [
      { label: "Company website", href: "https://elite-scaffolding.co.uk/" },
    ],
  },
  {
    slug: "rom-scaffolding-services",
    trade: "scaffolders",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "R.O.M. Scaffolding Services Ltd",
    area: "southampton",
    address: "Muira Industrial Estate, William Street, Southampton, SO14 5QH",
    phone: "023 8076 8866",
    website: "https://romscaffold.co.uk/",
    services: ["Scaffolding for extensions and refurbishments", "Roofing and temporary roofs", "Chimney and high-level access", "Gutter, fascia and soffit access", "Commercial scaffolding"],
    credentials: [
      { label: "Scaffolding Association and CHAS", detail: "Logos shown on the company's website, with CITB, SMAS and Constructionline." },
    ],
    summary: "R.O.M. Scaffolding Services Ltd (company 04486942) works from Muira Industrial Estate on William Street, Southampton. Its website lists scaffolding for extensions, refurbishments, new builds, roofing and temporary roofs, chimney and high-level work and gutter and fascia replacement, covering Southampton, Winchester, the New Forest and the wider south of England.",
    sources: [
      { label: "Company website", href: "https://romscaffold.co.uk/domestic-services" },
    ],
  },
  {
    slug: "invictus-scaffolding",
    trade: "scaffolders",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "Invictus Scaffolding Ltd",
    area: "eastleigh",
    address: "Chandler's Ford, SO53",
    phone: "07810 865326",
    website: "https://invictusscaffolding.com/",
    services: ["Roof and chimney scaffolds", "Extension and rendering access", "Solar panel scaffolding", "Temporary roofs", "Edge protection and loading bays"],
    credentials: [
      { label: "CHAS, SafeContractor and Constructionline Gold", detail: "Stated on the company's website, with CISRS qualified scaffolders." },
    ],
    summary: "Invictus Scaffolding Ltd gives a correspondence address in Chandler's Ford, care of its accountants. Its website lists roof and chimney scaffolds, access for extensions, rendering and solar panels, temporary roofs, edge protection, loading bays and birdcages, covering Southampton, Eastleigh, Winchester, Romsey, Totton, the New Forest and Fareham. A second contact number is 07956 230938.",
    sources: [
      { label: "Company website", href: "https://invictusscaffolding.com/SouthamptonScaffoldingCompany/hampshire-scaffolding-company/" },
    ],
  },
  {
    slug: "dc-scaffolding-services",
    trade: "scaffolders",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "DC Scaffolding Services Ltd",
    area: "romsey",
    address: "Romsey, Hampshire",
    phone: "07388 057525",
    website: "https://www.dcscaffolding.com/",
    services: ["Domestic scaffolding", "Commercial scaffolding", "Temporary roofing", "Roofing access", "Solar panel scaffolds"],
    credentials: [
      { label: "CHAS Advanced and SSIP", detail: "Stated on the company's website, with CISRS trained scaffolders and £10 million public liability insurance." },
    ],
    summary: "DC Scaffolding Services Ltd says it is based in Romsey. Its website lists domestic, commercial and property maintenance scaffolding, temporary roofing, roofing access and solar scaffolds, covering Romsey, Southampton, Winchester, Eastleigh, Totton, Hedge End, Chandler's Ford, Fareham and the New Forest, Monday to Saturday.",
    sources: [
      { label: "Company website", href: "https://www.dcscaffolding.com/" },
    ],
  },
  {
    slug: "c-and-k-scaffolding",
    trade: "scaffolders",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "C&K Scaffolding Limited",
    area: "eastleigh",
    address: "Chandler's Ford, SO53",
    phone: "023 8036 6024",
    website: "https://www.candkscaffoldingltd.co.uk/",
    services: ["Domestic scaffolding", "Chimney and roof scaffolds", "Commercial and new build scaffolding", "Access towers and staircases", "Crash decks"],
    credentials: [
      { label: "CISRS, CITB and SMAS", detail: "Stated on the company's website." },
    ],
    summary: "C&K Scaffolding Limited (company 07260475) is a family scaffolding firm in Chandler's Ford, founded in 1980 by Kevin Burnett according to its website. It lists domestic, commercial and new build scaffolding, chimney and roof scaffolds, access towers, staircases, crash decks and facade retention, covering Hampshire and into Wiltshire, with 24-hour emergency call-outs.",
    sources: [
      { label: "Company website", href: "https://www.candkscaffoldingltd.co.uk/" },
    ],
  },
  {
    slug: "eastleigh-services",
    trade: "appliance-repair",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "Eastleigh Services (Appliance Trader Ltd)",
    area: "eastleigh",
    address: "53 Twyford Road, Eastleigh, SO50 4HH",
    phone: "023 8061 1630",
    website: "https://www.eastleighservices.co.uk/",
    services: ["Washing machine repairs", "Dishwasher repairs", "Gas and electric cooker and oven repairs", "Tumble dryer repairs", "Fridge and freezer repairs", "Reconditioned washing machines"],
    credentials: [
      { label: "Limited company", detail: "The website gives Appliance Trader Ltd, company 04360158, trading as Eastleigh Services." },
    ],
    summary: "Eastleigh Services is the trading name of Appliance Trader Ltd, at 53 Twyford Road, Eastleigh. Its website lists repairs to washing machines, dishwashers, gas and electric cookers and ovens, tumble dryers and fridge freezers, sells reconditioned washing machines, says it was established over 50 years ago, and covers Southampton, Winchester and Romsey, Monday to Friday.",
    sources: [
      { label: "Company website", href: "https://www.eastleighservices.co.uk/domestic-appliance-repairs-in-southampton/" },
    ],
  },
  {
    slug: "roo-doors-windows-and-conservatories",
    trade: "glaziers",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "ROO Doors Windows and Conservatories Ltd",
    area: "southampton",
    address: "Wimpson Lane, Southampton, SO16",
    phone: "07763 878549",
    website: "https://www.roodwc.co.uk/",
    services: ["Misted and broken double glazed units", "Window and door hardware repairs", "Replacement glass", "uPVC and aluminium windows and doors", "Roof lanterns"],
    credentials: [
      { label: "Assure Certified installer", detail: "Stated on the company's website." },
    ],
    summary: "ROO Doors Windows and Conservatories Ltd gives Wimpson Lane, Southampton as its address. Its glazing repairs page lists replacing misted or broken double glazed units, hinge, handle and lock repairs and replacement glass, alongside uPVC and aluminium windows and doors, conservatories and roof lanterns, covering Southampton, Eastleigh, Winchester, Romsey and Hedge End.",
    sources: [
      { label: "Company website", href: "https://www.roodwc.co.uk/glazing-repairs-southampton/" },
    ],
  },
  {
    slug: "pennington-jones",
    trade: "glaziers",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "Pennington Jones (H.I.) Ltd",
    area: "romsey",
    address: "Ampfield, Romsey, SO51",
    phone: "01794 516897",
    website: "https://penningtonjones.co.uk/",
    services: ["Broken and misted double glazed units", "Seized hinge and lock repairs", "Handle replacement", "uPVC panel repairs", "Window, door and conservatory advice"],
    credentials: [
      { label: "Limited company", detail: "Pennington, Jones (H.I.) Limited, company 06847343, is active on Companies House under glazing." },
    ],
    summary: "Pennington Jones (H.I.) Ltd (company 06847343) is a glazing company registered at Ampfield, near Romsey. Its double glazing repairs page lists broken double glazed units, seized hinges, damaged locks, worn handles and cracked uPVC panels, and covers Southampton, Romsey and surrounding areas.",
    sources: [
      { label: "Company website", href: "https://penningtonjones.co.uk/double-glazing-repairs/" },
      { label: "Companies House", href: "https://find-and-update.company-information.service.gov.uk/company/06847343" },
    ],
  },
  {
    slug: "solent-skip-hire",
    trade: "skip-hire",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "Solent Skip Hire Ltd",
    area: "totton",
    address: "Upper Hanger Farm, Western Bypass, Totton, SO40 8AF",
    phone: "023 8066 0123",
    website: "https://solentskiphire.co.uk/",
    services: ["Skips from 2 to 16 yards", "Domestic and commercial skip hire", "Tonne bags", "Wait and load service"],
    credentials: [
      { label: "Yard address published", detail: "The website gives Upper Hanger Farm, Western Bypass, Totton." },
    ],
    summary: "Solent Skip Hire Ltd works from Upper Hanger Farm on the Western Bypass, Totton. Its website lists seven skip sizes from 2 to 16 yards for domestic and commercial use, tonne bags for soil, rubble, green and builders' waste and a wait and load service, covering Hampshire, Dorset and Wiltshire within about 20 miles.",
    sources: [
      { label: "Company website", href: "https://solentskiphire.co.uk/" },
    ],
  },
  {
    slug: "g-farwell-ltd",
    trade: "skip-hire",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "G. Farwell Ltd",
    area: "new-forest",
    address: "Crabbswood Lane, Sway, Lymington, SO41 6EQ",
    phone: "01590 682527",
    website: "https://farwells.co.uk/",
    services: ["Skips from 2 to 10 yards", "Roll-on roll-off containers", "Grab lorry hire", "Aggregates and haulage", "Drop kerbs and driveways"],
    credentials: [
      { label: "Registered waste carrier", detail: "The website says it is a fully licensed and registered waste carrier." },
    ],
    summary: "G. Farwell Ltd (company 01014487) is based on Crabbswood Lane, Sway. Its website lists 2 to 10 yard skips and 16 and 35 yard roll-on roll-off containers, grab lorries, plant hire, aggregates, haulage, groundworks and septic tank work, covering Totton, Southampton, Lymington, Lyndhurst, Ringwood and the New Forest, Monday to Friday.",
    sources: [
      { label: "Company website", href: "https://farwells.co.uk/services/skip-hire/totton/" },
    ],
  },
  {
    slug: "southampton-skip-hire-whitemoor-lane",
    trade: "skip-hire",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "Southampton Skip Hire",
    area: "totton",
    address: "Whitemoor Lane, Southampton, SO40",
    phone: "023 8078 4335",
    website: "https://southamptonskiphire.co.uk/",
    services: ["Skips from 3 to 14 yards", "Lockable enclosed skips", "Wait and load service", "Bulk bag collection"],
    credentials: [
      { label: "Registered waste carrier (CB/RP3214QL)", detail: "Licence number given on the company's website. You can check it on the Environment Agency public register." },
    ],
    summary: "Southampton Skip Hire gives an address on Whitemoor Lane (SO40) and waste carrier licence CB/RP3214QL. Its website lists 3 to 14 yard open and lockable skips, wait and load and bulk bag collection, says it runs two lorries, and covers Southampton, Totton, Lyndhurst, Romsey, Hedge End, Botley and North Baddesley. A mobile, 07831 505163, is also given.",
    sources: [
      { label: "Company website", href: "https://southamptonskiphire.co.uk/" },
    ],
  },
  {
    slug: "solent-solar",
    trade: "solar-installers",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "Solent Solar Ltd",
    area: "fareham",
    address: "Whiteley, Fareham",
    phone: "07833 448687",
    website: "https://solent-solar.com/",
    services: ["Solar panels", "Battery storage", "Solar and battery packages", "EV chargers", "Solar maintenance"],
    credentials: [
      { label: "MCS certified", detail: "Stated on the company's website. Ask for the MCS certificate number, which grants and export tariffs need." },
      { label: "HIES member", detail: "Stated on the company's website." },
    ],
    summary: "Solent Solar Ltd (company 14511326) says it is based in Whiteley, Fareham. Its website lists solar panels, battery storage, solar and battery packages, EV chargers and maintenance, covering Southampton, Fareham, Eastleigh, Hedge End, Winchester and Portsmouth.",
    sources: [
      { label: "Company website", href: "https://solent-solar.com/" },
    ],
  },
  {
    slug: "solo-energy-solutions",
    trade: "solar-installers",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "Solo Energy Solutions",
    area: "hedge-end",
    address: "Unit 3, The Old Piggery, Lower Grove Farm, Upper Northam Drive, Hedge End, SO30 4BG",
    phone: "023 8259 7111",
    website: "https://soloenergysolutions.co.uk/",
    services: ["Solar PV", "Battery storage", "EV charge points", "LED lighting", "EPC assessments"],
    credentials: [
      { label: "MCS certified (solar PV)", detail: "Stated on the company's website." },
      { label: "NICEIC registered and OZEV approved", detail: "Stated on the company's website." },
    ],
    summary: "Solo Energy Solutions is the trading name of Solo Electrical (South) Ltd (company 15355408), working from Lower Grove Farm on Upper Northam Drive, Hedge End. Its website lists solar PV, battery storage, EV charging, LED lighting and EPC assessments for homes and businesses, covering Southampton, Eastleigh, Winchester, Fareham and Romsey.",
    sources: [
      { label: "Company website", href: "https://soloenergysolutions.co.uk/about/" },
    ],
  },
  {
    slug: "new-forest-burners",
    trade: "chimney-sweeps",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "New Forest Burners",
    area: "new-forest",
    address: "New Forest, Hampshire",
    phone: "07535 502406",
    website: "https://newforestburners.co.uk/",
    services: ["Chimney sweeping", "Log burner servicing", "Stove repairs (seals, glass, cowls)", "Log burner installation"],
    credentials: [
      { label: "HETAS approved sweep certificate", detail: "The website says each sweep and service comes with a HETAS insurance approved certificate." },
    ],
    summary: "New Forest Burners covers the New Forest and surrounding areas, according to its website. It lists chimney sweeping, log burner servicing and repairs such as door ropes and seals, glass and cowl replacement, and also installs log burners. No street address or company number was published in the source we found.",
    sources: [
      { label: "Company website", href: "https://newforestburners.co.uk/sweep-and-service" },
    ],
  },
  {
    slug: "south-coast-gardeners",
    trade: "gardeners",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "South Coast Gardeners Ltd",
    area: "romsey",
    address: "Romsey, Hampshire",
    phone: "07958 358336",
    website: "https://www.southcoastgardeners.co.uk/",
    services: ["Garden maintenance", "Lawn mowing", "Hedge cutting", "Turf supply and laying", "Fencing", "Garden makeovers"],
    credentials: [
      { label: "Waste carrier licence", detail: "The website says it holds a full waste carrier's licence and is fully insured." },
    ],
    summary: "South Coast Gardeners Ltd is a Romsey garden services business. Its website lists general garden maintenance, lawn mowing, hedge cutting, turfing, fencing and garden makeovers, covering Romsey, Southampton, Eastleigh and Winchester, Monday to Friday. It says references are available on request.",
    sources: [
      { label: "Company website", href: "https://www.southcoastgardeners.co.uk/" },
    ],
  },
  {
    slug: "south-hampshire-gardeners",
    trade: "gardeners",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "South Hampshire Gardeners",
    area: "southampton",
    address: "Shirley, Southampton, SO15",
    phone: "07599 591430",
    website: "https://hampshiregardeners.com/",
    services: ["Regular garden maintenance", "Lawn mowing and lawn care", "Garden tidy-ups", "Fence and shed installation and repair", "Patio and driveway pressure washing"],
    credentials: [
      { label: "No contract", detail: "The website says it works without contracts and gives free quotes." },
    ],
    summary: "South Hampshire Gardeners is a Shirley-based garden maintenance business. Its website lists regular maintenance, lawn mowing and care, tidy-ups, fence and shed installation and repair and pressure washing of patios, paths and driveways, covering Southampton, Totton, Romsey, Eastleigh, Chandler's Ford, Winchester and the New Forest, Monday to Saturday.",
    sources: [
      { label: "Company website", href: "https://hampshiregardeners.com/" },
    ],
  },
  {
    slug: "coastal-maintenance-services",
    trade: "gardeners",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "Coastal Maintenance Services Ltd",
    area: "romsey",
    address: "North Baddesley, Hampshire",
    phone: "07795 423502",
    website: "https://cms-gardens.co.uk/",
    services: ["Lawn mowing", "Hedge trimming", "Garden clearance", "Seasonal garden maintenance", "Planting and borders", "Grounds maintenance"],
    credentials: [
      { label: "Licensed waste carrier", detail: "Stated on the company's website, which also says it is fully insured." },
      { label: "Established 2005", detail: "Stated on the company's website." },
    ],
    summary: "Coastal Maintenance Services Ltd is a garden maintenance firm based in North Baddesley, near Romsey, established in 2005 according to its website. It lists lawn mowing, hedge trimming, grounds maintenance, garden clearance, seasonal maintenance and planting, covering Romsey, Southampton, Eastleigh, Chandler's Ford and Winchester, Monday to Friday.",
    sources: [
      { label: "Company website", href: "https://cms-gardens.co.uk/about/" },
    ],
  },
  {
    slug: "your-window-cleaner",
    trade: "window-cleaners",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "Your Window Cleaner Ltd",
    area: "eastleigh",
    address: "Eastleigh, Hampshire",
    phone: "07917 443001",
    website: "https://yourwindowcleaner.co.uk/",
    services: ["Residential window cleaning (6 or 12 weekly)", "Commercial window cleaning", "Gutter cleaning", "Fascia and soffit cleaning", "Conservatory roof cleaning"],
    credentials: [
      { label: "Limited company", detail: "The website gives company number 11360611 and says it holds public liability insurance." },
    ],
    summary: "Your Window Cleaner Ltd (company 11360611) is an Eastleigh window cleaning company. Its website lists residential rounds every 6 or 12 weeks, commercial window cleaning, gutter, fascia and soffit cleaning and conservatory roofs, with solar panels, patios and decking on request, across Southampton, Winchester, Eastleigh, Fareham and Portsmouth.",
    sources: [
      { label: "Company website", href: "https://yourwindowcleaner.co.uk/" },
    ],
  },
  {
    slug: "onpoint-exterior-cleaning",
    trade: "window-cleaners",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "OnPoint Exterior Cleaning",
    area: "southampton",
    address: "Southampton, SO16",
    phone: "07931 055619",
    website: "https://www.opecleaning.co.uk/",
    services: ["Window cleaning (traditional and water-fed pole)", "Gutter cleaning", "Fascia and soffit cleaning", "Conservatory cleaning", "Roof and render cleaning", "Pressure washing"],
    credentials: [
      { label: "Second trading site", detail: "The same phone number is used on southamptongutters.co.uk (Southampton Gutter & Window Cleaning)." },
    ],
    summary: "OnPoint Exterior Cleaning gives a Southampton SO16 postcode on its website. It lists traditional and water-fed pole window cleaning, gutter, fascia and soffit cleaning, conservatory, roof and render cleaning and pressure washing, covering Southampton, Totton, Romsey, Winchester, Eastleigh, Hedge End and Fareham. It also trades online as Southampton Gutter & Window Cleaning.",
    sources: [
      { label: "Company website", href: "https://www.opecleaning.co.uk/areas-we-cover/" },
      { label: "Southampton Gutter & Window Cleaning", href: "https://southamptongutters.co.uk/window-cleaning/" },
    ],
  },
  {
    slug: "top-spec-cleaning",
    trade: "window-cleaners",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "Top Spec Cleaning",
    area: "southampton",
    address: "Hampshire",
    phone: "023 8056 0161",
    website: "https://topspeccleaning.co.uk/",
    services: ["Window cleaning", "Gutter clearing", "Fascia, soffit and gutter washing", "Conservatory roof cleaning", "Roof cleaning", "Pressure washing"],
    credentials: [
      { label: "SafeContractor approved", detail: "Shown on the company's website." },
    ],
    summary: "Top Spec Cleaning is a Hampshire exterior cleaning company with a Southampton office number. Its website lists window cleaning, pressure washing, roof cleaning, gutter clearing, fascia and soffit washing, conservatory roofs and commercial cleaning, covering Southampton, Eastleigh, Winchester, Fareham and Portsmouth. It also gives a freephone number, 0800 193 0307. No street address was published in the source we found.",
    sources: [
      { label: "Company website", href: "https://topspeccleaning.co.uk/" },
    ],
  },
  {
    slug: "jmc-removals-and-storage",
    trade: "removals",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "JMC Removals & Storage",
    area: "eastleigh",
    address: "Campbell Road, Eastleigh",
    phone: "023 8060 2750",
    website: "https://jmcremovals.com/",
    services: ["House removals", "Office relocations", "Packing and materials", "Secure storage", "House and loft clearances"],
    credentials: [
      { label: "Own storage facility", detail: "The website says its secure storage is off Campbell Road, Eastleigh." },
    ],
    summary: "JMC Removals & Storage is an Eastleigh removals firm with a storage facility off Campbell Road, according to its website. It lists domestic and commercial removals across the UK, office moves, packing, storage and house and loft clearances, and names Chandler's Ford, Fair Oak, Romsey, North Baddesley, Hedge End, Hamble and Locks Heath among the areas it covers.",
    sources: [
      { label: "Company website", href: "https://jmcremovals.com/" },
    ],
  },
  {
    slug: "solent-removals",
    trade: "removals",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "Solent Removals Ltd",
    area: "southampton",
    address: "Southampton, Hampshire",
    phone: "023 8001 6544",
    website: "https://solentremovals.com/",
    services: ["House removals", "Packing service", "Single-item moves", "Storage"],
    credentials: [
      { label: "Insured", detail: "The website says it is fully insured." },
    ],
    summary: "Solent Removals Ltd describes itself as Southampton-based. Its website lists house removals, packing, single-item moves and storage, covering Southampton, Eastleigh, Park Gate, Warsash, Whiteley, Titchfield, Fareham, Wickham and Portsmouth. No street address was published in the source we found.",
    sources: [
      { label: "Company website", href: "https://solentremovals.com/" },
    ],
  },
  {
    slug: "k2-swift-removals",
    trade: "removals",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "K2 Swift Removals",
    area: "southampton",
    address: "Southampton, SO14",
    phone: "023 8111 3116",
    website: "https://k2swiftremovals.com/",
    services: ["House removals", "Office removals", "Man and van", "Packing and furniture dismantling", "Student moves", "Long-distance removals"],
    credentials: [
      { label: "Insured", detail: "The website says it is fully insured." },
    ],
    summary: "K2 Swift Removals gives a Southampton SO14 address on its website. It lists house and office removals, man and van, packing, furniture dismantling, student moves, storage and long-distance moves, covering Southampton, Eastleigh, Fareham, Hedge End, Chandler's Ford, Winchester, Romsey, Totton and the New Forest. A WhatsApp number, 07356 097791, is also given.",
    sources: [
      { label: "Company website", href: "https://k2swiftremovals.com/" },
    ],
  },
  {
    slug: "cjp-flooring",
    trade: "flooring-fitters",
    researchedOn: TRADE_SEVENTH_RESEARCH_DATE,
    name: "CJP Flooring",
    area: "eastleigh",
    address: "Bishopstoke, Eastleigh",
    phone: "07727 144314",
    website: "https://www.cjpflooring.co.uk/",
    services: ["Carpet supply and fitting", "Vinyl and LVT flooring", "Stairs, landings and hallways", "Flooring repairs", "Uplift and disposal", "Landlord flooring"],
    credentials: [
      { label: "Trading since 2016", detail: "Stated on the company's website, which also says it is fully insured." },
    ],
    summary: "CJP Flooring is an Eastleigh flooring fitter that says it travels about an hour from Bishopstoke. Its website lists carpet supply and fitting, vinyl and LVT, stairs and landings, repairs, uplift and disposal and flooring for let properties, covering Southampton, Winchester, Eastleigh, Romsey, Chandler's Ford, Hedge End and Totton.",
    sources: [
      { label: "Company website", href: "https://www.cjpflooring.co.uk/" },
    ],
  },
];

export function getTrade(slug: string | undefined) {
  return trades.find((trade) => trade.slug === slug);
}

export function getTradeByProfileBase(base: string | undefined) {
  return trades.find((trade) => trade.profileBase === base);
}

export function getTrader(tradeSlug: TradeSlug, slug: string | undefined) {
  return traders.find((trader) => trader.trade === tradeSlug && trader.slug === slug);
}

/** Businesses with a phone and a website first, then phone only, keeping research order otherwise. */
function contactRank(trader: Trader) {
  return (trader.phone ? 0 : 2) + (trader.website ? 0 : 1);
}

export function getTradersForTrade(tradeSlug: TradeSlug) {
  return traders
    .map((trader, index) => ({ trader, index }))
    .filter(({ trader }) => trader.trade === tradeSlug)
    .sort((left, right) => contactRank(left.trader) - contactRank(right.trader) || left.index - right.index)
    .map(({ trader }) => trader);
}

export function getTradersInArea(tradeSlug: TradeSlug, areaSlug: string) {
  return getTradersForTrade(tradeSlug).filter((trader) => trader.area === areaSlug);
}

/**
 * Dedicated plumbing or electrical businesses already in the builder catalog (their primary
 * listed service is plumbing or electrical work). They keep their /builder/ profiles and are
 * shown alongside the trade listings so the trade pages cover everything in the directory.
 * They count towards an area only where they are based (their first area), so firms that
 * cover many areas do not create near-identical town pages.
 */
export function getCatalogTradeProfiles(tradeSlug: TradeSlug, areaSlug?: string): BuilderProfile[] {
  const serviceSlug = getTrade(tradeSlug)?.relatedServiceSlug;
  if (!serviceSlug) return [];
  return builders.filter((builder) => builder.primaryServiceSlug === serviceSlug && (!areaSlug || builder.locationSlugs[0] === areaSlug));
}

/**
 * Building firms that list a trade's related service as a secondary service (for example a
 * general builder that also lists carpentry). Shown on the trade hub under their own heading,
 * but not counted towards town pages, because the work is not their main trade.
 */
export function getCatalogSecondaryProfiles(tradeSlug: TradeSlug): BuilderProfile[] {
  const serviceSlug = getTrade(tradeSlug)?.relatedServiceSlug;
  if (!serviceSlug) return [];
  return builders.filter((builder) => builder.primaryServiceSlug !== serviceSlug && builder.serviceSlugs.includes(serviceSlug));
}

/**
 * Old builder-category URLs merged into trade pages: /services/plumbing/ → /plumbers/, and
 * /services/plumbing/totton/ → /plumbers/totton/ where that town page exists (else the hub).
 * Returns null for every other path.
 */
export function mergedServiceRedirect(pathname: string): string | null {
  const match = pathname.match(/^\/services\/([^/]+)(?:\/([^/]+))?(?:\/page\/[^/]+)?\/?$/);
  if (!match) return null;
  const tradeSlug = MERGED_SERVICE_TRADES[match[1]];
  if (!tradeSlug) return null;
  const area = match[2] && match[2] !== "page" ? match[2] : "";
  return area && hasTradeAreaPage(tradeSlug, area) ? `/${tradeSlug}/${area}/` : `/${tradeSlug}/`;
}

/** All listings for a trade in an area: researched trade profiles plus matching catalog profiles. */
export function tradeAreaCount(tradeSlug: TradeSlug, areaSlug: string) {
  return getTradersInArea(tradeSlug, areaSlug).length + getCatalogTradeProfiles(tradeSlug, areaSlug).length;
}

export function tradeTotal(tradeSlug: TradeSlug) {
  return getTradersForTrade(tradeSlug).length + getCatalogTradeProfiles(tradeSlug).length;
}

export function hasTradeAreaPage(tradeSlug: string, areaSlug: string) {
  const trade = getTrade(tradeSlug);
  return Boolean(trade && getLocation(areaSlug)) && tradeAreaCount(trade!.slug, areaSlug) >= MIN_TRADE_AREA_PROFILES;
}

export function getTradeAreaPages() {
  return trades.flatMap((trade) => locations
    .filter((location) => hasTradeAreaPage(trade.slug, location.slug))
    .map((location) => ({ trade, location, path: `/${trade.slug}/${location.slug}/` })));
}

export function traderPath(trader: Pick<Trader, "trade" | "slug">) {
  const trade = getTrade(trader.trade);
  return `/${trade?.profileBase ?? "trader"}/${trader.slug}/`;
}

/** Areas that have at least one listing for a trade, in the usual area order, with their listings. */
export function tradeAreaGroups(tradeSlug: TradeSlug) {
  return locations
    .map((location) => ({ location, traders: getTradersInArea(tradeSlug, location.slug), catalog: getCatalogTradeProfiles(tradeSlug, location.slug) }))
    .filter((group) => group.traders.length + group.catalog.length > 0);
}

export { phoneHref };

/** Shortlist key for a trade profile, e.g. "plumber/gair-home-services". Builder slugs never contain a slash. */
export function traderShortlistKey(trader: Pick<Trader, "trade" | "slug">) {
  return traderPath(trader).replace(/^\/|\/$/g, "");
}

export function getTraderByShortlistKey(key: string) {
  const [base, slug] = key.split("/");
  const trade = getTradeByProfileBase(base);
  return trade ? getTrader(trade.slug, slug) : undefined;
}

/** Distinct businesses in the directory: every builder, plus trade profiles that have no builder profile. */
export function directoryProfileTotal() {
  return builders.length + traders.filter((trader) => !trader.builderSlug).length;
}

/** Registration and scheme filters offered on trade pages, shown only where a listing on the page matches. */
export const tradeFilterChips: Array<{ id: string; label: string; pattern: RegExp; field: "credentials" | "services" }> = [
  { id: "gas-safe", label: "Gas Safe", pattern: /gas safe/i, field: "credentials" },
  { id: "oftec", label: "OFTEC (oil)", pattern: /oftec/i, field: "credentials" },
  { id: "niceic", label: "NICEIC", pattern: /niceic/i, field: "credentials" },
  { id: "napit", label: "NAPIT", pattern: /napit/i, field: "credentials" },
  { id: "mla", label: "MLA locksmith", pattern: /\bmla\b|master locksmith/i, field: "credentials" },
  { id: "which", label: "Which? Trusted Trader", pattern: /which\?/i, field: "credentials" },
  { id: "bwc", label: "Buy with Confidence", pattern: /buy with confidence|trading standards approved/i, field: "credentials" },
  { id: "trustmark", label: "TrustMark", pattern: /trustmark/i, field: "credentials" },
  { id: "arb", label: "ARB Approved", pattern: /\barb approved/i, field: "credentials" },
  { id: "nfrc", label: "NFRC roofer", pattern: /nfrc|national federation of roofing/i, field: "credentials" },
  { id: "fensa", label: "FENSA", pattern: /fensa/i, field: "credentials" },
  { id: "mcs", label: "MCS certified", pattern: /\bmcs\b/i, field: "credentials" },
  { id: "pca", label: "Property Care Association", pattern: /property care association/i, field: "credentials" },
  { id: "bpca", label: "BPCA or NPTA", pattern: /\bbpca\b|\bnpta\b|pest control association|pest technicians/i, field: "credentials" },
  { id: "bar", label: "British Association of Removers", pattern: /british association of removers/i, field: "credentials" },
  { id: "sweeps", label: "NACS, Guild or HETAS sweep", pattern: /\bnacs\b|guild of master sweeps|\bhetas\b/i, field: "credentials" },
  { id: "nasc", label: "NASC scaffolder", pattern: /\bnasc\b/i, field: "credentials" },
  { id: "emergency", label: "Emergency or 24-hour", pattern: /emergency|24.?hour|24\/7|out of hours/i, field: "services" },
];
