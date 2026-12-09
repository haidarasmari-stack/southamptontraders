import { describe, expect, it } from "vitest";
import { contactScore, getBuildersForLocation, getBuildersForService, isBuilderSponsoredForSearch, locations, services, sortSponsoredBuilders } from "../client/src/data/catalog";

/** After sponsored placements, the score must never go up again down the list. */
function expectContactOrder(list: ReturnType<typeof getBuildersForLocation>, serviceSlug?: string) {
  const organic = list.filter((builder) => !isBuilderSponsoredForSearch(builder, serviceSlug));
  for (let index = 1; index < organic.length; index += 1) {
    expect(contactScore(organic[index])).toBeLessThanOrEqual(contactScore(organic[index - 1]));
  }
}

describe("contact-complete profiles are listed first", () => {
  it.each(locations.map((location) => location.slug))("location %s", (slug) => {
    expectContactOrder(sortSponsoredBuilders(getBuildersForLocation(slug)));
  });
  it.each(services.map((service) => service.slug))("service %s", (slug) => {
    expectContactOrder(getBuildersForService(slug), slug);
  });
});
