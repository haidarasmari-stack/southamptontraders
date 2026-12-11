import { builders, getLocation, locations, phoneHref, type BuilderProfile } from "./catalog";

/**
 * Plumbers, electricians and locksmiths. Kept apart from the builder catalog so builder counts,
 * builder area pages and builder profiles are unchanged. Every record below was researched on
 * 9 December 2026 from the sources named in `sources` (see research/trades-2026-12-09.md).
 * Only facts found in those sources are used: no ratings, reviews or availability claims.
 */

export type TradeSlug = "plumbers" | "electricians" | "locksmiths" | "painters-and-decorators" | "landscapers" | "tree-surgeons";

export type TradeRegister = { label: string; href: string };

export type Trade = {
  slug: TradeSlug;
  /** URL segment for profiles, e.g. /plumber/<slug>/ */
  profileBase: string;
  singular: string;
  plural: string;
  /** schema.org LocalBusiness subtype. */
  schemaType: "Plumber" | "Electrician" | "Locksmith" | "HousePainter" | "HomeAndConstructionBusiness";
  /** Builder service whose page lists building firms that also offer this work. */
  relatedServiceSlug?: string;
  intro: string;
  registers: TradeRegister[];
  checks: Array<{ heading: string; body: string }>;
  callTips: string[];
  faqs: Array<{ question: string; answer: string }>;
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
export const TRADE_LISTINGS_CHECKED = "9 to 11 December 2026";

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
const APL: TradeRegister = { label: "Association of Professional Landscapers", href: "https://www.landscaper.org.uk/" };
const TRUSTMARK: TradeRegister = { label: "TrustMark", href: "https://www.trustmark.org.uk/" };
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
