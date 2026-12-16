import type { TradeSlug } from "./trades";

/**
 * Trades that are often needed alongside each other, so hub pages can link to the next
 * trade a homeowner is likely to need (for example roofers to scaffolders and chimney sweeps)
 * instead of only a flat list of every trade.
 */
export const relatedTradesByTrade: Record<TradeSlug, TradeSlug[]> = {
  plumbers: ["heating-engineers", "bathroom-fitters", "drainage-engineers", "kitchen-fitters"],
  electricians: ["solar-installers", "heating-engineers", "kitchen-fitters", "bathroom-fitters"],
  locksmiths: ["window-and-door-fitters", "glaziers", "garage-door-specialists", "carpenters"],
  "painters-and-decorators": ["plasterers", "carpenters", "flooring-fitters", "handymen"],
  landscapers: ["gardeners", "fencing-contractors", "driveway-installers", "tree-surgeons"],
  "tree-surgeons": ["gardeners", "landscapers", "fencing-contractors", "skip-hire"],
  roofers: ["scaffolders", "chimney-sweeps", "solar-installers", "damp-proofing-specialists"],
  "kitchen-fitters": ["plumbers", "electricians", "plasterers", "flooring-fitters"],
  "bathroom-fitters": ["plumbers", "electricians", "plasterers", "flooring-fitters"],
  "fencing-contractors": ["landscapers", "gardeners", "tree-surgeons", "driveway-installers"],
  "security-companies": ["locksmiths", "electricians"],
  "heating-engineers": ["plumbers", "electricians", "solar-installers", "chimney-sweeps"],
  "window-and-door-fitters": ["glaziers", "locksmiths", "carpenters", "garage-door-specialists"],
  "solar-installers": ["electricians", "roofers", "scaffolders", "heating-engineers"],
  "drainage-engineers": ["plumbers", "driveway-installers", "damp-proofing-specialists", "pest-control"],
  "damp-proofing-specialists": ["plasterers", "roofers", "drainage-engineers", "painters-and-decorators"],
  "pest-control": ["drainage-engineers", "roofers", "cleaners"],
  plasterers: ["painters-and-decorators", "damp-proofing-specialists", "carpenters", "electricians"],
  "flooring-fitters": ["carpenters", "painters-and-decorators", "kitchen-fitters", "bathroom-fitters"],
  "driveway-installers": ["landscapers", "drainage-engineers", "fencing-contractors", "skip-hire"],
  removals: ["cleaners", "skip-hire", "handymen"],
  cleaners: ["window-cleaners", "removals", "gardeners"],
  "window-cleaners": ["cleaners", "gardeners", "glaziers"],
  gardeners: ["landscapers", "tree-surgeons", "fencing-contractors", "window-cleaners"],
  "skip-hire": ["removals", "landscapers", "driveway-installers", "handymen"],
  handymen: ["painters-and-decorators", "carpenters", "plasterers", "locksmiths"],
  carpenters: ["window-and-door-fitters", "flooring-fitters", "kitchen-fitters", "handymen"],
  glaziers: ["window-and-door-fitters", "locksmiths", "window-cleaners"],
  "garage-door-specialists": ["locksmiths", "electricians", "window-and-door-fitters"],
  "appliance-repair": ["kitchen-fitters", "electricians", "plumbers"],
  "chimney-sweeps": ["roofers", "heating-engineers", "scaffolders"],
  scaffolders: ["roofers", "painters-and-decorators", "chimney-sweeps", "solar-installers"],
};

export type RelatedTradeLink = { trade: TradeSlug; why: string };

