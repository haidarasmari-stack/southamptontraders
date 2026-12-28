/**
 * Homeowner guidance shown on service, service-in-area and location pages:
 * what affects the price of each kind of work, frequently asked questions,
 * and how to check a business before hiring it.
 *
 * Everything here is general guidance or comes from the directory data.
 * No ratings, reviews or vetting claims are made. The only prices are budget guides worked out
 * with the cost calculator's own rates, never a listed business's price.
 */
import { areaDetails } from "@/data/pageContent";
import { estimateCost, formatPounds, type ProjectTypeId } from "@/lib/extensionCost";
import { getBuildersForLocation, getBuildersForServiceInLocation, getLocation, getService, locations, serviceTrade } from "@/data/catalog";

export type Faq = { question: string; answer: string };

/** Which council handles planning and building control for each launch area. */
export const localCouncils: Record<string, { council: string; note?: string }> = {
  southampton: { council: "Southampton City Council" },
  eastleigh: { council: "Eastleigh Borough Council", note: "Valley Park and the Ampfield side of Chandler's Ford are in Test Valley borough instead. Planning and building control requirements depend on the exact site address and work proposed. Check the council's address-specific guidance before finalising a design." },
  "hedge-end": { council: "Eastleigh Borough Council", note: "For a project in Hedge End, check the exact property address and any site-specific restrictions with the council before finalising a design." },
  fareham: { council: "Fareham Borough Council" },
  winchester: { council: "Winchester City Council", note: "Parts of the district fall within the South Downs National Park, where the National Park Authority decides planning applications." },
  totton: { council: "New Forest District Council" },
  "new-forest": { council: "New Forest District Council", note: "Inside the New Forest National Park, planning applications go to the New Forest National Park Authority instead." },
  romsey: { council: "Test Valley Borough Council" },
};

/** Local planning guides, linked from the matching area and service-in-area pages. */
export const localGuides: Record<string, { href: string; label: string }> = {
  southampton: { href: "/guides/loft-conversions-southampton/", label: "Loft conversions in Southampton: planning and approvals" },
  winchester: { href: "/guides/house-extensions-winchester/", label: "House extensions in Winchester: planning guide" },
  totton: { href: "/guides/extensions-totton-new-forest/", label: "Extending your home in Totton and the New Forest" },
  "new-forest": { href: "/guides/extensions-totton-new-forest/", label: "Extending your home in Totton and the New Forest" },
};

/** Area-specific planning points, each backed by the council, National Park Authority or Planning Portal guidance linked from the local guides. */
const localPlanningNotes: Record<string, string> = {
  southampton: "Southampton has several conservation areas, where loft conversions that enlarge the roof and side extensions need planning permission. An Article 4 direction made in 2012 also means turning a family home into a small HMO needs planning permission.",
  winchester: "Much of historic Winchester is covered by conservation areas, and about 40% of the district lies in the South Downs National Park. In both, side extensions and loft conversions that enlarge the roof need planning permission, and listed buildings need listed building consent.",
  totton: "Homes inside the New Forest National Park, such as in Ashurst, have fewer permitted development rights, and outside the park's four main villages the National Park generally limits extensions to 30% of the original floorspace.",
  "new-forest": "Inside the New Forest National Park, permitted development rights are reduced, and outside the four main villages (Ashurst, Brockenhurst, Lyndhurst and Sway) the National Park generally limits extensions to 30% of the original floorspace.",
  romsey: "Romsey town centre is a conservation area, where side extensions and loft conversions that enlarge the roof need planning permission.",
  "hedge-end": "Botley's historic centre is a conservation area with tighter rules, and many houses on Hedge End's newer estates had permitted development rights removed by a planning condition, so check your address's planning history first.",
  fareham: "Wickham and part of Whiteley are in Winchester City Council's district, so check which council covers your address.",
};

/** Distinct local planning context for service-area pages; additional facts are limited to sourced area-specific notes. */
export function localPlanningContext(locationSlug: string) {
  const place = getLocation(locationSlug);
  const authority = localCouncils[locationSlug];
  if (!place || !authority) return undefined;
  return {
    areaName: place.name,
    council: authority.council,
    note: localPlanningNotes[locationSlug] ?? authority.note ?? "Planning and building control requirements depend on the exact property and proposed work. Check the address with the council before committing to a design.",
  };
}

