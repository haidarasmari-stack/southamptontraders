/**
 * Longer, original guidance shown on the pages that get the most search impressions
 * but rank lowest: the Totton and Romsey area pages, and the extensions, loft conversion
 * and new build service pages.
 *
 * Everything here is general guidance about how this kind of work is approved and built
 * in South Hampshire. No ratings or claims about listed businesses are made. Area cost
 * examples are worked out from the cost calculator's own rates (see lib/extensionCost.ts),
 * never quoted as a listed builder's price.
 */
import type { ProjectTypeId } from "@/lib/extensionCost";

export type ContentStep = { heading: string; body: string };
export type ContentLink = { label: string; href: string };

/** A worked example priced with the cost calculator: standard finish, design and approval fees included, VAT excluded. */
export type AreaCostExample = { projectType: ProjectTypeId; area: number; label: string; note: string };
export type AreaFaq = { question: string; answer: string };

export type AreaDetail = {
  heading: string;
  intro: string[];
  points: ContentStep[];
  links: ContentLink[];
  /** Neighbourhoods and villages the area page covers, in the words people search with. */
  places?: string[];
  costIntro?: string;
  costExamples?: AreaCostExample[];
  /** Extra questions answered on the area page, added to the shared location FAQs. */
  faqs?: AreaFaq[];
};

export type ServiceDetail = {
  heading: string;
  intro: string[];
  typesHeading: string;
  types: ContentStep[];
  stepsHeading: string;
  steps: ContentStep[];
  localHeading: string;
  local: ContentStep[];
  links: ContentLink[];
};

const floodRiskLink: ContentLink = { label: "Check flood risk for an address (GOV.UK)", href: "https://check-long-term-flood-risk.service.gov.uk/" };
const partyWallGuide: ContentLink = { label: "Party wall agreements explained", href: "/guides/party-wall-agreements/" };
const planningGuide: ContentLink = { label: "Do I need planning permission?", href: "/guides/planning-permission/" };
const calculatorLink: ContentLink = { label: "Extension and loft cost calculator", href: "/extension-cost-calculator/" };
const checkingGuide: ContentLink = { label: "How to check a builder before you hire", href: "/guides/checking-a-builder/" };

