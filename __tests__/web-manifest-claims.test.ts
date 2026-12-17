import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

interface WebManifest {
  name: string;
  short_name: string;
  description: string;
  start_url: string;
}

describe("web manifest claims", () => {
  const manifest = JSON.parse(
    readFileSync(join(process.cwd(), "public", "site.webmanifest"), "utf8"),
  ) as WebManifest;

  it("states the same offer as the live site", () => {
    expect(manifest).toMatchObject({
      name: "Caraway — Brisbane Vehicle Buyer",
      short_name: "Caraway",
      start_url: "/",
    });
    expect(manifest.description).toContain("Instant quote");
    expect(manifest.description).toContain("free towing");
    expect(manifest.description).toContain("cash payment before pickup");
  });

  it("does not publish unsupported global promises", () => {
    expect(`${manifest.name} ${manifest.description}`).not.toMatch(
      /fair quotes|free removal|payment on (?:pickup|collection)|same.day|any (?:car|condition)/i,
    );
  });
});