function planningFaq(locationSlug: string): Faq | undefined {
  const place = getLocation(locationSlug);
  const entry = localCouncils[locationSlug];
  if (!place || !entry) return undefined;
  const note = localPlanningNotes[locationSlug];
  return {
    question: `Do I need planning permission for an extension or loft conversion in ${place.name}?`,
    answer: `Often not for a house: many single-storey rear extensions and loft conversions can be built under permitted development, within national size limits. Flats, and homes in conservation areas or National Parks, have fewer rights.${note ? ` ${note}` : ""} If you are unsure, ask ${entry.council} or apply for a Lawful Development Certificate. Building regulations approval is needed either way.`,
  };
}

/**
 * Free material and budget calculators on BrickSums (bricksums.co.uk), a separate
 * site run by the same owner. Shown on service pages so homeowners can size up
 * materials before talking to builders. These are external estimating tools,
 * not Southampton Traders price guides.
 */
const BS = "https://bricksums.co.uk";
export const bricksumsHome = `${BS}/`;
export const materialCalculators: Record<string, Array<{ label: string; href: string }>> = {
  extensions: [
    { label: "Extension cost calculator: fees, VAT and contingency", href: `${BS}/extension-cost-calculator/` },
    { label: "Concrete calculator for foundations", href: `${BS}/concrete-calculator/` },
    { label: "Brick and block calculator", href: `${BS}/brick-calculator/` },
  ],
  renovations: [
    { label: "Plaster calculator", href: `${BS}/plaster-calculator/` },
    { label: "Paint calculator", href: `${BS}/paint-calculator/` },
    { label: "Skip size calculator", href: `${BS}/skip-size-calculator/` },
  ],
  "loft-conversions": [
    { label: "Plaster calculator", href: `${BS}/plaster-calculator/` },
    { label: "Flooring calculator", href: `${BS}/flooring-calculator/` },
    { label: "Extension cost calculator for fees and contingency", href: `${BS}/extension-cost-calculator/` },
  ],
  "new-builds": [
    { label: "Concrete calculator", href: `${BS}/concrete-calculator/` },
    { label: "Brick and block calculator", href: `${BS}/brick-calculator/` },
    { label: "MOT Type 1 sub-base calculator", href: `${BS}/mot-type-1-calculator/` },
  ],
  brickwork: [
    { label: "Brick and block calculator", href: `${BS}/brick-calculator/` },
    { label: "How many bricks for a garden wall?", href: `${BS}/guides/how-many-bricks-for-a-garden-wall/` },
  ],
  roofing: [
    { label: "Skip size calculator", href: `${BS}/skip-size-calculator/` },
  ],
  plastering: [
    { label: "Plaster calculator: bags for walls and ceilings", href: `${BS}/plaster-calculator/` },
    { label: "Paint calculator for after plastering", href: `${BS}/paint-calculator/` },
  ],
  groundworks: [
    { label: "Concrete calculator", href: `${BS}/concrete-calculator/` },
    { label: "MOT Type 1 sub-base calculator", href: `${BS}/mot-type-1-calculator/` },
    { label: "Skip size and soil weight calculator", href: `${BS}/skip-size-calculator/` },
  ],
  "kitchens-and-bathrooms": [
    { label: "Tile, adhesive and grout calculator", href: `${BS}/tile-calculator/` },
    { label: "Flooring calculator", href: `${BS}/flooring-calculator/` },
  ],
  "carpentry-and-joinery": [
    { label: "Flooring calculator", href: `${BS}/flooring-calculator/` },
  ],
};