export const areaDetails: Record<string, AreaDetail> = {
  totton: {
    heading: "Extending or improving a home in Totton",
    intro: [
      "Totton grew quickly in the second half of the 20th century, so much of its housing is semi-detached and detached family homes on estates around Calmore, Testwood, Hounsdown and Rushington, with older terraces and villas closer to the town centre and Eling. That shapes the work people ask builders for here: single-storey rear extensions, garage conversions, hip-to-gable and dormer loft conversions on semis, and kitchen and bathroom refits.",
      "Because SO40 straddles the edge of the New Forest, the same street layout can come with different planning rules a mile apart. Before you ask for quotes, confirm which planning authority covers your address and whether your house still has its permitted development rights.",
    ],
    points: [
      { heading: "Which planning authority?", body: "New Forest District Council decides applications for Totton, Eling, Calmore and Marchwood. Homes inside the New Forest National Park, including Ashurst and parts of Netley Marsh, go to the New Forest National Park Authority, which generally limits extensions outside its four main villages to 30% of the original floorspace." },
      { heading: "Check your permitted development rights", body: "On estates built from the 1980s onwards, the original planning permission sometimes removed permitted development rights for extensions or loft conversions. Search your address on the council's planning register, or ask for a Lawful Development Certificate, before you rely on them." },
      { heading: "Low-lying ground and flooding", body: "Land near the River Test, the Eling and Redbridge waterfront and Bartley Water is low-lying. Check the long-term flood risk for your address; a builder may need to raise floor levels or use flood-resilient materials, and building control will look at drainage." },
      { heading: "Shared walls and sewers", body: "Most Totton semis and terraces share a wall, so steel beams or foundations near the boundary usually need Party Wall Act notices. Many gardens also have a shared public sewer running through them, and building over or within 3 metres of one needs Southern Water's agreement." },
    ],
    links: [
      { label: "Extensions in Totton and the New Forest: planning rules", href: "/guides/extensions-totton-new-forest/" },
      partyWallGuide,
      checkingGuide,
      floodRiskLink,
      calculatorLink,
    ],
    places: ["Totton town centre", "Eling", "Calmore", "Testwood", "Hounsdown", "Rushington", "Netley Marsh", "Marchwood", "Ashurst", "Cadnam"],
    costIntro: "Typical Totton projects, priced with our cost calculator's South Hampshire rates. Figures are for a standard finish, include design and approval fees, and exclude VAT. Use them to set a budget, then compare written quotes.",
    costExamples: [
      { projectType: "single-storey", area: 15, label: "Single-storey rear extension, about 15 m²", note: "A typical kitchen-diner extension on a 1960s to 1990s semi." },
      { projectType: "garage", area: 15, label: "Garage conversion, about 15 m²", note: "Common on Calmore and Hounsdown estates with an integral or attached garage." },
      { projectType: "loft-dormer", area: 25, label: "Dormer loft conversion, about 25 m²", note: "A rear dormer with a bedroom and shower room on a semi or detached house." },
    ],
    faqs: [
      { question: "Is my Totton home in the New Forest National Park?", answer: "Most of Totton, Eling, Calmore and Marchwood is outside the National Park and planning is decided by New Forest District Council. Ashurst and parts of Netley Marsh are inside it, where the New Forest National Park Authority decides applications and extensions are usually limited to 30% of the original floorspace. Check your address on the National Park Authority's online map before you design anything." },
      { question: "How much does a house extension cost in Totton?", answer: "Using our cost calculator's rates, a 15 m² single-storey rear extension with a standard finish works out at roughly £36,500 to £48,500 before VAT, including design and approval fees. Steel beams, bi-fold doors, drainage changes and a new kitchen add to that. Treat this as a budget guide and get at least three written quotes from the same brief." },
      { question: "How long does planning permission take in Totton?", answer: "New Forest District Council, like other councils, aims to decide most householder applications within 8 weeks of a valid application. Allow extra time for drawings beforehand and for any conditions afterwards. If your project fits permitted development, a Lawful Development Certificate gives written confirmation, usually in a similar timescale." },
    ],
  },
  romsey: {
    heading: "Building work in Romsey and nearby villages",
    intro: [
      "Romsey is a historic market town: Georgian and Victorian buildings and the Abbey sit at its centre, ringed by post-war estates and newer developments such as Abbotswood. Around it, villages like Braishfield, Ampfield, Timsbury and Wellow have older cottages alongside modern detached houses. Common projects range from careful repairs and kitchen updates in period homes to rear extensions and loft conversions on newer houses.",
      "The type of house matters more than usual here. Older homes in the conservation area often need consent for changes that would be permitted elsewhere, while newer estates can have their permitted development rights removed by planning condition.",
    ],
    points: [
      { heading: "Conservation area and listed buildings", body: "Romsey town centre is a conservation area with many listed buildings. Side extensions, roof enlargements and some window or door changes there need planning permission, and any change to a listed building, inside or out, needs listed building consent from Test Valley Borough Council." },
      { heading: "Newer estates", body: "Houses on more recent developments sometimes have permitted development rights removed by a condition on the original planning permission. Check the planning history of your address before designing an extension or loft conversion." },
      { heading: "Rivers and flood risk", body: "Parts of Romsey near the River Test and its streams, such as Tadburn Lake, have flooded in the past. Check the long-term flood risk for your address, and ask builders how they would handle floor levels and drainage if it is at risk." },
      { heading: "Choosing a builder for an older home", body: "For period properties, ask to see similar work, and whether the builder uses lime mortar and breathable materials where the original walls need them. Modern cement and impermeable paints can trap damp in older solid walls." },
    ],
    links: [
      planningGuide,
      partyWallGuide,
      checkingGuide,
      floodRiskLink,
      calculatorLink,
    ],
    places: ["Romsey town centre", "Abbotswood", "Cupernham", "Tadburn", "Ampfield", "Braishfield", "Timsbury", "Michelmersh", "Awbridge", "Lockerley", "Sherfield English", "Wellow"],
    costIntro: "Typical Romsey projects, priced with our cost calculator's South Hampshire rates. Figures are for a standard finish, include design and approval fees, and exclude VAT. Period homes in the conservation area often need extra design work and traditional materials, so expect quotes towards or above the top of these ranges.",
    costExamples: [
      { projectType: "single-storey", area: 20, label: "Single-storey rear extension, about 20 m²", note: "A kitchen or family room extension on a post-war or newer house." },
      { projectType: "loft-rooflight", area: 20, label: "Loft conversion with roof windows, about 20 m²", note: "Keeps the roof shape, which matters in the conservation area." },
      { projectType: "double-storey", area: 30, label: "Double-storey extension, about 30 m² over two floors", note: "Common on larger detached houses in the villages and newer estates." },
    ],
    faqs: [
      { question: "Is my Romsey home in a conservation area?", answer: "Romsey town centre, around the Abbey, the Market Place and the older streets leading off it, is a conservation area, and Test Valley Borough Council publishes maps of its conservation area boundaries. Inside one, side extensions, roof enlargements such as dormers, and some cladding or window changes need planning permission even where they would be permitted elsewhere." },
      { question: "Do I need listed building consent for work in Romsey?", answer: "If your building is listed, yes for any work that affects its character, inside or out, including replacing windows, removing walls or changing the roof. Doing listed building work without consent is a criminal offence. Check the National Heritage List for England for your address, and talk to Test Valley Borough Council's conservation team early." },
      { question: "How much does a house extension cost in Romsey?", answer: "Using our cost calculator's rates, a 20 m² single-storey rear extension with a standard finish works out at roughly £48,500 to £64,500 before VAT, including design and approval fees. Work on listed or conservation-area homes usually costs more because of extra drawings, consents and traditional materials. Get at least three written quotes from the same brief." },
    ],
  },
  "hedge-end": {
    heading: "Building work in Hedge End, West End and Botley",
    intro: [
      "Hedge End grew from a village of about 1,000 people in the 1950s to a town of more than 20,000, most of it after the M27 opened nearby. As a result most homes here are detached and semi-detached houses on estates built from the 1970s onwards, including Grange Park, Kings Copse and Cranbourne Park, with older Victorian and Edwardian houses along St John's Road and around the old village centre. Typical projects are kitchen refits and knock-throughs, single-storey rear extensions, garage conversions and loft conversions.",
      "The SO30 postcode also covers West End and Botley. All three are in Eastleigh Borough, so one council deals with planning and building control, but rules still vary from street to street: newer estates often have planning conditions, and Botley's historic centre is a conservation area.",
    ],
    points: [
      { heading: "One council for planning", body: "Eastleigh Borough Council decides planning applications and offers building control for Hedge End, West End and Botley. You can use a registered building control approver instead for building regulations." },
      { heading: "Check your estate's planning conditions", body: "Many houses on Hedge End's 1980s to 2000s estates were approved with conditions that remove permitted development rights, or have covenants in the deeds about extensions and garages. Search your address on Eastleigh's planning register and read your title deeds before relying on permitted development." },
      { heading: "Botley conservation area", body: "Botley's historic village centre is a conservation area; Eastleigh Borough Council adopted an updated appraisal for it in December 2025. Extensions, roof changes and new windows there are judged more strictly, and listed buildings need listed building consent." },
      { heading: "Kitchen refits and knock-throughs", body: "A like-for-like kitchen refit rarely needs planning permission, but removing a load-bearing wall needs structural calculations and building regulations approval, and new circuits or a moved boiler need certificates from registered electricians and Gas Safe engineers. Ask each builder who will sign off each part." },
    ],
    links: [
      planningGuide,
      { label: "Botley conservation area (Eastleigh Borough Council)", href: "https://www.eastleigh.gov.uk/planning-and-building/planning-policy-and-implementation/built-heritage/conservation-areas/botley" },
      partyWallGuide,
      checkingGuide,
      calculatorLink,
    ],
    places: ["Hedge End town centre", "Grange Park", "Kings Copse", "Cranbourne Park", "St John's", "Freegrounds", "West End", "Botley"],
    costIntro: "Typical Hedge End projects, priced with our cost calculator's South Hampshire rates. Figures are for a standard finish, include design and approval fees, and exclude VAT. Use them to set a budget, then compare written quotes.",
    costExamples: [
      { projectType: "single-storey", area: 15, label: "Single-storey rear extension, about 15 m²", note: "A typical kitchen-diner or family room extension on an estate house." },
      { projectType: "loft-dormer", area: 25, label: "Dormer loft conversion, about 25 m²", note: "A rear dormer adding a bedroom and shower room." },
      { projectType: "garage", area: 15, label: "Garage conversion, about 15 m²", note: "Check your deeds and planning conditions first on newer estates." },
    ],
    faqs: [
      { question: "Do I need planning permission for a kitchen refit in Hedge End?", answer: "Usually not for a like-for-like kitchen refit inside the house. You may need building regulations approval if you remove a load-bearing wall, add a new window or door opening, or change drainage, and electrical and gas work must be done and certified by registered trades. Extensions to make room for a bigger kitchen follow the normal permitted development or planning rules." },
      { question: "How much does a kitchen extension cost in Hedge End?", answer: "Using our cost calculator's rates, a 15 m² single-storey rear extension with a standard finish works out at roughly £36,500 to £48,500 before VAT, including design and approval fees. The calculator allows a further £12,000 to £20,000 for a new fitted kitchen. Treat these as budget guides and get at least three written quotes from the same brief." },
      { question: "Do builders listed in Hedge End also cover West End and Botley?", answer: "Many do, because the three places share the SO30 postcode and sit close together, but each business sets its own service area. Check the profile and ask the company directly whether it covers your street before arranging a visit." },
    ],
  },
};

