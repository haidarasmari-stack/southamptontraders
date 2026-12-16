import { describe, expect, it } from "vitest";
import { canonicalRedirect, pagedListBase } from "../worker/index";

const check = (href: string) => canonicalRedirect(new URL(href));

describe("canonical host redirect", () => {
  it("leaves the https apex alone", () => {
    expect(check("https://southamptontraders.co.uk/plumbers/")).toBeNull();
  });

  it("sends www to the apex, keeping path and query", () => {
    expect(check("https://www.southamptontraders.co.uk/builder/mjh-builders/?a=1")).toBe("https://southamptontraders.co.uk/builder/mjh-builders/?a=1");
  });

  it("sends the workers.dev test address to the apex", () => {
    expect(check("https://southamptontraders.haidarasmari.workers.dev/electricians/")).toBe("https://southamptontraders.co.uk/electricians/");
  });

  it("upgrades plain http on the apex", () => {
    expect(check("http://southamptontraders.co.uk/")).toBe("https://southamptontraders.co.uk/");
  });

  it("ignores local development hosts", () => {
    expect(check("http://localhost:8787/")).toBeNull();
  });
});

describe("pagedListBase", () => {
  it("maps a list page number back to the list's first page", () => {
    expect(pagedListBase("/locations/totton/page/2/")).toBe("/locations/totton/");
    expect(pagedListBase("/services/loft-conversions/fareham/page/2")).toBe("/services/loft-conversions/fareham/");
    expect(pagedListBase("/locations/totton/")).toBeNull();
    expect(pagedListBase("/page/2/")).toBeNull();
  });
});