/** Factors that change the price of each kind of work. Deliberately no price figures. */
export const costFactors: Record<string, string[]> = {
  extensions: [
    "Size, number of storeys and how complex the roof is",
    "Foundations and ground conditions, including nearby trees and drains",
    "Steelwork, glazing and how much of the existing house is opened up",
    "Whether drawings, structural calculations and approval fees are included",
    "The finish level: kitchen, flooring, heating and decoration",
  ],
  renovations: [
    "The condition of the property once walls and floors are opened up",
    "Rewiring, replumbing or heating changes",
    "How many trades are needed and who coordinates them",
    "Whether you are living in the property during the work",
    "Fixtures and finishes you choose",
  ],
  "loft-conversions": [
    "Type of conversion: rooflight, dormer, hip-to-gable or mansard",
    "Roof structure, head height and any steel beams needed",
    "Staircase position and fire-safety upgrades to the rest of the house",
    "Insulation, heating and whether a bathroom is added",
    "Scaffolding time and access to the roof",
  ],
  "new-builds": [
    "Plot conditions, access and services connections",
    "House size, design and specification",
    "Planning conditions and any required surveys",
    "Structural warranty and building control costs",
    "Whether the price is for the shell or a finished home",
  ],
  brickwork: [
    "Length and height of wall, or area of repointing",
    "Brick type and how hard it is to match existing brickwork",
    "Foundations needed for new walls",
    "Scaffolding and access",
    "Removal of old material and making good",
  ],
  roofing: [
    "Roof area, pitch and number of storeys",
    "Repair, partial strip or full re-roof",
    "Covering: concrete tiles, clay tiles, slate or a flat-roof system",
    "Scaffolding and how long it stays up",
    "Replacing battens, membrane, leadwork, fascias or guttering",
  ],
  plastering: [
    "Area of walls and ceilings",
    "Skim coat, full re-plaster or plasterboarding",
    "Condition of the existing surface and removal of old plaster",
    "Access, such as stairwells and high ceilings",
    "Protection and clear-up of the room",
  ],
  groundworks: [
    "Volume of digging and spoil to remove",
    "Ground conditions and the depth of foundations needed",
    "Drainage runs and connections to sewers",
    "Access for diggers and lorries",
    "Underground services that need tracing or moving",
  ],
  "kitchens-and-bathrooms": [
    "Supply and fit, or fit only",
    "Moving plumbing, waste pipes, gas or electrics",
    "Tiling, waterproofing and flooring",
    "Units, worktops and sanitaryware chosen",
    "Removal of the old room and making good walls",
  ],
  "electrical-services": [
    "Number and type of fittings, circuits or repairs",
    "Condition of existing wiring and consumer unit",
    "Access, lifting floorboards or chasing walls",
    "Testing, certification and any required notification",
    "Making good and replacing finishes after the work",
  ],
  "carpentry-and-joinery": [
    "Whether items are made to measure or ready-made",
    "Timber or board material, hardware and finish",
    "Dimensions, design complexity and fitting time",
    "Site access and removal of existing items",
    "Painting, staining or other finishing work",
  ],
  plumbing: [
    "Repair, replacement or new pipework and fixtures",
    "Access to pipes behind walls or beneath floors",
    "Choice of taps, sanitaryware and other fittings",
    "Drainage connections and disposal of old items",
    "Making good after access and installation work",
  ],
};

