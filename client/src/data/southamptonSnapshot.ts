import { getBuildersForLocation } from "./catalog";
import { baseOutcode, splitLocalRegional } from "./locality";
import { neighbourhoodPath, neighbourhoods } from "./neighbourhoods";
import { builderListedDate, getProfileDetails } from "./profileDetails";

/**
 * Figures for the "Southampton builders at a glance" block on /locations/southampton/. Every number
 * is counted from the profiles themselves (address, phone, website, company name and the trade bodies
 * a firm names in words on its own website), so it changes as listings change. Nothing is rated.
 */

/** Southampton's own postcode districts and the places people know them by. */
export const SOUTHAMPTON_DISTRICTS: Array<{ outcode: string; places: string }> = [
  { outcode: "SO14", places: "City centre, Ocean Village, St Mary's, Northam" },
  { outcode: "SO15", places: "Shirley, Freemantle, Polygon, Banister Park" },
  { outcode: "SO16", places: "Bassett, Lordshill, Millbrook, Redbridge, Upper Shirley" },
  { outcode: "SO17", places: "Portswood, Highfield, Swaythling" },
  { outcode: "SO18", places: "Bitterne, Bitterne Park, Harefield, Thornhill" },
  { outcode: "SO19", places: "Woolston, Sholing, Peartree, Weston" },
];

const SCHEMES = ["fmb", "trustmark", "nhbc"] as const;

export function southamptonBuilderSnapshot() {
  const list = getBuildersForLocation("southampton");
  const { local, regional } = splitLocalRegional(list, "southampton");
  const outcodes = list.map((builder) => baseOutcode(builder.Full_Address_Or_Postcode));
  const districts = SOUTHAMPTON_DISTRICTS.map((district) => {
    const hood = neighbourhoods.find((item) => item.outcode === district.outcode);
    return {
      ...district,
      count: outcodes.filter((outcode) => outcode === district.outcode).length,
      href: hood ? neighbourhoodPath(hood) : undefined,
      hoodName: hood?.name,
    };
  });
  const inCity = districts.reduce((total, district) => total + district.count, 0);
  const noPostcode = outcodes.filter((outcode) => !outcode).length;
  // Based outside SO14–SO19 but still in a Southampton-area (SO) postcode, such as Totton, Eastleigh or Hedge End.
  const nearbySo = outcodes.filter((outcode) => outcode && /^SO/.test(outcode) && !SOUTHAMPTON_DISTRICTS.some((district) => district.outcode === outcode)).length;

  const detailed = list.map((builder) => getProfileDetails(builder.slug)).filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));
  const schemes = SCHEMES.map((key) => ({ key, count: detailed.filter((entry) => entry.bodies.some((body) => body.key === key)).length }));

  const dates = [
    ...list.map((builder) => builderListedDate(builder.slug)),
    ...detailed.map((entry) => entry.checked),
  ].filter((date): date is string => Boolean(date)).sort();

  return {
    total: list.length,
    local: local.length,
    regional: regional.length,
    withPhone: list.filter((builder) => builder.Phone_Number).length,
    withWebsite: list.filter((builder) => builder.Website_URL).length,
    limited: list.filter((builder) => /\b(ltd|limited)\b/i.test(builder.Business_Name)).length,
    districts,
    inCity,
    nearbySo,
    noPostcode,
    detailedCount: detailed.length,
    schemes,
    lastUpdated: dates[dates.length - 1],
  };
}
