/**
 * Who to contact in each launch area about building regulations and problems with a trader.
 * Sources checked 14 December 2026:
 * - southampton.gov.uk/planning/building-control: building control "in partnership with Eastleigh Borough Council".
 * - buildingcontrolpartnershiphants.gov.uk: Building Control Partnership for Fareham, Gosport and Havant Borough
 *   Councils and Portsmouth City Council; phone 01329 824823; plan checks aimed within 15 working days.
 * - winchester.gov.uk/building-control: Winchester City Council building control, applications via Planning Portal.
 * - newforest.gov.uk/article/2817: New Forest District Council building control (office in Lyndhurst).
 * - testvalley.gov.uk/buildingcontrol: Test Valley Borough Council building control, next-day inspections from 3 August 2026.
 * - southampton.gov.uk Buy With Confidence page: Southampton businesses can be audited by Hampshire County Council.
 * - hants.gov.uk/business/tradingstandards/whatwedo: consumer complaints are handled by Citizens Advice consumer service.
 * - citizensadvice.org.uk consumer service: 0808 223 1133, Monday to Friday 9am to 5pm; advisers pass reports to Trading Standards.
 */

export type BuildingControlBody = { name: string; detail: string; href: string };

const SOUTHAMPTON_EASTLEIGH: BuildingControlBody = {
  name: "Southampton and Eastleigh Building Control",
  detail: "run by Southampton City Council in partnership with Eastleigh Borough Council",
  href: "https://southampton.gov.uk/planning/building-control",
};
const NEW_FOREST: BuildingControlBody = {
  name: "New Forest District Council Building Control",
  detail: "based in Lyndhurst; it also covers homes inside the National Park, even though the National Park Authority decides planning there",
  href: "https://newforest.gov.uk/article/2817/Submit-an-application",
};

export const buildingControlBodies: Record<string, BuildingControlBody> = {
  southampton: SOUTHAMPTON_EASTLEIGH,
  eastleigh: SOUTHAMPTON_EASTLEIGH,
  "hedge-end": SOUTHAMPTON_EASTLEIGH,
  fareham: {
    name: "the Building Control Partnership",
    detail: "shared by Fareham, Gosport and Havant Borough Councils and Portsmouth City Council (01329 824823). Wickham and part of Whiteley are in Winchester's district instead",
    href: "https://www.buildingcontrolpartnershiphants.gov.uk/",
  },
  winchester: {
    name: "Winchester City Council Building Control",
    detail: "which takes applications through the Planning Portal",
    href: "https://www.winchester.gov.uk/building-control/building-regulations",
  },
  totton: NEW_FOREST,
  "new-forest": NEW_FOREST,
  romsey: {
    name: "Test Valley Borough Council Building Control",
    detail: "which offers next-day inspections when booked before 4pm",
    href: "https://testvalley.gov.uk/buildingcontrol/application-form",
  },
};

export type TradingStandardsContact = { name: string; href: string };

export const tradingStandards: Record<string, TradingStandardsContact> = {
  southampton: { name: "Southampton City Council Trading Standards", href: "https://southampton.gov.uk/business-licensing/trading-standards/consumer-advice/buy-with-confidence-consumers" },
};
export const HAMPSHIRE_TRADING_STANDARDS: TradingStandardsContact = { name: "Hampshire County Council Trading Standards", href: "https://www.hants.gov.uk/business/tradingstandards/whatwedo" };

export const tradingStandardsFor = (locationSlug: string) => tradingStandards[locationSlug] ?? HAMPSHIRE_TRADING_STANDARDS;

export const CITIZENS_ADVICE_CONSUMER = {
  phone: "0808 223 1133",
  hours: "Monday to Friday, 9am to 5pm",
  href: "https://www.citizensadvice.org.uk/about-us/contact-us/contact-us/consumer-service/",
};

export const BUY_WITH_CONFIDENCE = "https://www.buywithconfidence.gov.uk/";

/** Trades whose work commonly needs building regulations sign-off, with the self-certification scheme types that cover it. */
export const tradeBuildingRegsNotes: Partial<Record<string, string>> = {
  plumbers: "Fitting or moving a gas boiler or hot water system is notifiable. A Gas Safe registered engineer self-certifies it, so you should receive a Building Regulations compliance certificate afterwards.",
  "heating-engineers": "A new boiler or heating system must meet building regulations. Gas Safe (gas), OFTEC (oil) and HETAS (solid fuel) registered installers self-certify the work, so you should receive a compliance certificate afterwards.",
  electricians: "New circuits, consumer unit changes and rewiring are notifiable under Part P. An electrician registered with a scheme such as NICEIC or NAPIT self-certifies the work; otherwise it needs a building control application.",
  "window-and-door-fitters": "Replacement windows and external doors must meet building regulations. FENSA or Certass registered installers self-certify; otherwise you need a building control application.",
  glaziers: "Replacement windows must meet building regulations. FENSA or Certass registered installers self-certify; otherwise you need a building control application.",
  "solar-installers": "Solar panels and battery wiring involve electrical work that must meet building regulations. Ask which competent person scheme the installer uses to self-certify it.",
  roofers: "Re-covering more than a quarter of a roof usually brings in building regulations for insulation, so ask the roofer whether they will self-certify through a competent person scheme or apply to building control.",
  "kitchen-fitters": "New electrical circuits, gas hobs and removing walls can all need building regulations sign-off. Ask who will certify each part.",
  "bathroom-fitters": "A new shower circuit, extractor fan or moved boiler can need building regulations sign-off. Ask who will certify each part.",
  "chimney-sweeps": "Fitting a new wood burner or stove is notifiable. A HETAS registered installer self-certifies it; a sweep alone does not.",
  "damp-proofing-specialists": "Cavity wall insulation must meet building regulations; installers registered with a scheme such as CIGA can self-certify it.",
  plasterers: "Plastering alone does not usually need building regulations approval, but replacing a wall or ceiling as part of structural or insulation work can.",
};