/** Two general questions for each kind of work. */
const serviceFaqs: Record<string, Faq[]> = {
  extensions: [
    { question: "Do I need planning permission for an extension?", answer: "Not always. Many single-storey rear extensions can be built under permitted development rights, but there are limits on size and height, and the rules differ for conservation areas and flats. Check with your council or the Planning Portal before you commit to a design." },
    { question: "Does an extension need Building Regulations approval?", answer: "Yes. Extensions need Building Regulations approval covering structure, fire safety, insulation and drainage, even when planning permission is not needed. Agree with your builder who will apply to building control and book inspections." },
  ],
  renovations: [
    { question: "Do renovations need Building Regulations approval?", answer: "Some do. Removing structural walls, rewiring, new heating systems and replacement windows normally need approval or certification. Cosmetic work such as decorating usually does not. Ask the builder which parts of your project are notifiable." },
    { question: "How do I avoid surprise costs on a renovation?", answer: "Get a survey or opening-up work before pricing where possible, and agree in writing how unforeseen work will be priced and approved before it is carried out." },
  ],
  "loft-conversions": [
    { question: "Do I need planning permission for a loft conversion?", answer: "Many loft conversions fall under permitted development, but dormers on the front of the house, conversions in conservation areas and flats usually need planning permission. Building Regulations approval is needed in almost all cases." },
    { question: "Will I need a party wall agreement?", answer: "If the work affects a wall shared with a neighbour, as often happens in terraced and semi-detached houses, the Party Wall etc. Act 1996 usually requires you to give your neighbour notice before work starts." },
  ],
  "new-builds": [
    { question: "Do I need planning permission to build a new house?", answer: "Yes. A new dwelling always needs full planning permission. Some builders price from approved drawings, while others can work with your architect before approval." },
    { question: "Do new homes need a warranty?", answer: "Mortgage lenders usually expect a structural warranty or a professional consultant's certificate on a new home. Ask each builder how they provide this before you sign." },
  ],
  brickwork: [
    { question: "Do garden walls need planning permission?", answer: "Walls up to 1 metre high next to a road, or up to 2 metres elsewhere, usually do not need planning permission, but listed buildings and conservation areas have stricter rules. Check with your council if you are unsure." },
    { question: "Can new brickwork match my existing walls?", answer: "Often, but it depends on finding a close brick and mortar. Ask the bricklayer how they will source a match and whether they can build a small sample panel first." },
  ],
  roofing: [
    { question: "Does a new roof need Building Regulations approval?", answer: "Replacing more than a quarter of a roof's covering usually needs Building Regulations approval, which can include upgrading insulation. Some roofers can self-certify through a competent person scheme. Ask how your job will be signed off." },
    { question: "Should I get a roof repaired or replaced?", answer: "It depends on the age and condition of the covering and timbers. Ask roofers to explain their recommendation and show photos of the problem areas, and compare more than one opinion." },
  ],
  plastering: [
    { question: "How long before I can paint new plaster?", answer: "New plaster needs to dry fully before painting, which can take days or weeks depending on thickness, the room and the weather. Ask your plasterer for drying guidance and use a mist coat first." },
    { question: "Should I skim or re-plaster?", answer: "A skim coat suits sound walls with a poor surface. Walls with blown, cracked or damp plaster may need hacking off and re-plastering or boarding. A plasterer can tell you after seeing the walls." },
  ],
  groundworks: [
    { question: "Who checks foundations for an extension?", answer: "Building control inspects foundation excavations before concrete is poured. Agree with your groundworker or main builder who books this inspection." },
    { question: "Do I need permission to connect to a public sewer?", answer: "Yes. New connections to a public sewer need approval from the water company, and building over or near a public sewer may also need its agreement. In this area that is usually Southern Water." },
  ],
  "kitchens-and-bathrooms": [
    { question: "Who can do the gas and electrical work in a new kitchen?", answer: "Gas work must be done by a Gas Safe registered engineer. New electrical circuits, and most electrical work in bathrooms, must be certified under Building Regulations, usually by an electrician registered with a competent person scheme." },
    { question: "Should I buy my own kitchen or bathroom suite?", answer: "Some fitters supply everything, others fit only. Buying your own can give you more choice, but check who is responsible if a part is damaged, missing or faulty." },
  ],
  "electrical-services": [
    { question: "What should I include when asking for an electrical quote?", answer: "Describe the circuits, fittings or repairs involved, share photographs if useful, and ask the electrician to set out the work, access and making-good included in the price." },
    { question: "What paperwork should I ask for after electrical work?", answer: "Ask the electrician in advance what inspection, test results or certificate applies to the particular work, and request the relevant paperwork when it is finished." },
  ],
  "carpentry-and-joinery": [
    { question: "What is the difference between carpentry and joinery?", answer: "The terms overlap in everyday use. Ask each business which parts of your project it undertakes, such as fitting doors and floors or making and installing bespoke items." },
    { question: "How should I prepare for a fitted joinery quote?", answer: "Share approximate dimensions, photographs or drawings and explain the materials and finish you want. Confirm whether measuring, supply, fitting and finishing are included." },
  ],
  plumbing: [
    { question: "What details help a plumber quote for a repair?", answer: "Describe the fixture or pipe affected, when the issue occurs and any visible water damage. Ask whether investigation, replacement parts and repairs to finishes are included." },
    { question: "Can every plumber carry out gas work?", answer: "Gas work has separate legal registration requirements. Ask who will carry it out and check the engineer's current status on the official Gas Safe Register before work starts." },
  ],
};

