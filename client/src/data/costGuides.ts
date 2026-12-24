/**
 * Cost guides for common household jobs. Every price is a range quoted by a named UK cost guide,
 * read on 10 December 2026 (see `sources` on each guide). Ranges are shown as the sources give them:
 * we do not invent local prices, and we do not publish any listed business's prices.
 */

export type CostRow = { item: string; range: string; note?: string };
export type CostSource = { label: string; href: string; updated: string };
export type CostSection = { heading: string; body?: string; points?: string[] };
export type CostFaq = { question: string; answer: string };

export type CostGuide = {
  slug: string;
  path: string;
  title: string;
  description: string;
  headline: string;
  shortAnswer: string;
  tableHeading: string;
  tableNote: string;
  rows: CostRow[];
  sections: CostSection[];
  faqs: CostFaq[];
  sources: CostSource[];
  /** Directory pages a reader goes to next, best first. */
  next: Array<{ label: string; href: string }>;
};

export const COST_GUIDES_PUBLISHED = "2026-12-10";

const SOUTH_EAST_NOTE = "UK cost guides quote national ranges. Labour in Southampton and South Hampshire is usually priced in the middle to upper part of those ranges, below London, so treat the top half of each range as the safer budget.";

export const costGuides: CostGuide[] = [
  {
    slug: "boiler-replacement-cost-southampton",
    path: "/guides/boiler-replacement-cost-southampton/",
    title: "New Boiler Cost in Southampton (2026 Prices)",
    description: "How much a new combi, system or regular boiler costs to fit in Southampton in 2026, conversions, extras like power flushing, and what to ask a Gas Safe engineer",
    headline: "How much does a new boiler cost in Southampton? 2026 prices",
    shortAnswer: "A like-for-like combi boiler replacement, supplied and fitted, typically costs £2,500 to £4,000 according to Checkatrade's 2026 cost guide. Changing from a regular (tank in the loft) system to a combi costs more, at around £4,000, because of the extra pipework and removing the tanks. Moving the boiler to another room adds roughly £750 to £1,000.",
    tableHeading: "Typical 2026 prices, supplied and fitted",
    tableNote: "Ranges from Checkatrade (October 2026) and MyJobQuote (October 2026). Check whether each quote includes VAT.",
    rows: [
      { item: "Combi boiler, like for like", range: "£2,500 to £4,000", note: "The most common job in Southampton's terraces, semis and flats." },
      { item: "System boiler, like for like", range: "Around £3,000", note: "For homes with a hot water cylinder and more than one bathroom." },
      { item: "Regular (conventional) boiler", range: "Around £3,000", note: "Older systems with tanks in the loft." },
      { item: "Regular or system to combi conversion", range: "Around £4,000", note: "MyJobQuote gives £2,500 to £4,500 for a conventional to combi swap." },
      { item: "Back boiler to combi", range: "£3,200 to £5,800", note: "Includes removing the old fire and back boiler." },
      { item: "Moving the boiler", range: "£750 to £1,000", note: "Depends on the distance, pipework and where the flue can go." },
      { item: "Power flush", range: "Around £1,000", note: "Only if the system is full of sludge; ask the engineer to show why." },
      { item: "Magnetic system filter", range: "£120 to £250 fitted", note: "Usually required for the manufacturer's warranty." },
    ],
    sections: [
      { heading: "What changes the price", points: [
        "The boiler itself: a mid-range combi costs roughly £600 to £2,300 to buy, so the make and model is a big part of the quote.",
        "Whether the flue, gas pipe and condensate pipe can stay where they are. Moving them adds labour.",
        "The size of the system: more radiators and bathrooms mean a larger output boiler, or a system boiler and cylinder.",
        "Extras such as a filter, smart controls, thermostatic radiator valves and a power flush.",
        "Warranty length: some makers give longer warranties when an accredited installer fits the boiler and registers it.",
      ] },
      { heading: "Hard water in Southampton", body: "Mains water across Southampton, Eastleigh and Fareham is hard. Limescale shortens the life of combi boiler heat exchangers. Building regulations guidance asks for scale protection on the cold feed to a new combi where the water is harder than 200 parts per million, which covers much of this area, so check that the quote includes a scale reducer." },
      { heading: "Gas Safe, registration and paperwork", points: [
        "Only a Gas Safe registered engineer can fit a gas boiler. Check the engineer's ID card and the business on the Gas Safe Register before work starts.",
        "A new boiler is notifiable work. The installer should register it, and you should receive a Building Regulations compliance certificate within about a month.",
        "Keep the commissioning checklist (the Benchmark page in the manual). You will need it for warranty claims and when you sell the house.",
        "Oil boilers need an OFTEC registered technician instead, and LPG needs a Gas Safe engineer qualified for LPG.",
      ] },
      { heading: "Heat pumps instead of a gas boiler", body: "If you are thinking about an air source heat pump, the government's Boiler Upgrade Scheme gives a grant towards the cost through an MCS certified installer. Check the current grant amount and eligibility on GOV.UK before you get quotes, because heat pumps need a survey of the home's heat loss and often larger radiators." },
    ],
    faqs: [
      { question: "How long does it take to replace a boiler?", answer: "A like-for-like combi swap usually takes one day. A conversion from a regular system to a combi, or moving the boiler, usually takes two to three days because tanks are removed and pipework changes." },
      { question: "Do I need a power flush with a new boiler?", answer: "Not always. The system must be cleaned before a new boiler goes in, but a chemical clean is often enough. Ask the engineer to explain why a power flush is needed if one is in the quote." },
      { question: "Can I get a new boiler on finance or a grant?", answer: "Many installers offer finance, which is a credit agreement, so read the terms. Grants for gas boilers are limited to some low-income households through energy company schemes. The Boiler Upgrade Scheme grant applies to heat pumps and biomass boilers, not gas boilers." },
    ],
    sources: [
      { label: "Checkatrade: new boiler cost", href: "https://www.checkatrade.com/blog/cost-guides/new-boiler-cost/", updated: "October 2026" },
      { label: "MyJobQuote: boiler installation cost", href: "https://www.myjobquote.co.uk/costs/installing-a-new-boiler", updated: "20 October 2026" },
      { label: "Gas Safe Register", href: "https://www.gassaferegister.co.uk/", updated: "Official register" },
      { label: "GOV.UK: Boiler Upgrade Scheme", href: "https://www.gov.uk/apply-boiler-upgrade-scheme", updated: "Official guidance" },
    ],
    next: [
      { label: "Compare plumbers and heating engineers", href: "/plumbers/" },
      { label: "Plumbers in Southampton", href: "/plumbers/southampton/" },
      { label: "How to check a tradesperson", href: "/guides/checking-a-builder/" },
    ],
  },
  {
    slug: "rewiring-cost-southampton",
    path: "/guides/rewiring-cost-southampton/",
    title: "House Rewiring Cost in Southampton (2026 Prices)",
    description: "What a full rewire costs in Southampton in 2026 by house size, how long it takes, consumer units, EICRs, making good and the Part P paperwork you need.",
    headline: "How much does it cost to rewire a house in Southampton? 2026 prices",
    shortAnswer: "A full rewire of a three-bedroom house typically costs £4,500 to £8,000, according to MyBuilder's 2026 price guide, and MyJobQuote puts the average at about £6,500. That usually covers the electrician's work and a new consumer unit, but not replastering and redecorating, which can add £500 to £2,000 or more.",
    tableHeading: "Typical 2026 prices for a full rewire",
    tableNote: "Ranges from MyBuilder (28 October 2026); averages and timescales from MyJobQuote (3 November 2026). Check whether each quote includes VAT.",
    rows: [
      { item: "1-bedroom flat", range: "£3,000 to £4,800", note: "About 2 to 3 days." },
      { item: "2-bedroom house or flat", range: "£3,500 to £5,800", note: "About 3 to 4 days. MyJobQuote average: £4,500." },
      { item: "3-bedroom house", range: "£4,500 to £8,000", note: "About 4 to 10 days. MyJobQuote average: £6,500." },
      { item: "4-bedroom house", range: "£6,000 to £10,000", note: "About 5 to 7 days or more. MyJobQuote average: £8,500." },
      { item: "Consumer unit (fuse board) replacement", range: "£500 to £1,500", note: "On its own, without a rewire." },
      { item: "EICR (electrical condition report)", range: "£150 to £300", note: "Tells you whether a rewire is needed at all." },
      { item: "Making good: plastering and decorating", range: "£500 to £2,000+", note: "Often excluded from rewire quotes. Ask." },
    ],
    sections: [
      { heading: "Do you need a full rewire?", body: "Start with an electrical installation condition report (EICR). It grades faults by urgency and shows whether the wiring can be kept, partly replaced or must be replaced. Signs of an old installation include rubber or fabric-covered cables, a wooden-backed fuse box with rewireable fuses, no RCD protection and very few sockets. Many Southampton homes built before the 1970s, including Victorian terraces in Shirley, Portswood and Freemantle, have been partly rewired over the years, so an EICR often finds a mix." },
      { heading: "What changes the price", points: [
        "The number of rooms, sockets, lights and circuits you want. Adding extra sockets now is cheaper than later.",
        "Whether the home is lived in during the work. An empty house is faster and cheaper to rewire.",
        "Solid walls and ceilings, which take longer to chase than stud walls.",
        "Extras such as outside sockets, an EV charger circuit, smoke and heat alarms, and data cabling.",
        "Whether making good (filling chases, replastering and redecorating) is included.",
      ] },
      { heading: "Part P and the certificates you should get", points: [
        "A rewire and a consumer unit change are notifiable work under Part P of the Building Regulations.",
        "An electrician registered with a competent person scheme such as NICEIC or NAPIT can self-certify the work. Check the business on the Electrical Competent Person register.",
        "You should get an Electrical Installation Certificate and, within about a month, a Building Regulations compliance certificate. Keep both for when you sell.",
        "Private landlords in England must have an EICR at least every five years and give tenants a copy.",
      ] },
      { heading: "Rewiring a listed building or a home in a conservation area", body: "Internal rewiring of an unlisted home does not need planning permission. In a listed building, chasing historic plaster, lifting old floorboards or adding external lights can need listed building consent, so ask the council before work starts. This matters most in central Winchester, Romsey and parts of Old Town Southampton." },
    ],
    faqs: [
      { question: "Can I live in the house during a rewire?", answer: "Usually yes, but expect dust, lifted floorboards and no power in parts of the house for some days. Many people move out for a few days for a full rewire, which can also make the job quicker and cheaper." },
      { question: "How long does house wiring last?", answer: "Modern PVC-insulated wiring often lasts 25 years or more, but what matters is its condition. An EICR is recommended at least every 10 years for an owner-occupied home and every 5 years for a rented one." },
      { question: "Does a new consumer unit mean I need a rewire?", answer: "No. A consumer unit can be replaced on its own if the existing wiring tests safely. The electrician must test the circuits first, and faults found during testing may need fixing before the new unit can be certified." },
    ],
    sources: [
      { label: "MyBuilder: cost to rewire a house", href: "https://www.mybuilder.com/electrical/price-guides/cost-to-rewire-a-house", updated: "28 October 2026" },
      { label: "MyJobQuote: cost to rewire a house", href: "https://www.myjobquote.co.uk/costs/rewiring-a-house", updated: "3 November 2026" },
      { label: "Electrical Competent Person register", href: "https://www.electricalcompetentperson.co.uk/", updated: "Official register" },
    ],
    next: [
      { label: "Compare electricians", href: "/electricians/" },
      { label: "Electricians in Southampton", href: "/electricians/#area-southampton" },
      { label: "Electricians in Winchester", href: "/electricians/#area-winchester" },
    ],
  },
  {
    slug: "new-roof-cost-southampton",
    path: "/guides/new-roof-cost-southampton/",
    title: "New Roof Cost in Southampton & Hampshire (2026)",
    description: "What a new roof or re-roof costs in Southampton in 2026: pitched, hipped and flat roofs, scaffolding, building control rules and how to compare roofers' quotes.",
    headline: "How much does a new roof cost in Southampton? 2026 prices",
    shortAnswer: "Checkatrade's 2026 cost guide puts a typical re-roof of a three-bedroom semi at about £12,000, with gable roofs at £7,000 to £16,250 and hipped roofs at £9,250 to £18,000 before VAT. A flat roof on an extension or garage costs much less, at about £2,800 to £7,500. Scaffolding is often extra, at about £700 to £1,300 to put up and take down.",
    tableHeading: "Typical 2026 prices for a roof replacement",
    tableNote: "Ranges from Checkatrade (October 2026), plus VAT, assuming a 64 m² pitched roof or a 32 m² flat roof. Style examples from MyBuilder (21 August 2026).",
    rows: [
      { item: "Gable (pitched, two slopes)", range: "£7,000 to £16,250", note: "About £110 to £260 per m². Common on terraces and semis." },
      { item: "Hipped (slopes on all sides)", range: "£9,250 to £18,000", note: "About £145 to £285 per m². More cutting and ridge work." },
      { item: "Typical 3-bed semi", range: "About £12,000", note: "Checkatrade's typical figure." },
      { item: "Typical 4-bed detached", range: "About £17,000", note: "Checkatrade's typical figure." },
      { item: "Flat roof replacement", range: "£2,800 to £7,500", note: "About £45 to £120 per m². Extensions, dormers and garages." },
      { item: "Garage flat roof re-felt", range: "£1,000 to £2,000", note: "Average about £1,500." },
      { item: "Scaffolding", range: "£700 to £1,300", note: "Set-up and removal, plus weekly hire. Often quoted separately." },
      { item: "Skip hire", range: "About £320 a week", note: "For a 6 to 8 yard skip, if not in the quote." },
    ],
    sections: [
      { heading: "Repair, re-roof or new roof structure?", body: "Many roofs only need repairs: slipped tiles, ridge and hip re-bedding or a new valley. A re-roof replaces the tiles or slates, battens and membrane on the existing timbers. A new roof structure, at roughly £6,500 to £20,000 or more, is only needed when the rafters themselves have failed. Ask any roofer who recommends replacement to show you photos of the problem." },
      { heading: "Materials and lifespan", points: [
        "Concrete tiles: usually the lowest cost; about 40 to 75 years.",
        "Clay tiles: common on older Hampshire homes; about 50 to 100 years or more.",
        "Natural slate: usually the most expensive; about 75 to 200 years.",
        "Flat roofs: felt, EPDM rubber or GRP fibreglass. Ask for the guarantee period on the membrane itself.",
      ] },
      { heading: "Rules to check before a re-roof", points: [
        "Re-roofing with similar materials does not normally need planning permission. In a conservation area, on a listed building or where an Article 4 direction applies, check with the council first, especially if the material or colour will change.",
        "Replacing more than a quarter of a roof's covering is normally building work under the Building Regulations, which can mean adding insulation. A roofer registered with a competent person scheme can self-certify it; otherwise apply to building control.",
        "Scaffolding on a pavement or road needs a licence from the highway authority, such as Southampton City Council or Hampshire County Council. The scaffolding firm usually applies for it.",
        "Bats are protected, and are found in many older roofs near the New Forest and the river valleys. If you suspect bats, get a survey before work starts.",
      ] },
      { heading: "Comparing roofers' quotes", points: [
        "Ask each roofer to price the same scope: covering, membrane, battens, ridge and hips, flashings, gutters and fascias.",
        "Check whether scaffolding, skips, VAT and waste removal are included.",
        "Ask for the guarantee in writing, and whether it is insurance-backed.",
        "Never pay in full up front, and be wary of door-to-door offers to fix a roof after a storm.",
      ] },
    ],
    faqs: [
      { question: "How long does it take to re-roof a house?", answer: "A typical pitched re-roof on a semi or terrace takes about a week, depending on the weather and size. Chimneys, roof windows and repairs to timbers can add time." },
      { question: "Do I need planning permission for a new roof?", answer: "Usually not, if you replace it with similar materials and do not raise the height. Check with the council if the home is listed, in a conservation area or covered by an Article 4 direction, or if you plan a different material." },
      { question: "Will home insurance pay for a new roof?", answer: "Insurance usually covers sudden storm damage, not wear and tear. If a roof fails because it is old, a claim is likely to be refused, so check your policy before you budget." },
    ],
    sources: [
      { label: "Checkatrade: roof replacement cost", href: "https://www.checkatrade.com/blog/cost-guides/roof-replacement-cost/", updated: "October 2026" },
      { label: "MyBuilder: new roof cost", href: "https://www.mybuilder.com/roofing/price-guides/new-roof-cost", updated: "21 August 2026" },
      { label: "Planning Portal", href: "https://www.planningportal.co.uk/", updated: "Official guidance" },
    ],
    next: [
      { label: "Compare roofers in Southampton", href: "/services/roofing/southampton/" },
      { label: "Roofing firms across Hampshire", href: "/services/roofing/" },
      { label: "How to check a builder", href: "/guides/checking-a-builder/" },
    ],
  },
  {
    slug: "bathroom-cost-southampton",
    path: "/guides/bathroom-cost-southampton/",
    title: "New Bathroom Cost in Southampton (2026 Prices)",
    description: "How much a new bathroom or shower room costs to fit in Southampton in 2026: supply and fit, labour by trade, extras, timescales and the rules that apply.",
    headline: "How much does a new bathroom cost in Southampton? 2026 prices",
    shortAnswer: "A typical new bathroom, supplied and fitted, costs £5,500 to £8,000 according to Checkatrade's 2026 cost guide, with high-end or complex bathrooms from about £14,000. Labour alone usually runs £2,000 to £4,000, according to MyBuilder, before you choose a suite, tiles and fittings.",
    tableHeading: "Typical 2026 prices",
    tableNote: "Totals from Checkatrade (March 2026); labour and fittings from MyBuilder (26 October 2026). Ranges are for a standard-sized family bathroom.",
    rows: [
      { item: "Budget to mid-range bathroom, supply and fit", range: "£5,500 to £8,000", note: "Average about £7,000." },
      { item: "High-end or complex bathroom", range: "£14,000+", note: "Moving the soil pipe, wet rooms, premium tiles." },
      { item: "Labour (all trades)", range: "£2,000 to £4,000", note: "Fitter £1,500 to £3,000; plumber £600 to £1,500; tiler £500 to £1,500; electrician £200 to £600." },
      { item: "Wall tiling", range: "£950 to £1,250" },
      { item: "Shower installation", range: "£250 to £750", note: "Supply and fit; electric, mixer or power shower." },
      { item: "Shower enclosure", range: "£350 to £800" },
      { item: "Toilet, fitted", range: "£175 to £350" },
      { item: "Underfloor heating", range: "About £100 per m²" },
    ],
    sections: [
      { heading: "What changes the price", points: [
        "Keeping the bath, toilet and basin where they are. Moving the toilet means moving the soil pipe, which is the single biggest extra.",
        "The suite and tiles you choose: a bath ranges from about £300 to £2,000 or more, and a vanity basin from about £200 to £1,200.",
        "Whether walls need replastering or boarding after the old tiles come off.",
        "Electrical work: new lighting, an extractor fan, shaver points or underfloor heating.",
        "Who manages the job: one bathroom company, or separate plumber, tiler and electrician.",
      ] },
      { heading: "Rules that apply to bathrooms", points: [
        "New electrical circuits and work in the bathroom zones are notifiable under Part P. Use a registered electrician who will certify it.",
        "A new or replaced extractor fan must meet the ventilation rules in Part F of the Building Regulations.",
        "Moving drainage or adding a new soil pipe connection may need building control approval.",
        "An unvented hot water cylinder must be fitted by someone qualified to Part G3 and registered.",
      ] },
      { heading: "Hard water and showers", body: "Southampton's water is hard, which leaves scale on glass, taps and shower heads. Ask about easy-clean glass coatings, thermostatic valves with scale-resistant cartridges and, if you have a combi boiler, whether the flow rate suits the shower you want. A softener is an option, but keep a hard water tap for drinking." },
      { heading: "How long it takes", body: "A full bathroom usually takes about one to two weeks, according to Checkatrade: roughly 6 to 12 days for a small budget bathroom and 7 to 15 days for a standard one. Plan for a few days without a working bath or shower if it is your only bathroom." },
    ],
    faqs: [
      { question: "Is it cheaper to buy the bathroom suite myself?", answer: "Sometimes, but fitters may charge more to install customer-supplied items, and you take the risk if something arrives damaged or the wrong size. Agree in writing who orders what and who is responsible for checking it." },
      { question: "Do I need a plumber or a bathroom fitter?", answer: "A bathroom fitter usually manages the whole job and brings in a tiler and electrician. A plumber may be enough if you are only replacing the suite in the same positions and the walls are already tiled." },
      { question: "Does a new bathroom need building regulations approval?", answer: "Replacing a suite in the same place does not. New electrical circuits, a new extractor fan, new drainage connections or an unvented cylinder can be notifiable, so ask the installer how each is certified." },
    ],
    sources: [
      { label: "Checkatrade: new bathroom cost", href: "https://www.checkatrade.com/blog/cost-guides/new-bathroom-cost/", updated: "March 2026" },
      { label: "MyBuilder: bathroom fitting cost", href: "https://www.mybuilder.com/pricing-guides/bathroom-fitting-cost", updated: "26 October 2026" },
    ],
    next: [
      { label: "Kitchen and bathroom fitters in Southampton", href: "/services/kitchens-and-bathrooms/southampton/" },
      { label: "Compare plumbers", href: "/plumbers/" },
      { label: "Electricians in Southampton", href: "/electricians/#area-southampton" },
    ],
  },
  {
    slug: "damp-proofing-cost-southampton",
    path: "/guides/damp-proofing-cost-southampton/",
    title: "Damp Proofing Cost in Southampton (2026 Prices)",
    description: "What damp proofing costs in Southampton in 2026: damp surveys, injected damp proof courses, penetrating damp, condensation fixes and tanking, with sources.",
    headline: "How much does damp proofing cost in Southampton? 2026 prices",
    shortAnswer: "A damp survey costs £100 to £600, and an injected damp proof course costs about £800 to £1,200 for a terraced house, £1,500 to £2,500 for a semi and £2,000 to £5,000 for a detached house, according to Checkatrade's November 2026 guide. Those prices are for the damp course only. Replastering, skirting boards and redecorating are extra, and many Southampton damp problems are condensation or penetrating damp that need a different, often cheaper, fix.",
    tableHeading: "Typical 2026 prices",
    tableNote: "Ranges from Checkatrade (November 2026 and June 2026) and MyJobQuote (October and November 2026). Checkatrade's damp course prices include VAT; check whether each quote does.",
    rows: [
      { item: "Damp survey", range: "£100 to £600", note: "Checkatrade's average is about £300. MyJobQuote gives £150 to £500." },
      { item: "Injected damp proof course, terraced house", range: "£800 to £1,200", note: "The damp course only, including VAT." },
      { item: "Injected damp proof course, semi-detached", range: "£1,500 to £2,500" },
      { item: "Injected damp proof course, detached", range: "£2,000 to £5,000" },
      { item: "Injection, one wall", range: "£560 to £2,200", note: "MyJobQuote; about £100 per metre on interior walls, according to Checkatrade." },
      { item: "Damp proof membrane retrofit", range: "£2,000 to £6,000", note: "Terraced £2,000 to £4,000, semi £3,000 to £5,000, detached £4,000 to £6,000." },
      { item: "Penetrating damp, small localised repair", range: "£300 to £1,500", note: "£1,000 to £5,000 or more where outside repairs are needed." },
      { item: "Penetrating damp, internal wall treatment", range: "£120 to £200 per metre", note: "Or about £400 to £600 per wall." },
      { item: "Extractor fan for condensation", range: "Around £300", note: "Supplied and fitted." },
      { item: "Basement or cellar tanking", range: "£100 to £200 per m²", note: "Checkatrade's average is about £125 per m²." },
    ],
    sections: [
      { heading: "Find out which kind of damp it is first", body: "Damp falls into three kinds, and each has a different fix. Rising damp comes up from the ground and leaves a tide mark up to about a metre high on ground floor walls. Penetrating damp gets in from outside through leaking gutters, failed pointing, cracked render or high ground levels. Condensation comes from moisture inside the home and shows as black mould on cold walls, window reveals and corners. Most damp in Southampton homes is condensation or penetrating damp, so a survey that names the cause can save you paying for a damp course you do not need." },
      { heading: "What changes the price", points: [
        "The cause: fixing a gutter or lowering a flower bed against the wall costs far less than injecting a damp course.",
        "How much wall is affected, and whether it is one wall or the whole ground floor.",
        "Making good: removing old plaster, replastering with a salt-resistant plaster, new skirting boards and redecorating are usually priced separately.",
        "Access: furniture, kitchens and fitted units along the wall add time.",
        "Solid brick walls in older terraces, which may need lime-based repairs rather than modern cement or gypsum.",
      ] },
      { heading: "Older homes in Southampton", body: "Victorian and Edwardian terraces in Shirley, Freemantle, Portswood, Polygon and Bevois Valley have solid brick walls with no cavity. Damp in these homes is often caused by cement render or pointing that traps moisture, raised paths and patios that bridge the original damp course, or blocked air bricks under suspended timber floors. Ask the surveyor to check these before recommending chemical treatment." },
      { heading: "Rented homes", body: "If you rent and damp or mould is affecting your health, your landlord must deal with it. Report it to the landlord in writing first. If they do not act, Southampton City Council's private sector housing team, or the council for your area, can inspect the home." },
      { heading: "Guarantees and independent surveys", points: [
        "Ask what the guarantee covers, how long it lasts and whether it is insured if the firm stops trading.",
        "A treatment firm's survey is often free or deducted from the work. An independent surveyor who does not sell treatments costs more but has no reason to oversell.",
        "Property Care Association members are assessed and follow a code, and its CSRT qualification is held by many damp surveyors.",
      ] },
    ],
    faqs: [
      { question: "How long does damp proofing take?", answer: "MyJobQuote puts an injected damp course on one wall at about two and a half days and a whole house at about five days, plus time for the walls to dry before final decorating. A plastic damp course on one wall can take half a day." },
      { question: "Is damp proofing worth it before selling a house?", answer: "If a buyer's survey flags damp, the lender may ask for a report or a guarantee. An independent damp survey first tells you whether treatment is needed at all, which is often cheaper than agreeing to a price cut." },
      { question: "Can I fix condensation myself?", answer: "Often, yes. Heat rooms steadily, open trickle vents, use extractor fans when cooking and showering, dry clothes outside or in a vented dryer, and leave a gap between furniture and outside walls. If mould keeps coming back, ask about a positive input ventilation unit or better extraction." },
    ],
    sources: [
      { label: "Checkatrade: damp proof course cost", href: "https://www.checkatrade.com/blog/cost-guides/damp-course-cost/", updated: "November 2026" },
      { label: "Checkatrade: damp proofing cost", href: "https://www.checkatrade.com/blog/cost-guides/damp-proofing-cost/", updated: "June 2026" },
      { label: "MyJobQuote: rising damp treatment cost", href: "https://www.myjobquote.co.uk/costs/treating-rising-damp", updated: "25 November 2026" },
      { label: "MyJobQuote: penetrating damp treatment cost", href: "https://www.myjobquote.co.uk/costs/penetrating-damp-treatment", updated: "8 October 2026" },
    ],
    next: [
      { label: "Compare damp proofing specialists", href: "/damp-proofing-specialists/" },
      { label: "Damp proofing specialists in Southampton", href: "/damp-proofing-specialists/#area-southampton" },
      { label: "Plasterers for making good", href: "/plasterers/" },
    ],
  },
];

export function getCostGuide(path: string) {
  const normalised = path.endsWith("/") ? path : `${path}/`;
  return costGuides.find((guide) => guide.path === normalised);
}

export { SOUTH_EAST_NOTE };
