import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import { Hero } from "@/components/sections/Hero";

vi.mock("react-dom", async (importOriginal) => {
  const actual = await importOriginal<typeof import("react-dom")>();
  return { ...actual, preload: vi.fn() };
});

describe("Hero offer copy", () => {
  it("states the offer in the owner's words: instant quote, free towing, cash payment before pickup", () => {
    const markup = renderToStaticMarkup(<Hero />);

    expect(markup).toContain("Instant quote");
    expect(markup).toContain("Free towing");
    expect(markup).toContain("Cash payment before pickup");
    expect(markup).toContain("get an instant quote");
    // The form collects details for a call back. It never shows a price.
    expect(markup).not.toContain("Estimate from four details");
    expect(markup).not.toContain("Get an estimate in minutes");
  });
});