const directoryFaq: Faq = {
  question: "Does Southampton Traders vet or recommend these businesses?",
  answer: "No. Listings are compiled from public company and trade sources, and listing is not an endorsement. Before hiring, check the business yourself: look it up on Companies House, ask for proof of insurance, and confirm any trade memberships with the scheme directly.",
};

function councilAnswer(locationSlug: string) {
  const entry = localCouncils[locationSlug];
  const place = getLocation(locationSlug);
  if (!entry || !place) return undefined;
  return `Planning applications and building control in ${place.name} are handled by ${entry.council}.${entry.note ? ` ${entry.note}` : ""} You can also use a registered building control approver instead of the council for building control.`;
}

export function faqsForServiceArea(serviceSlug: string, locationSlug: string): Faq[] {
  const service = getService(serviceSlug);
  const place = getLocation(locationSlug);
  if (!service || !place) return [];
  const trade = serviceTrade(serviceSlug).toLowerCase();
  const count = getBuildersForServiceInLocation(serviceSlug, locationSlug).length;
  const council = councilAnswer(locationSlug);
  return [
    { question: `How many ${trade} are listed in ${place.name}?`, answer: `Southampton Traders currently lists ${count} businesses in ${place.name} (${place.postcodeCoverage}) that include ${service.name.toLowerCase()} among their services. We add more as each business is checked.` },
    ...(serviceFaqs[serviceSlug] ?? []),
    ...(council ? [{ question: `Who handles planning and building control in ${place.name}?`, answer: council }] : []),
    ...(serviceSlug === "extensions" || serviceSlug === "loft-conversions" ? [planningFaq(locationSlug)].filter((faq): faq is Faq => Boolean(faq)) : []),
    { question: "How many quotes should I get?", answer: "Getting at least three written quotes based on the same brief makes it easier to compare scope and price. Ask each business to list what is included and excluded." },
    directoryFaq,
  ];
}

/** "About £36,500 to £48,500" for a standard-finish project at Southampton rates, fees in, VAT out. */
export function southamptonBudget(projectType: ProjectTypeId, area: number) {
  const total = estimateCost({ projectType, finish: "standard", area, locationSlug: "southampton", kitchen: false, bathroom: false, fees: true, includeVat: false }).total;
  return `${formatPounds(total.low)} to ${formatPounds(total.high)}`;
}

/** Price questions for the service pages people search with "cost" in mind. */
const serviceCostFaqs: Record<string, () => Faq[]> = {
  extensions: () => [
    { question: "How much does a house extension cost in Southampton?", answer: `Using our cost calculator's 2026 rates, a 15 m² single-storey rear extension with a standard finish works out at roughly ${southamptonBudget("single-storey", 15)} before VAT, including design, engineering and approval fees. A 40 m² two-storey extension is roughly ${southamptonBudget("double-storey", 40)}. A new kitchen, bi-fold doors, extra steel or drainage changes add to that. Treat these as budget guides and compare at least three written quotes from the same drawings.` },
    { question: "How long does an extension take to build?", answer: "A single-storey rear extension usually takes 10 to 16 weeks on site once work starts, and a two-storey extension 4 to 6 months. Allow 2 to 4 months before that for drawings, planning or a Lawful Development Certificate, building regulations and party wall notices." },
  ],
  "loft-conversions": () => [
    { question: "How much does a loft conversion cost in Southampton?", answer: `Using our cost calculator's 2026 rates, a 20 m² roof-window loft conversion with a standard finish works out at roughly ${southamptonBudget("loft-rooflight", 20)} before VAT, and a 25 m² rear dormer at roughly ${southamptonBudget("loft-dormer", 25)}, including design, engineering and approval fees. A shower room adds about £5,000 to £10,000. Compare at least three written quotes from the same brief.` },
    { question: "How long does a loft conversion take?", answer: "Most dormer loft conversions take 6 to 10 weeks on site, and roof-window conversions a little less. Much of the early work happens from scaffolding, so you can usually stay in the house until the new staircase goes in." },
  ],
};