export const serviceDetails: Record<string, ServiceDetail> = {
  extensions: {
    heading: "Planning a house extension in Southampton and Hampshire",
    intro: [
      "An extension is usually the biggest building job a homeowner takes on, and most of the risk sits in the months before anyone digs a foundation: getting the design, approvals and neighbour notices right. The guide below follows the order a typical project runs in across Southampton, Eastleigh, Winchester, Fareham, Totton and Romsey.",
    ],
    typesHeading: "Common types of extension",
    types: [
      { heading: "Single-storey rear", body: "The most common project, often to make an open-plan kitchen and dining space. Many can be built under permitted development within set depth and height limits." },
      { heading: "Side return", body: "Fills the narrow passage beside a Victorian or Edwardian terrace, common in Shirley, Portswood and Freemantle. It often involves a party wall and roof glazing." },
      { heading: "Wraparound", body: "Combines a side return and rear extension in an L shape. Because it extends to the side, it usually needs full planning permission." },
      { heading: "Two-storey", body: "Adds bedrooms as well as living space. Two-storey side and rear extensions often need planning permission, and the council will look closely at impact on neighbours' light and privacy." },
    ],
    stepsHeading: "How an extension project usually runs",
    steps: [
      { heading: "1. Brief and budget", body: "Write down the rooms you want, how you will use them, and a budget that leaves 10 to 15% for the unexpected. The same brief will later let you compare quotes like for like." },
      { heading: "2. Measured survey and design", body: "An architect or architectural technologist draws the existing house and the proposal. Ask early about structural steel, drainage and where the kitchen will go, as these drive cost." },
      { heading: "3. Planning route", body: "Check whether the design is permitted development, needs prior approval under the larger home extension scheme, or needs full planning permission. A Lawful Development Certificate gives written proof that permission is not needed." },
      { heading: "4. Building Regulations", body: "Every extension needs building regulations approval, through the council or a registered building control approver. A structural engineer usually provides calculations for beams and foundations." },
      { heading: "5. Neighbours and sewers", body: "Work on a shared wall, or foundations close to a neighbour's, needs Party Wall Act notices served one to two months before work starts. Building over or near a public sewer needs Southern Water's agreement." },
      { heading: "6. Quotes and contract", body: "Send the drawings and brief to at least three builders. Compare what each includes, agree a written contract and tie stage payments to completed work, not dates." },
      { heading: "7. The build", body: "Expect foundations and a building control inspection, walls to roof height, roof and windows (watertight), then first fix, plastering, second fix and decoration." },
      { heading: "8. Sign-off", body: "Keep the building control completion certificate, structural calculations and any electrical and gas certificates. You will need them when you sell." },
    ],
    localHeading: "Local points to check",
    local: [
      { heading: "Which council?", body: "Southampton City, Eastleigh Borough, Winchester City, Fareham Borough, Test Valley Borough and New Forest District councils each run their own planning service. Inside the New Forest and South Downs National Parks, the park authority decides applications." },
      { heading: "Conservation areas", body: "Historic Winchester, Romsey town centre and several Southampton neighbourhoods are conservation areas, where side extensions and some rear extensions need planning permission." },
      { heading: "New Forest 30% limit", body: "In the New Forest National Park, outside Ashurst, Brockenhurst, Lyndhurst and Sway, extensions are generally limited to 30% of the home's original floorspace." },
    ],
    links: [
      { label: "Home extension planning guide", href: "/guides/home-extension-planning/" },
      { label: "House extensions in Winchester", href: "/guides/house-extensions-winchester/" },
      { label: "Extensions in Totton and the New Forest", href: "/guides/extensions-totton-new-forest/" },
      partyWallGuide,
    ],
  },
  "loft-conversions": {
    heading: "Converting a loft in Southampton and Hampshire",
    intro: [
      "A loft conversion adds a bedroom, and often a shower room, without using any garden. Whether your loft is suitable depends mostly on the roof: its height, its shape and how it was built. These are the points worth checking before you ask a loft specialist to quote.",
    ],
    typesHeading: "Types of loft conversion",
    types: [
      { heading: "Rooflight", body: "Windows are set into the existing roof slope with no change to its shape. The cheapest option, but it needs enough head height already." },
      { heading: "Rear dormer", body: "A box-shaped extension on the back roof slope adds full head height. The most common type, and often permitted development on houses." },
      { heading: "Hip-to-gable", body: "The sloping side of a hipped roof is built up into a vertical gable wall. Common on 1930s and post-war semi-detached houses, often combined with a rear dormer." },
      { heading: "Mansard", body: "The rear roof slope is rebuilt almost vertically. Popular on terraces, but it usually needs planning permission." },
    ],
    stepsHeading: "What to check first",
    steps: [
      { heading: "Head height", body: "Measure from the top of the ceiling joists to the underside of the ridge. Around 2.2 metres or more makes a conversion much simpler; less may mean lowering ceilings below or raising the roof." },
      { heading: "How the roof is built", body: "Older houses usually have traditional rafters and purlins, which are easier to open up. Houses from the 1960s onwards often have trussed rafters, which need more structural work and steel to remove." },
      { heading: "Volume limits", body: "Under permitted development, the roof can grow by up to 40 cubic metres on a terraced house and 50 on a semi or detached house, with no extension on the front slope facing a road. Flats, and houses in conservation areas, have no such rights." },
      { heading: "Fire safety and stairs", body: "Building regulations require a protected escape route from the new room down to the front door, which often means fire doors off the staircase and mains-wired smoke alarms. Plan where the new stairs will land early." },
      { heading: "Bats and neighbours", body: "Bats are protected and often roost in lofts; if there are signs of them, you may need a bat survey before work starts. Steel beams set into a shared wall need Party Wall Act notices." },
    ],
    localHeading: "Local points to check",
    local: [
      { heading: "Southampton HMO rule", body: "Across Southampton, an Article 4 direction means converting a family home into a small house in multiple occupation needs planning permission, so a loft created to add lettable rooms needs extra care." },
      { heading: "Conservation areas", body: "In Winchester, Romsey and Southampton's conservation areas, dormers and other roof enlargements need planning permission, and rooflights on front slopes may be restricted." },
      { heading: "National Parks", body: "Homes in the New Forest and South Downs National Parks have reduced permitted development rights for roof alterations, so most dormers there need planning permission." },
    ],
    links: [
      { label: "Loft conversion guide", href: "/guides/loft-conversion/" },
      { label: "Loft conversions in Southampton: planning and approvals", href: "/guides/loft-conversions-southampton/" },
      partyWallGuide,
      checkingGuide,
    ],
  },
  "new-builds": {
    heading: "Building a new home in South Hampshire",
    intro: [
      "Most one-off new homes in this area are built on infill plots, on land split from a large garden, or as replacement dwellings on the site of an older house. Each needs full planning permission, and South Hampshire has a few extra requirements that catch out first-time self-builders. This section covers the order things usually happen in.",
    ],
    typesHeading: "Common new-build projects",
    types: [
      { heading: "Replacement dwelling", body: "Demolishing an existing house and building a new one on the same plot. The principle is often accepted, but size and design are tested against neighbours and local policy." },
      { heading: "Infill or garden plot", body: "A new house on a gap site or part of a large garden. Access, parking, overlooking and drainage are usually the main planning issues." },
      { heading: "Self-build and custom build", body: "You commission the house for yourself, either managing trades or with one builder delivering a finished home. Self-builders may qualify for tax reliefs." },
      { heading: "Small developments", body: "Two or more homes on one site. These bring affordable housing, highways and environmental contributions into play." },
    ],
    stepsHeading: "How a new-build project usually runs",
    steps: [
      { heading: "1. Plot and feasibility", body: "Check title, access, rights of way, trees, ground conditions and where the sewer, water and electricity connections would come from before you buy or commit." },
      { heading: "2. Planning permission", body: "Apply for full permission, or outline permission followed by reserved matters. Expect conditions to discharge, such as materials, landscaping and drainage, before work starts." },
      { heading: "3. Community Infrastructure Levy", body: "Most local councils here charge CIL on new homes. Self-builders can usually claim an exemption, but it must be applied for and approved before work starts." },
      { heading: "4. Building control and warranty", body: "Choose building control and arrange a structural warranty or professional consultant's certificate early. Lenders usually require one, and the warranty provider will inspect during the build." },
      { heading: "5. Quotes and programme", body: "Price from the approved drawings and a specification. Agree whether the price is for a weathertight shell or a finished house, and link stage payments to foundations, wall plate, roof, first fix and completion." },
      { heading: "6. Utilities", body: "Apply early for new connections: Southern Water for sewers and water, and the local network operator, Scottish and Southern Electricity Networks, for electricity. Lead times can be months." },
      { heading: "7. Completion", body: "Building control issues a completion certificate, and the warranty provider issues its final certificate. New homes are zero-rated for VAT, and self-builders can reclaim eligible VAT through HMRC's DIY housebuilders scheme." },
    ],
    localHeading: "South Hampshire requirements",
    local: [
      { heading: "Nutrient neutrality", body: "Because of nitrogen pollution in the Solent, new homes in catchments draining to it usually have to show they will not add to nutrient levels, often by buying credits. Ask your council early." },
      { heading: "Solent and New Forest recreation mitigation", body: "New homes near the Solent's protected coast or the New Forest usually pay a contribution to offset extra visitor pressure on wildlife sites." },
      { heading: "Which authority?", body: "The same six borough and district councils and two National Park Authorities that decide extensions also decide new homes. In the National Parks, new houses are tightly restricted." },
    ],
    links: [
      planningGuide,
      { label: "Self-build VAT refunds on GOV.UK", href: "https://www.gov.uk/vat-building-new-home" },
      checkingGuide,
    ],
  },
};