/** Specialist trades and other building services that usually come up on each kind of building job. */
export const relatedForService: Record<string, { trades: RelatedTradeLink[]; services: string[] }> = {
  extensions: {
    trades: [
      { trade: "electricians", why: "new circuits need Part P certification" },
      { trade: "plumbers", why: "moving a kitchen, radiators or a boiler" },
      { trade: "window-and-door-fitters", why: "bi-folds and windows for the new room" },
      { trade: "plasterers", why: "if the builder does not plaster in-house" },
    ],
    services: ["groundworks", "brickwork", "roofing", "kitchens-and-bathrooms"],
  },
  renovations: {
    trades: [
      { trade: "electricians", why: "rewiring and new circuits" },
      { trade: "plumbers", why: "heating and pipework changes" },
      { trade: "plasterers", why: "re-skimming after first fix" },
      { trade: "damp-proofing-specialists", why: "damp found when old finishes come off" },
      { trade: "painters-and-decorators", why: "the final finish" },
    ],
    services: ["extensions", "kitchens-and-bathrooms"],
  },
  "loft-conversions": {
    trades: [
      { trade: "roofers", why: "dormers and roof windows" },
      { trade: "scaffolders", why: "access to the roof" },
      { trade: "electricians", why: "lighting, sockets and linked smoke alarms" },
      { trade: "carpenters", why: "stairs, doors and fitted storage" },
    ],
    services: ["roofing", "extensions", "renovations"],
  },
  "new-builds": {
    trades: [
      { trade: "scaffolders", why: "access from first-floor level up" },
      { trade: "drainage-engineers", why: "foul and surface water connections" },
      { trade: "roofers", why: "if the main contractor subcontracts the roof" },
      { trade: "electricians", why: "the full installation and certificate" },
    ],
    services: ["groundworks", "brickwork", "roofing"],
  },
  brickwork: {
    trades: [
      { trade: "roofers", why: "chimney stacks and parapets meet the roof" },
      { trade: "driveway-installers", why: "block paving and edging walls" },
      { trade: "fencing-contractors", why: "if a fence suits the boundary better than a wall" },
      { trade: "scaffolders", why: "repointing or rebuilding above head height" },
    ],
    services: ["groundworks", "extensions", "roofing"],
  },
  roofing: {
    trades: [
      { trade: "roofers", why: "dedicated roofing firms for repairs and re-roofs" },
      { trade: "scaffolders", why: "access, often hired by the roofer" },
      { trade: "chimney-sweeps", why: "sweep and inspect before stack work" },
      { trade: "solar-installers", why: "fit panels while the scaffold is up" },
    ],
    services: ["loft-conversions", "brickwork"],
  },
  groundworks: {
    trades: [
      { trade: "drainage-engineers", why: "CCTV surveys and sewer connections" },
      { trade: "driveway-installers", why: "the surface once the base is in" },
      { trade: "skip-hire", why: "spoil and waste removal" },
      { trade: "landscapers", why: "patios, levels and planting" },
    ],
    services: ["extensions", "new-builds", "brickwork"],
  },
  "kitchens-and-bathrooms": {
    trades: [
      { trade: "kitchen-fitters", why: "dedicated kitchen fitting firms" },
      { trade: "bathroom-fitters", why: "dedicated bathroom fitting firms" },
      { trade: "plumbers", why: "Gas Safe work and moving pipes" },
      { trade: "electricians", why: "new circuits and bathroom zones" },
      { trade: "flooring-fitters", why: "the floor after the units go in" },
    ],
    services: ["renovations", "extensions"],
  },
};

export type DecisionChecklist = {
  /** What a written quote for this work should spell out. */
  inWriting: string[];
  /** Approvals, notices and certificates that commonly apply. */
  approvals: string[];
  /** Warning signs reported for this kind of work. */
  redFlags: string[];
};

/**
 * Short "decision checklists" for building services that have no long homeowner guide of their own.
 * Extensions, loft conversions and new builds already have a full step-by-step guide (serviceDetails).
 * Everything here is general guidance from GOV.UK, Citizens Advice, HSE and the Party Wall Act;
 * it says nothing about any listed business.
 */
