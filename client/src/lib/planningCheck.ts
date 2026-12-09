/**
 * Planning permission checker for houses in England. It applies the headline householder permitted
 * development limits (GPDO 2015, Schedule 2, Part 1, Classes A, B and D) to a few answers and says which
 * way a project is likely to fall. It is a first check, not a decision: the council's answer, or a Lawful
 * Development Certificate, is the one that counts. Pure functions only; nothing is sent or saved.
 */

export type PropertyType = "detached" | "semi" | "terraced" | "flat" | "unsure";
export type ProjectId = "rear-single" | "rear-double" | "side" | "loft" | "porch";
export type Designation = "conservation" | "national-park" | "listed" | "article-4" | "unsure";
export type YesNo = "yes" | "no" | "unsure";

export const propertyTypes: Array<{ id: PropertyType; label: string }> = [
  { id: "detached", label: "Detached house" },
  { id: "semi", label: "Semi-detached house" },
  { id: "terraced", label: "Terraced or end-of-terrace house" },
  { id: "flat", label: "Flat or maisonette" },
  { id: "unsure", label: "Not sure" },
];

export const projects: Array<{ id: ProjectId; label: string; hint: string }> = [
  { id: "rear-single", label: "Single-storey rear extension", hint: "Kitchen or garden room at the back" },
  { id: "rear-double", label: "Two-storey rear extension", hint: "Extra bedroom above a ground-floor extension" },
  { id: "side", label: "Side or side-return extension", hint: "Beside the house, including wraparounds" },
  { id: "loft", label: "Loft conversion with a dormer", hint: "Adding roof space, or a hip-to-gable change" },
  { id: "porch", label: "Front porch", hint: "Outside any external front door" },
];

export const designations: Array<{ id: Designation; label: string }> = [
  { id: "conservation", label: "Conservation area" },
  { id: "national-park", label: "New Forest or South Downs National Park" },
  { id: "listed", label: "Listed building" },
  { id: "article-4", label: "Article 4 direction, or permitted development rights removed by a planning condition" },
  { id: "unsure", label: "I don't know" },
];

export type PlanningInput = {
  propertyType: PropertyType;
  project: ProjectId;
  designations: Designation[];
  extendedBefore: YesNo;
  /** Metres from the original rear wall. */
  depth: number;
  /** Metres to the highest point. */
  height: number;
  /** Two-storey rear: at least 7 m to the rear boundary. Porch: at least 2 m to a road boundary. */
  boundaryClear: YesNo;
  /** Side: wider than half the width of the original house. */
  overHalfWidth: YesNo;
  sideStoreys: 1 | 2;
  /** Cubic metres of extra roof space. */
  loftVolume: number;
  dormerFacesRoad: YesNo;
  balcony: YesNo;
  /** Square metres, measured externally. */
  porchArea: number;
};

export const defaultPlanningInput: PlanningInput = {
  propertyType: "semi",
  project: "rear-single",
  designations: [],
  extendedBefore: "no",
  depth: 3,
  height: 3.5,
  boundaryClear: "yes",
  overHalfWidth: "no",
  sideStoreys: 1,
  loftVolume: 35,
  dormerFacesRoad: "no",
  balcony: "no",
  porchArea: 2.5,
};

export type Verdict = "likely-pd" | "prior-approval" | "needs-permission" | "check-council";

export type PlanningResult = {
  verdict: Verdict;
  headline: string;
  reasons: string[];
  nextSteps: string[];
};

const verdictRank: Record<Verdict, number> = { "likely-pd": 0, "prior-approval": 1, "check-council": 2, "needs-permission": 3 };

export const verdictLabels: Record<Verdict, string> = {
  "likely-pd": "Likely permitted development",
  "prior-approval": "Possible with prior approval",
  "needs-permission": "Likely needs planning permission",
  "check-council": "Check with the council first",
};

/** Conservation areas and national parks are "article 2(3) land", where some householder rights do not apply. */
function onProtectedLand(input: PlanningInput) {
  return input.designations.includes("conservation") || input.designations.includes("national-park");
}

