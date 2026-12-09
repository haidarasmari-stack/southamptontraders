import { builders, getLocation, locations, phoneHref, type BuilderProfile } from "./catalog";

/**
 * Plumbers, electricians and locksmiths. Kept apart from the builder catalog so builder counts,
 * builder area pages and builder profiles are unchanged. Every record below was researched on
 * 9 December 2026 from the sources named in `sources` (see research/trades-2026-12-09.md).
 * Only facts found in those sources are used: no ratings, reviews or availability claims.
 */

export type TradeSlug = "plumbers" | "electricians" | "locksmiths";

export type TradeRegister = { label: string; href: string };

export type Trade = {
  slug: TradeSlug;
  /** URL segment for profiles, e.g. /plumber/<slug>/ */
  profileBase: string;
  singular: string;
  plural: string;
  /** schema.org LocalBusiness subtype. */
  schemaType: "Plumber" | "Electrician" | "Locksmith";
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
};

export const TRADE_RESEARCH_DATE = "9 December 2026";

/** Minimum listings before a trade-in-town page is published, matching the builder pages. */
export const MIN_TRADE_AREA_PROFILES = 3;

const GAS_SAFE: TradeRegister = { label: "Gas Safe Register", href: "https://www.gassaferegister.co.uk/" };
const WATERSAFE: TradeRegister = { label: "WaterSafe (approved plumbers)", href: "https://www.watersafe.org.uk/" };
const ELECTRICAL_CP: TradeRegister = { label: "Electrical Competent Person register", href: "https://www.electricalcompetentperson.co.uk/" };
const NICEIC: TradeRegister = { label: "NICEIC contractor search", href: "https://www.niceic.com/find-contractor" };
const NAPIT: TradeRegister = { label: "NAPIT member search", href: "https://www.napit.org.uk/" };
const MLA: TradeRegister = { label: "Master Locksmiths Association", href: "https://www.locksmiths.co.uk/" };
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