export const serviceDecisionChecklists: Record<string, DecisionChecklist> = {
  roofing: {
    inWriting: [
      "Which areas of the roof are covered, and whether the quote is for a repair or a full strip and re-cover.",
      "The tiles or slates, underlay and battens to be used, and how replacements will be matched to the rest of the roof.",
      "Who arranges the scaffolding and how long it stays up, as scaffold hire is often a large part of the price.",
      "Any guarantee, what it covers, and whether it is backed by insurance if the firm stops trading.",
    ],
    approvals: [
      "Replacing more than a quarter of the roof covering is usually building work under the Building Regulations, which can mean adding insulation. Ask whether the roofer self-certifies through a competent person scheme or will apply to building control.",
      "Scaffolding on a pavement or road needs a licence from the council. The scaffolder normally applies for it.",
      "New roof windows or dormers can need planning permission, especially in a conservation area.",
    ],
    redFlags: [
      "Someone who knocks on the door to say they have spotted loose tiles. Trading Standards warns that this is a common doorstep approach.",
      "Pressure to agree on the day, or to pay in cash before any work starts.",
      "No landline, no address, or a name you cannot find on Companies House or elsewhere.",
      "A price that jumps once the roof is opened up, without photos of what was found.",
    ],
  },
  brickwork: {
    inWriting: [
      "The bricks to be used and how they will be matched to existing walls. A small sample panel helps on a visible wall.",
      "The mortar mix. Older solid-walled houses, often built before about 1919, usually need a lime mortar rather than a hard cement one.",
      "Footings or foundations for new walls, and who removes the spoil.",
      "Whether pointing, cleaning down and making good are included.",
    ],
    approvals: [
      "Building a wall on or next to the boundary with a neighbour, or digging near their foundations, usually needs a notice under the Party Wall etc. Act 1996.",
      "Removing or altering a load-bearing wall needs Building Regulations approval and normally a structural engineer's calculations.",
      "Garden walls over 1 metre next to a road, or over 2 metres elsewhere, usually need planning permission.",
    ],
    redFlags: [
      "Repointing an old brick wall with a hard cement mortar, which can trap moisture and damage the bricks.",
      "No mention of foundations for a new garden or boundary wall.",
      "A large payment asked for before any materials arrive on site.",
    ],
  },
  groundworks: {
    inWriting: [
      "The depth and type of foundation, and what happens to the price if the ground is worse than expected once the trench is open.",
      "How spoil is removed and whether skip or grab lorry costs are included.",
      "Drainage runs, connections and any CCTV survey of existing drains.",
      "Who books the building control inspection before concrete is poured.",
    ],
    approvals: [
      "Building over or within 3 metres of a public sewer usually needs a build-over agreement with the water company, which is Southern Water across this area.",
      "Paving more than 5 square metres of a front garden with a surface that does not let water drain away needs planning permission. Permeable paving, or draining onto a lawn or border, does not.",
      "A new dropped kerb for a driveway needs the council's permission.",
    ],
    redFlags: [
      "A fixed price for foundations with no allowance or rate for poor ground, roots or old drains.",
      "No plan for building control inspections.",
      "Offers to tip spoil or waste for cash with no waste carrier details.",
    ],
  },
  renovations: {
    inWriting: [
      "A room-by-room scope of what is stripped out, what is replaced and what finish each room is left at.",
      "How unforeseen work, such as rot or old wiring found behind walls, will be priced and agreed before it is done.",
      "Which trades are included and which you need to arrange yourself.",
      "A start date, a rough programme, and stage payments tied to finished work.",
    ],
    approvals: [
      "Removing structural walls, rewiring, new heating systems and replacement windows normally need Building Regulations approval or certification.",
      "Homes built before 2000 can contain asbestos, for example in some textured ceiling coatings, floor tiles and boiler cupboards. HSE advises checking before work disturbs it.",
      "Listed buildings need listed building consent for most internal and external changes.",
    ],
    redFlags: [
      "No written scope, only a single lump-sum figure.",
      "Starting to strip out before agreeing how extra work will be priced.",
      "Asking for most of the money up front.",
    ],
  },
  "kitchens-and-bathrooms": {
    inWriting: [
      "Whether the price is fit-only or includes supplying the units, worktops, sanitaryware and appliances.",
      "Removal and disposal of the old kitchen or bathroom.",
      "Plumbing, electrical, tiling, plastering and flooring, and which of these are subcontracted.",
      "Who is responsible if a supplied part arrives damaged or missing.",
    ],
    approvals: [
      "Gas work must be done by a Gas Safe registered engineer. Ask to see their Gas Safe ID card and check it on the Gas Safe Register.",
      "New electrical circuits, and most electrical work in a bathroom, must be certified under Part P of the Building Regulations.",
      "A new extractor fan, or moving drainage, can also be notifiable. Ask how it will be signed off.",
    ],
    redFlags: [
      "A fitter who will 'just move the gas' without a Gas Safe engineer.",
      "No electrical certificate offered for new sockets or lighting.",
      "A low price that leaves out disposal, making good or tiling.",
    ],
  },
};

/** Shared payment guidance, shown with each checklist. */
export const paymentGuidance = "Keep any deposit small and tied to materials ordered for your job, and pay the rest in stages as work is finished. If you agree a contract at home, you normally have 14 days to cancel under the Consumer Contracts Regulations, and the business should tell you this in writing.";