export function checkPlanning(input: PlanningInput): PlanningResult {
  let verdict = "likely-pd" as Verdict;
  const reasons: string[] = [];
  const raise = (next: Verdict, reason: string) => {
    if (verdictRank[next] > verdictRank[verdict]) verdict = next;
    reasons.push(reason);
  };
  const protectedLand = onProtectedLand(input);
  const isAttached = input.propertyType === "semi" || input.propertyType === "terraced";

  if (input.propertyType === "flat") {
    raise("needs-permission", "Flats and maisonettes do not have householder permitted development rights, so most extensions and external changes need planning permission.");
  } else if (input.propertyType === "unsure") {
    raise("check-council", "The limits depend on whether the home is a detached, semi-detached or terraced house.");
  }
  if (input.designations.includes("listed")) raise("check-council", "Listed building consent is needed for work that affects the character of a listed building, whether or not planning permission is needed.");
  if (input.designations.includes("article-4")) raise("check-council", "An Article 4 direction or a planning condition can remove some or all permitted development rights. The council can tell you which apply.");
  if (input.designations.includes("unsure")) raise("check-council", "You are not sure whether the home is in a conservation area, national park or Article 4 area. Check the council's planning map before relying on permitted development.");
  if (input.extendedBefore === "yes") reasons.push("Earlier extensions, including ones built by previous owners, count towards the limits, which are measured from the original house.");
  if (input.extendedBefore === "unsure") reasons.push("If the house has been extended before, that work counts towards the limits. The council's planning history will show it.");

  if (input.propertyType !== "flat") {
    switch (input.project) {
      case "rear-single": {
        const pdLimit = input.propertyType === "detached" ? 4 : 3;
        const priorLimit = input.propertyType === "detached" ? 8 : 6;
        if (input.height > 4) raise("needs-permission", "Single-storey rear extensions must be no higher than 4 m to count as permitted development.");
        if (input.depth <= pdLimit) {
          reasons.push(`A rear extension up to ${pdLimit} m deep is within the limit for a ${input.propertyType === "detached" ? "detached" : "semi-detached or terraced"} house.`);
        } else if (input.depth <= priorLimit && !protectedLand) {
          raise("prior-approval", `Between ${pdLimit} m and ${priorLimit} m deep needs the council's prior approval (the larger home extension scheme). Neighbours are notified and can comment.`);
        } else if (input.depth <= priorLimit && protectedLand) {
          raise("needs-permission", `In a conservation area or national park, rear extensions over ${pdLimit} m deep are not covered by the prior approval scheme.`);
        } else {
          raise("needs-permission", `At over ${priorLimit} m deep, a single-storey rear extension needs planning permission.`);
        }
        reasons.push("Within 2 m of a boundary, the eaves must be no higher than 3 m.");
        break;
      }
      case "rear-double": {
        if (protectedLand) raise("needs-permission", "Extensions of more than one storey are not permitted development in a conservation area or national park.");
        if (input.depth > 3) raise("needs-permission", "Two-storey rear extensions must be no more than 3 m deep.");
        if (input.boundaryClear !== "yes") raise(input.boundaryClear === "no" ? "needs-permission" : "check-council", "A two-storey extension must be at least 7 m from the rear boundary.");
        if (input.depth <= 3 && input.boundaryClear === "yes" && !protectedLand) reasons.push("Up to 3 m deep and at least 7 m from the rear boundary is within the main limits. The roof pitch should match the house, and upper side windows must be obscure-glazed and fixed shut below 1.7 m.");
        break;
      }
      case "side": {
        if (protectedLand) raise("needs-permission", "Side extensions are not permitted development in a conservation area or national park.");
        if (input.sideStoreys === 2) raise("needs-permission", "Side extensions of more than one storey need planning permission.");
        if (input.height > 4) raise("needs-permission", "A side extension must be no higher than 4 m.");
        if (input.overHalfWidth === "yes") raise("needs-permission", "A side extension must be no wider than half the width of the original house.");
        if (input.overHalfWidth === "unsure") raise("check-council", "Measure the original house: a side extension can be no wider than half its width.");
        if (!protectedLand && input.sideStoreys === 1 && input.height <= 4 && input.overHalfWidth === "no") reasons.push("A single-storey side extension up to 4 m high and no wider than half the original house is within the limits.");
        break;
      }
      case "loft": {
        const volumeLimit = input.propertyType === "terraced" ? 40 : 50;
        if (protectedLand) raise("needs-permission", "Roof extensions such as dormers are not permitted development in a conservation area or national park.");
        if (input.loftVolume > volumeLimit) raise("needs-permission", `Extra roof space must be no more than ${volumeLimit} m³ for a ${input.propertyType === "terraced" ? "terraced" : "semi-detached or detached"} house.`);
        if (input.dormerFacesRoad === "yes") raise("needs-permission", "A dormer on a roof slope facing the road at the front is not permitted development.");
        if (input.dormerFacesRoad === "unsure") raise("check-council", "A dormer on the roof slope facing the highway is not permitted development.");
        if (input.balcony === "yes") raise("needs-permission", "Balconies, verandas and raised platforms are not permitted development.");
        if (!protectedLand && input.loftVolume <= volumeLimit && input.dormerFacesRoad === "no" && input.balcony === "no") reasons.push(`Up to ${volumeLimit} m³ of extra roof space with a rear dormer is within the limits. Materials should look similar to the house, and side windows must be obscure-glazed.`);
        if (isAttached) reasons.push("Steel beams in a shared wall usually need a party wall notice, which is separate from planning.");
        break;
      }
      case "porch": {
        if (input.porchArea > 3) raise("needs-permission", "A porch must have a ground floor area of no more than 3 m², measured externally.");
        if (input.height > 3) raise("needs-permission", "A porch must be no higher than 3 m.");
        if (input.boundaryClear !== "yes") raise(input.boundaryClear === "no" ? "needs-permission" : "check-council", "Every part of a porch must be at least 2 m from a boundary next to a road.");
        if (input.porchArea <= 3 && input.height <= 3 && input.boundaryClear === "yes") reasons.push("A porch up to 3 m² and 3 m high, at least 2 m from a road boundary, is within the limits.");
        break;
      }
    }
  }

  const nextSteps: string[] = [];
  if (verdict === "likely-pd") nextSteps.push("Apply for a Lawful Development Certificate if you want formal proof. Buyers' solicitors often ask for it.");
  if (verdict === "prior-approval") nextSteps.push("Apply to the council for prior approval before starting. The council has 42 days to decide.");
  if (verdict === "needs-permission") nextSteps.push("Ask an architect or designer to prepare a householder planning application. Many councils offer pre-application advice.");
  if (verdict === "check-council") nextSteps.push("Check the council's planning map and your property's planning history, or ask the council for advice before you commit.");
  nextSteps.push("You will still need building regulations approval for most extensions and loft conversions.");
  if (input.project !== "porch") nextSteps.push("Building on or near a shared wall or boundary may need a party wall notice.");

  const headlines: Record<Verdict, string> = {
    "likely-pd": "From your answers, this looks like permitted development, so a planning application may not be needed.",
    "prior-approval": "This could go ahead without a full planning application, but you need the council's prior approval first.",
    "needs-permission": "From your answers, this project is likely to need planning permission.",
    "check-council": "Your answers leave an open question, so check with the council before relying on permitted development.",
  };
  return { verdict, headline: headlines[verdict], reasons, nextSteps };
}
