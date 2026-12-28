/**
 * Longer, original guidance shown on the pages that get the most search impressions
 * but rank lowest: the town pages for every launch area,
 * and the extensions, loft conversion and new build service pages.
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
  /** Worked budget examples priced at Southampton rates with the cost calculator. */
  costIntro?: string;
  costExamples?: AreaCostExample[];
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
  // Sources checked 28 December 2026: eastleigh.gov.uk (conservation areas; Eastleigh, and Chandler's Ford and Hiltingbury,
  // character area appraisals; 2023 flood risk assessment) and testvalley.gov.uk (planning applications for Valley Park and Ampfield).
  eastleigh: {
    heading: "Extending or improving a home in Eastleigh and Chandler's Ford",
    intro: [
      "Eastleigh grew quickly from the late 1800s as a railway town, and its centre is still a grid of red-brick Victorian and Edwardian terraces and semis. Around it are inter-war estates such as the Aviary Estate, then 1960s and 1970s closes of terraces and semis. Chandler's Ford is different again: mostly detached and semi-detached houses, with large, well-wooded plots around Hiltingbury and Hocombe.",
      "So the work varies street by street. In the town it is often a rear or side-return extension and a loft conversion on a narrow terrace, where the neighbours' walls and light matter most. In Chandler's Ford it is more often a double-storey or wraparound extension, where trees and the look of the street come into it.",
    ],
    points: [
      { heading: "Valley Park and Ampfield are not under Eastleigh", body: "Not every SO53 address is in Eastleigh borough. Valley Park, and the Ampfield side of Chandler's Ford around Hocombe Wood Road and Beechwood Crescent, are in Test Valley, so planning applications there go to Test Valley Borough Council. Check which council you pay council tax to before you apply." },
      { heading: "Conservation areas and street character", body: "Bishopstoke is the conservation area on this side of the borough, and some homes there have lost permitted development rights through an Article 4 direction. The council has also published character studies of Eastleigh and of Chandler's Ford and Hiltingbury, which it can refer to when it considers an application." },
      { heading: "Terraces and shared walls", body: "On a terrace or semi, steel beams set into the shared wall, or new foundations close to the boundary, usually need Party Wall Act notices to the neighbours. Access matters too: ask builders how they will get materials and spoil in and out if there is no side gate." },
      { heading: "Trees and clay soil", body: "Much of the north of the borough sits on heavy, poorly drained clay. Clay shrinks and swells, more so near large trees, so foundations may need to go deeper than usual. Check whether a tree is protected before anyone cuts its roots or branches, and ask for the foundation depth to be shown in the quote." },
      { heading: "Monks Brook and the River Itchen", body: "Land beside Monks Brook in Chandler's Ford and Eastleigh, and beside the Itchen at Bishopstoke, is at risk of flooding, and both have their own flood warning areas. Check the long-term flood risk for your address before you settle floor levels and drainage." },
    ],
    links: [
      { label: "Conservation areas in Eastleigh borough", href: "https://www.eastleigh.gov.uk/planning-and-building/planning-policy-and-implementation/built-heritage/conservation-areas" },
      { label: "Character studies for Eastleigh and Chandler's Ford", href: "https://www.eastleigh.gov.uk/planning-and-building/planning-policy-and-implementation/planning-policy-guidance/character-area-appraisals" },
      planningGuide,
      partyWallGuide,
      floodRiskLink,
      calculatorLink,
    ],
    places: ["Eastleigh town centre", "Bishopstoke", "Fair Oak", "Horton Heath", "Boyatt Wood", "Allbrook", "Chandler's Ford", "Hiltingbury", "Valley Park"],
    costIntro: "Typical Eastleigh and Chandler's Ford projects, priced with our cost calculator's South Hampshire rates. Figures are for a standard finish, include design and approval fees, and exclude VAT. Use them to set a budget, then compare written quotes.",
    costExamples: [
      { projectType: "single-storey", area: 15, label: "Single-storey rear extension, about 15 m²", note: "A kitchen-diner on an inter-war or post-war semi." },
      { projectType: "side-return", area: 12, label: "Side-return extension, about 12 m²", note: "Fills the narrow yard beside the kitchen on a town-centre terrace." },
      { projectType: "double-storey", area: 40, label: "Double-storey extension, about 40 m² over two floors", note: "More common on the larger plots in Chandler's Ford." },
    ],
    faqs: [
      { question: "Is Valley Park under Eastleigh or Test Valley council?", answer: "Test Valley. Valley Park has a Chandler's Ford postal address and an SO53 postcode, but it is a parish in Test Valley borough, so Test Valley Borough Council decides planning applications there. The same goes for the Ampfield part of Chandler's Ford. The rest of Chandler's Ford, and Eastleigh, Bishopstoke and Fair Oak, come under Eastleigh Borough Council." },
      { question: "How much does a house extension cost in Eastleigh?", answer: "Using our cost calculator's rates, a 15 m² single-storey rear extension with a standard finish works out at roughly £36,500 to £48,500 before VAT, including design and approval fees. Deeper foundations near trees, steel beams, bi-fold doors and a new kitchen add to that. Get at least three written quotes from the same brief." },
      { question: "Can I convert the loft of a terraced house in Eastleigh?", answer: "Often, yes. The first checks are the head height under the ridge, where the new stairs will land and whether the roof can take a dormer. Under permitted development a terraced house can gain up to 40 cubic metres of roof space, including any earlier additions. Building regulations approval is always needed, and work on the shared wall usually needs a party wall notice." },
    ],
  },
  // Sources checked 28 December 2026: fareham.gov.uk (conservation areas; Titchfield and Portchester Article 4 pages; Design
  // Guidance SPD, December 2015) and Hampshire County Council's local flood risk strategy (Wallington).
  fareham: {
    heading: "Extending or improving a home in Fareham",
    intro: [
      "The Fareham area runs from the harbour at Portchester to Hill Head on the Solent. It has a Georgian high street, old village centres at Titchfield and Wallington, and a great many 20th-century semis, bungalows and detached houses in between. Rear extensions, garage conversions and loft conversions are the usual ways to add space to those later homes, while the older villages need more care over materials and consents.",
      "Fareham Borough Council publishes its own design guidance for home extensions, with actual measurements in it. Few councils spell it out so clearly, so read it before you pay for drawings, and ask your designer to show how the plans meet it.",
    ],
    points: [
      { heading: "The council's rear extension guide", body: "Fareham's design guidance says a rear extension up to 3 metres deep, measured from the back of the neighbouring houses, will normally be acceptable. A deeper one may still be fine if it is set in from the boundary, or stays behind a 45-degree line drawn from the centre of the neighbour's window." },
      { heading: "Going up two storeys", body: "For two-storey extensions the guide looks for at least 12.5 metres between a neighbour's rear windows and the new wall, 11 metres from first-floor windows to the boundary they face, and 22 metres between facing windows. Those distances rule out some plans on smaller plots, so measure up first." },
      { heading: "13 conservation areas", body: "They are Cams Hall, Catisfield, Fareham High Street, Hook, Osborn Road, Portchester Castle Street, Sarisbury Green, Swanwick Shore, Titchfield, Titchfield Abbey, Town Quay, Wallington and Warsash. Permitted development rights are tighter in all of them." },
      { heading: "Extra controls in Titchfield and Portchester", body: "Parts of the Titchfield and Portchester Castle Street conservation areas have Article 4 directions. In Titchfield, some properties need planning permission even to change windows, doors, roof coverings, porches, chimneys or front walls that can be seen from the road. Look your address up before you order replacement windows." },
      { heading: "Rivers, harbour and coast", body: "Central Wallington has flooded from the river, and low-lying parts of Portchester and Fareham Quay are at risk from the sea. Check the long-term flood risk for your address. A builder may need to raise floor levels or use materials that cope with getting wet." },
    ],
    links: [
      { label: "Fareham's design guidance for extensions (PDF)", href: "https://www.fareham.gov.uk/PDF/planning/local_plan/FBCDesignGuidanceSPD.pdf" },
      { label: "Conservation areas in Fareham borough", href: "https://www.fareham.gov.uk/planning/conservation/conservationareas.aspx" },
      planningGuide,
      partyWallGuide,
      floodRiskLink,
      calculatorLink,
    ],
    places: ["Fareham town centre", "Portchester", "Wallington", "Catisfield", "Titchfield", "Stubbington", "Hill Head", "Segensworth", "Whiteley", "Wickham", "Knowle"],
    costIntro: "Typical Fareham projects, priced with our cost calculator's South Hampshire rates. Figures are for a standard finish, include design and approval fees, and exclude VAT. Use them to set a budget, then compare written quotes.",
    costExamples: [
      { projectType: "single-storey", area: 15, label: "Single-storey rear extension, about 15 m²", note: "Three metres deep across a 5-metre-wide house, which fits the council's usual depth." },
      { projectType: "garage", area: 15, label: "Garage conversion, about 15 m²", note: "Suits later estate houses with an integral or attached garage." },
      { projectType: "loft-dormer", area: 25, label: "Dormer loft conversion, about 25 m²", note: "A bedroom and shower room in the roof of a semi or bungalow." },
    ],
    faqs: [
      { question: "How deep can a rear extension be in Fareham?", answer: "If you need planning permission, Fareham's design guidance says up to 3 metres beyond the back of the neighbouring houses will normally be acceptable, and sometimes more if it is set in from the boundary or passes a 45-degree test. Under national permitted development rules, a single-storey rear extension can usually be 3 metres deep on a terraced or semi-detached house and 4 metres on a detached one without a planning application. The rules are tighter in conservation areas for some types of extension." },
      { question: "How much does a house extension cost in Fareham?", answer: "Using our cost calculator's rates, a 15 m² single-storey rear extension with a standard finish works out at roughly £36,500 to £48,500 before VAT, including design and approval fees. Steel beams, bi-fold doors, drainage changes and a new kitchen add to that. Treat this as a budget guide and get at least three written quotes from the same brief." },
      { question: "Can I replace my windows in Titchfield without planning permission?", answer: "Not always. Since 18 September 2017 an Article 4 direction has meant that some properties in Titchfield's conservation area need planning permission to alter windows and doors that can be seen from a road or open space. It also covers things like roof materials, porches, chimneys and front walls. Fareham Borough Council's Conservation Planner can tell you whether your home is included, on 01329 236100. Listed buildings need listed building consent as well." },
    ],
  },
  // Sources checked 28 December 2026: newforestnpa.gov.uk (extensions guidance, Local Plan policy DP36), newforest.gov.uk
  // (conservation areas) and the Christchurch Bay coastal erosion strategy (New Forest District Council, 2024).
  "new-forest": {
    heading: "Extending or improving a home in the New Forest",
    intro: [
      "Two planning authorities cover this area, and which one you are in changes what you can build. The National Park Authority decides applications inside the National Park, including Lyndhurst, Brockenhurst, Burley, Beaulieu and Sway. New Forest District Council decides them outside it, in towns such as Lymington, New Milton, Ringwood, Fordingbridge and Hythe.",
      "The homes are just as mixed: thatched and brick cottages in the villages, Georgian town houses in Lymington, and bungalows and later estates around New Milton, Barton-on-Sea and Hythe. Older cottages often have solid walls and shallow foundations, so choose a builder who has worked on that kind of house before.",
    ],
    points: [
      { heading: "The 30% rule inside the National Park", body: "Outside the four main villages of Ashurst, Brockenhurst, Lyndhurst and Sway, the National Park Authority normally limits extensions to 30% more floorspace. It is measured from the house as it stood on 1 July 1982, or as first built if that was later. You get the 30% once, so earlier extensions use it up." },
      { heading: "Smaller homes have their own limit", body: "Outside those four villages, a home that was 80 m² or less on that date can normally be extended to no more than 100 m² of habitable floorspace in total. Conservatories and outbuildings you add can count towards the limit if they are lived in, so ask for the floorspace sums before you pay for full drawings." },
      { heading: "Conservation areas in the towns", body: "Outside the National Park, the district has 22 conservation areas, including the centres of Lymington and Ringwood, plus Fordingbridge, Hythe and Milford-on-Sea. Side extensions and roof enlargements need planning permission there. You must also give the council six weeks' notice before work to most trees." },
      { heading: "The coast at Barton and Milford", body: "The cliffs at Barton-on-Sea and Milford-on-Sea are eroding. A 2024 council strategy found about 1,250 properties across the two could be at risk over the next 100 years. If you are near the cliff, get advice on ground conditions and drainage before you design an extension." },
      { heading: "Access, thatch and drainage", body: "Narrow lanes and cattle grids can limit deliveries and skips, so ask how materials will arrive. Thatched roofs need a specialist and careful detailing around chimneys. Some homes are not on mains drainage, and a new bathroom or bedroom can mean checking the septic tank or treatment plant first." },
    ],
    links: [
      { label: "Extensions in Totton and the New Forest: planning rules", href: "/guides/extensions-totton-new-forest/" },
      { label: "National Park Authority guidance on extensions", href: "https://www.newforestnpa.gov.uk/document/domestic-extensions-and-replacement-dwellings-guidance-document/" },
      { label: "Conservation areas outside the National Park", href: "https://newforest.gov.uk/article/1236/Conservation-Areas" },
      planningGuide,
      floodRiskLink,
      calculatorLink,
    ],
    places: ["Lymington", "New Milton", "Barton-on-Sea", "Milford-on-Sea", "Ringwood", "Fordingbridge", "Hythe", "Dibden Purlieu", "Lyndhurst", "Brockenhurst", "Sway", "Burley", "Beaulieu"],
    costIntro: "Typical New Forest projects, priced with our cost calculator's South Hampshire rates plus 5% for the extra design work and materials that National Park and conservation area rules tend to bring. Figures are for a standard finish, include design and approval fees, and exclude VAT.",
    costExamples: [
      { projectType: "single-storey", area: 20, label: "Single-storey rear extension, about 20 m²", note: "A family room on a detached house or bungalow." },
      { projectType: "loft-rooflight", area: 20, label: "Loft conversion with roof windows, about 20 m²", note: "Keeps the roof shape, which is easier to get approved in the National Park. The new rooms can count towards the 30% limit." },
      { projectType: "garage", area: 15, label: "Garage conversion, about 15 m²", note: "Adds a room without building on more of the garden. In the National Park, check that it fits the floorspace limit." },
    ],
    faqs: [
      { question: "How much can I extend a house in the New Forest National Park?", answer: "Outside Ashurst, Brockenhurst, Lyndhurst and Sway, normally by up to 30% of the floorspace the house had on 1 July 1982, or when it was first built if later. Homes of 80 m² or less on that date are normally limited to 100 m² in total. In the four main villages there is no set percentage, but size, design and the effect on neighbours still count. The New Forest National Park Authority decides." },
      { question: "How do I know if my home is inside the National Park?", answer: "Check your address on the New Forest National Park Authority's online map. As a guide, Lyndhurst, Brockenhurst, Burley, Beaulieu, Sway and Ashurst are inside. Most of Lymington, New Milton, Ringwood, Fordingbridge and Hythe is outside and comes under New Forest District Council, but the boundary runs close to some of those towns, so check the exact address." },
      { question: "How much does a house extension cost in the New Forest?", answer: "Using our cost calculator's rates, a 20 m² single-storey rear extension with a standard finish works out at roughly £51,000 to £67,500 before VAT, including design and approval fees. Work on thatched, listed or conservation-area homes usually costs more. Get at least three written quotes from the same brief." },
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
  southampton: {
    heading: "Extending or improving a home in Southampton",
    intro: [
      "Southampton's housing changes a lot from one neighbourhood to the next. Shirley, Freemantle, Polygon, Portswood and Bevois Valley are full of Victorian and Edwardian terraces, where side-return and rear extensions, loft conversions and knock-throughs are the usual ways to add space. Bitterne, Sholing, Bassett and Upper Shirley have more 1930s and post-war semis, which suit hip-to-gable loft conversions and two-storey side extensions, while estates such as Lordshill, Millbrook, Thornhill and Harefield have newer houses with garage conversions and single-storey rear extensions.",
      "Southampton City Council decides planning applications for the whole city. Most of the rules that trip people up here are about terraces: shared walls, shared drains and the city's rules on houses in multiple occupation.",
    ],
    points: [
      { heading: "20 conservation areas", body: "The city has 20 conservation areas, including the Old Town, Carlton Crescent, Cranbury Place, The Avenue, St James Road and Old Woolston. In them, side extensions, dormers, cladding and some window or door changes need planning permission. Check the council's conservation area map before you design anything." },
      { heading: "Houses in multiple occupation", body: "Since March 2012 an Article 4 direction has removed the right to turn a family home into a small house in multiple occupation without planning permission. If a loft or extension is meant to add lettable rooms, check the council's HMO policy first: new HMOs are usually refused where more than 10% of homes within 40 metres already are." },
      { heading: "Terraces, party walls and drains", body: "Most terraced and semi-detached homes share a wall, so steel beams in a loft or foundations near the boundary usually need Party Wall Act notices. Shared drains behind terraces are often public sewers, and building over or within 3 metres of one needs Southern Water's agreement." },
      { heading: "Waterside and low-lying streets", body: "Parts of Northam, Ocean Village, Woolston and the land along the Itchen and Test are low-lying and tidal. Check the long-term flood risk for your address; building control may ask for raised floor levels or flood-resilient materials." },
    ],
    links: [
      { label: "Loft conversions in Southampton: planning and approvals", href: "/guides/loft-conversions-southampton/" },
      { label: "Planning permission in Southampton: timelines and fees", href: "/guides/planning-permission-southampton/" },
      { label: "Extension costs in Hampshire", href: "/guides/extension-costs-hampshire/" },
      { label: "New boiler costs in Southampton", href: "/guides/boiler-replacement-cost-southampton/" },
      { label: "New roof costs in Southampton", href: "/guides/new-roof-cost-southampton/" },
      { label: "House extension builders in Southampton", href: "/services/extensions/southampton/" },
      partyWallGuide,
      planningGuide,
      checkingGuide,
      floodRiskLink,
      calculatorLink,
    ],
    places: ["City centre", "Ocean Village", "Shirley", "Freemantle", "Polygon", "Bassett", "Lordshill", "Millbrook", "Portswood", "Highfield", "Bitterne", "Bitterne Park", "Thornhill", "Woolston", "Sholing", "Northam"],
    costIntro: "Typical Southampton projects, priced with our cost calculator's South Hampshire rates. Figures are for a standard finish, include design and approval fees, and exclude VAT. Use them to set a budget, then compare written quotes from the same brief.",
    costExamples: [
      { projectType: "side-return", area: 12, label: "Side-return extension, about 12 m²", note: "Fills the side alley of a Victorian terrace in Shirley, Portswood or Freemantle." },
      { projectType: "single-storey", area: 15, label: "Single-storey rear extension, about 15 m²", note: "A kitchen-diner extension on a 1930s or post-war semi." },
      { projectType: "loft-dormer", area: 25, label: "Rear dormer loft conversion, about 25 m²", note: "A bedroom and shower room in the roof of a terrace or semi." },
    ],
    faqs: [
      { question: "How much does an extension cost in Southampton?", answer: "Using our cost calculator's rates, a 15 m² single-storey rear extension with a standard finish works out at roughly £36,500 to £48,500 before VAT, including design and approval fees, and a 12 m² side-return extension at roughly £33,000 to £43,000. A new kitchen, bi-fold doors, steel beams and drainage changes add to that. Get at least three written quotes from the same drawings." },
      { question: "Is my Southampton home in a conservation area?", answer: "Southampton has 20 conservation areas, from the Old Town and Carlton Crescent to The Avenue and Old Woolston. Southampton City Council publishes an interactive map of their boundaries. Inside one, side extensions, dormer loft conversions and some changes to windows, doors and cladding need planning permission." },
      { question: "Can I convert my loft to add rooms to rent in Southampton?", answer: "Adding a bedroom for your own household follows the normal loft conversion rules. Turning a family home into a small house in multiple occupation (3 to 6 unrelated people) needs planning permission anywhere in the city because of an Article 4 direction made in 2012, and the council usually refuses new HMOs where more than 10% of homes within 40 metres are already HMOs." },
    ],
  },
  winchester: {
    heading: "Building work in Winchester and nearby villages",
    intro: [
      "Winchester's historic centre, Hyde, St Cross and Fulflood are mostly Georgian, Victorian and Edwardian houses and terraces, many of them listed or in a conservation area. Stanmore was built as a garden suburb in the 1920s and 1930s, and Weeke, Harestock, Badger Farm and Oliver's Battery are mostly post-war and 1970s to 1990s houses. Villages such as Kings Worthy, Twyford, Colden Common and Otterbourne mix older cottages with modern estates.",
      "That mix means the same project can be simple in one street and need careful consents in the next. Rear extensions and loft conversions on the post-war estates often fall under permitted development, while work on period homes in the centre usually needs planning permission, sometimes listed building consent, and builders used to traditional materials.",
    ],
    points: [
      { heading: "Conservation areas and listed buildings", body: "The Winchester district has 37 conservation areas, and much of the city centre is one, with hundreds of listed buildings. Side extensions, dormers and some window and door changes there need planning permission, and any change to a listed building, inside or out, needs listed building consent." },
      { heading: "South Downs National Park", body: "The National Park reaches close to the city's eastern and southern edges and covers many of the district's downland villages. Inside it, the South Downs National Park Authority decides planning applications and permitted development rights are reduced. Check which authority covers your address before you design." },
      { heading: "Chalk, flint and the Itchen valley", body: "Winchester sits on chalk, with flint walls on many older buildings, and the River Itchen runs through the city. Homes in the Itchen valley can be at risk of river or groundwater flooding; check your address and ask builders how they would handle floor levels, drainage and matching flint or brick." },
      { heading: "Choosing a builder for an older home", body: "For period properties, ask to see similar work, and whether the builder uses lime mortar and breathable finishes where the original walls need them. Budget more time for the design and consent stages: conservation officers often ask for detailed drawings and material samples." },
    ],
    links: [
      { label: "House extensions in Winchester: planning guide", href: "/guides/house-extensions-winchester/" },
      { label: "House extension builders in Winchester", href: "/services/extensions/winchester/" },
      planningGuide,
      partyWallGuide,
      checkingGuide,
      floodRiskLink,
      calculatorLink,
    ],
    places: ["City centre", "Hyde", "Fulflood", "St Cross", "Stanmore", "Weeke", "Harestock", "Badger Farm", "Oliver's Battery", "Winnall", "Kings Worthy", "Littleton", "Twyford", "Colden Common", "Otterbourne", "Sutton Scotney"],
    costIntro: "Typical Winchester projects, priced with our cost calculator's South Hampshire rates plus 5% for the extra design work and traditional materials that conservation areas and the National Park often need. Figures are for a standard finish, include design and approval fees, and exclude VAT.",
    costExamples: [
      { projectType: "single-storey", area: 20, label: "Single-storey rear extension, about 20 m²", note: "A kitchen or garden room extension on a post-war or newer house." },
      { projectType: "loft-rooflight", area: 20, label: "Loft conversion with roof windows, about 20 m²", note: "Keeps the roof shape, which matters in conservation areas and the National Park." },
      { projectType: "double-storey", area: 30, label: "Two-storey extension, about 30 m² over two floors", note: "Common on detached houses in Weeke, Harestock and the villages." },
    ],
    faqs: [
      { question: "How much does a house extension cost in Winchester?", answer: "Using our cost calculator's rates, which add 5% in Winchester for conservation and National Park requirements, a 20 m² single-storey rear extension with a standard finish works out at roughly £51,000 to £67,500 before VAT, including design and approval fees. Listed buildings and conservation-area homes often cost more. Get at least three written quotes from the same drawings." },
      { question: "Is my Winchester home in the South Downs National Park?", answer: "Most of the city is outside the National Park, but it reaches close to the eastern and southern edges and covers many of the district's downland villages. Check your address on the South Downs National Park Authority's map. Inside the Park, the Park Authority decides planning applications and roof extensions usually need planning permission." },
      { question: "Do I need listed building consent for work in Winchester?", answer: "If your home is listed, yes for any work that affects its character, inside or out, including new windows, removing walls and roof changes. Doing listed building work without consent is a criminal offence. Check the National Heritage List for England, and talk to Winchester City Council's conservation team early." },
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
      calculatorLink,
    ],
    costIntro: "What a typical extension costs in Southampton in 2026, worked out with our cost calculator's South Hampshire rates. Figures are for a standard finish (plastered, wired, heated and ready to decorate), include design, engineering and approval fees, and exclude VAT. Winchester and the New Forest run about 5% higher.",
    costExamples: [
      { projectType: "single-storey", area: 15, label: "Single-storey rear extension, 15 m²", note: "A typical kitchen-diner extension on a semi-detached house. Add £12,000 to £20,000 if a new kitchen goes in it." },
      { projectType: "side-return", area: 12, label: "Side-return extension, 12 m²", note: "Fills the side alley of a Victorian or Edwardian terrace, with more steel and roof glazing." },
      { projectType: "double-storey", area: 40, label: "Two-storey extension, 40 m² over two floors", note: "A ground-floor room with a bedroom above. Cheaper per m² because foundations and roof are shared." },
      { projectType: "garage", area: 15, label: "Garage conversion, 15 m²", note: "Turning an integral or attached garage into a living room, study or bedroom." },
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
      calculatorLink,
    ],
    costIntro: "What a typical loft conversion costs in Southampton in 2026, worked out with our cost calculator's South Hampshire rates. Figures are for a standard finish, include design, engineering and approval fees, and exclude VAT. A new shower room adds roughly £5,000 to £10,000.",
    costExamples: [
      { projectType: "loft-rooflight", area: 20, label: "Roof-window (Velux) loft conversion, 20 m²", note: "No change to the roof shape. Needs enough head height already, usually 2.2 m or more under the ridge." },
      { projectType: "loft-dormer", area: 25, label: "Rear dormer loft conversion, 25 m²", note: "The most common type on terraces and semis: a bedroom with full head height." },
      { projectType: "loft-dormer", area: 32, label: "Hip-to-gable and dormer, about 32 m²", note: "Typical on 1930s and post-war semis with a hipped roof; the side roof is built up into a gable." },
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