export function faqsForService(serviceSlug: string): Faq[] {
  const service = getService(serviceSlug);
  if (!service) return [];
  const trade = serviceTrade(serviceSlug).toLowerCase();
  const areas = locations.filter((location) => getBuildersForServiceInLocation(serviceSlug, location.slug).length > 0).map((location) => location.name);
  return [
    ...(serviceCostFaqs[serviceSlug]?.() ?? []),
    ...(serviceFaqs[serviceSlug] ?? []),
    ...(areas.length ? [{ question: `Which areas do the listed ${trade} cover?`, answer: `Listings for ${service.name.toLowerCase()} currently cover ${areas.join(", ")}. Each business sets its own working area, so confirm that it covers your postcode.` }] : []),
    { question: "How many quotes should I get?", answer: "Getting at least three written quotes based on the same brief makes it easier to compare scope and price. Ask each business to list what is included and excluded." },
    directoryFaq,
  ];
}

export function faqsForLocation(locationSlug: string): Faq[] {
  const place = getLocation(locationSlug);
  if (!place) return [];
  const count = getBuildersForLocation(locationSlug).length;
  const council = councilAnswer(locationSlug);
  return [
    { question: `How many builders are listed in ${place.name}?`, answer: `Southampton Traders currently lists ${count} business profiles in ${place.name} (${place.postcodeCoverage}). Some businesses cover more than one area. We add more as each business is checked.` },
    ...(council ? [{ question: `Who handles planning and building control in ${place.name}?`, answer: council }] : []),
    ...[planningFaq(locationSlug)].filter((faq): faq is Faq => Boolean(faq)),
    ...(areaDetails[locationSlug]?.faqs ?? []),
    { question: "What should I check before hiring a builder?", answer: "Check the company on Companies House if it is a limited company, ask for proof of public liability insurance, confirm any trade memberships with the scheme itself, and get a written quote with a clear scope and payment schedule." },
    directoryFaq,
  ];
}

/** Official places homeowners can check a business or a project themselves. */
export const hiringChecks: Array<{ heading: string; body: string; link?: { label: string; href: string } }> = [
  { heading: "Look the company up", body: "Limited companies are listed on Companies House. Check the company is active, its registered address, and how long it has been trading.", link: { label: "Search Companies House", href: "https://find-and-update.company-information.service.gov.uk/" } },
  { heading: "Ask for proof of insurance", body: "Ask to see a current public liability insurance certificate, and check the cover and expiry date. For larger jobs, ask whether the business also has employer's liability cover." },
  { heading: "Confirm trade memberships directly", body: "If a business says it belongs to a scheme, check the scheme's own register rather than relying on a logo. TrustMark is the government-endorsed quality scheme for work in the home.", link: { label: "Search TrustMark", href: "https://www.trustmark.org.uk/" } },
  { heading: "Gas work needs Gas Safe registration", body: "By law, anyone working on gas appliances or pipework must be on the Gas Safe Register. Ask for their registration number and check it.", link: { label: "Check the Gas Safe Register", href: "https://www.gassaferegister.co.uk/" } },
  { heading: "Check how the work will be signed off", body: "Electrical, window and heating work can be self-certified by members of a competent person scheme. Other work needs building control approval from your council or a registered building control approver.", link: { label: "Competent person schemes on GOV.UK", href: "https://www.gov.uk/guidance/competent-person-scheme-current-schemes-and-how-schemes-are-authorised" } },
  { heading: "Get it in writing and pay in stages", body: "Get a written quote with the scope, exclusions, timings and payment schedule. Avoid paying large sums up front, and tie payments to completed stages of work." },
  { heading: "Know your rights", body: "Under the Consumer Rights Act 2015, a trader must carry out work with reasonable care and skill. If you sign a contract at home, you usually have 14 days to cancel.", link: { label: "Citizens Advice consumer help", href: "https://www.citizensadvice.org.uk/consumer/" } },
];
