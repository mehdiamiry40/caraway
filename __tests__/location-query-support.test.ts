import { describe, expect, it } from "vitest";
import { generateMetadata as generateLocationMetadata } from "@/app/locations/[slug]/page";
import { getPostsForSuburb } from "@/data/blog-posts";
import { getSuburbBySlug, suburbs } from "@/data/suburbs";

const BROAD_CASH_QUERY = /cash for cars brisbane/i;
const BROAD_REMOVAL_QUERY = /car removal brisbane/i;
const REDLAND_QUERY = /cash for cars (?:redland city|redlands)/i;
const TOOWONG_REMOVAL_QUERY = /car removal toowong/i;

describe("location query support", () => {
  it("targets the observed Kenmore query without claiming the broad Brisbane query", async () => {
    const kenmore = getSuburbBySlug("kenmore");
    const metadata = await generateLocationMetadata({
      params: Promise.resolve({ slug: "kenmore" }),
    });

    expect(kenmore).toBeDefined();
    expect(kenmore?.title).toMatch(/car buyers kenmore/i);
    expect(kenmore?.h1).toMatch(/cash for cars kenmore/i);

    for (const value of [
      kenmore?.title,
      kenmore?.h1,
      kenmore?.metaDescription,
    ]) {
      expect(value).not.toMatch(BROAD_CASH_QUERY);
    }

    expect(kenmore?.relatedServices).toContain("sell-my-car-brisbane");
    expect(metadata.alternates?.canonical).toBe(
      "https://caraway.au/locations/kenmore",
    );
  });

  it("connects Kenmore to the vehicle-buyer quote comparison guide", () => {
    expect(
      getPostsForSuburb("kenmore").map((post) => post.slug),
    ).toContain("how-to-get-the-best-cash-for-cars-price-brisbane");
  });

  it("aligns Toowong with its observed removal query without claiming the broad Brisbane query", async () => {
    const toowong = getSuburbBySlug("toowong");
    const metadata = await generateLocationMetadata({
      params: Promise.resolve({ slug: "toowong" }),
    });

    expect(toowong).toBeDefined();
    expect(toowong?.title).toMatch(TOOWONG_REMOVAL_QUERY);
    expect(toowong?.h1).toMatch(/cash for cars toowong/i);

    for (const value of [
      toowong?.title,
      toowong?.h1,
      toowong?.metaDescription,
    ]) {
      expect(value).not.toMatch(BROAD_CASH_QUERY);
      expect(value).not.toMatch(BROAD_REMOVAL_QUERY);
    }

    expect(toowong?.relatedServices).toContain("car-removal-brisbane");
    expect(metadata.alternates?.canonical).toBe(
      "https://caraway.au/locations/toowong",
    );

    expect(
      suburbs
        .filter((suburb) =>
          [suburb.title, suburb.h1, suburb.metaDescription].some((value) =>
            TOOWONG_REMOVAL_QUERY.test(value),
          ),
        )
        .map((suburb) => suburb.slug),
    ).toEqual(["toowong"]);
  });

  it.each([
    {
      slug: "moorooka",
      query: /^cash for cars south brisbane\b/i,
      title: "Cash for Cars South Brisbane & Moorooka",
      h1: "Cash for Cars Moorooka and South Brisbane",
    },
    {
      slug: "redcliffe",
      query: /^cash for cars moreton bay\b/i,
      title: "Cash for Cars Moreton Bay & Redcliffe",
      h1: "Cash for Cars Redcliffe and Moreton Bay",
    },
  ])(
    "leads the $slug title and description with its observed regional query",
    async ({ slug, query, title, h1 }) => {
      const suburb = getSuburbBySlug(slug);
      const metadata = await generateLocationMetadata({
        params: Promise.resolve({ slug }),
      });

      expect(suburb).toBeDefined();
      // The root layout's title template appends " | Caraway".
      expect(suburb?.title).toBe(title);
      expect(`${suburb?.title} | Caraway`.length).toBeLessThanOrEqual(60);
      expect(suburb?.title).toMatch(query);
      expect(suburb?.metaDescription).toMatch(query);
      expect(suburb?.metaDescription.length).toBeLessThanOrEqual(155);
      expect(suburb?.metaDescription).toMatch(
        /pickup is included when caraway buys, subject to/i,
      );

      // The H1 is reused as link text on the homepage and in blog sidebars,
      // so it keeps the suburb-first wording.
      expect(suburb?.h1).toBe(h1);

      expect(metadata.title).toBe(suburb?.title);
      expect(metadata.description).toBe(suburb?.metaDescription);
      expect(metadata.openGraph?.title).toBe(suburb?.title);
      expect(metadata.openGraph?.description).toBe(suburb?.metaDescription);
      expect(metadata.twitter?.title).toBe(suburb?.title);
      expect(metadata.twitter?.description).toBe(suburb?.metaDescription);
      expect(metadata.alternates?.canonical).toBe(
        `https://caraway.au/locations/${slug}`,
      );

      for (const value of [
        suburb?.title,
        suburb?.h1,
        suburb?.metaDescription,
      ]) {
        expect(value).not.toMatch(BROAD_CASH_QUERY);
        expect(value).not.toMatch(BROAD_REMOVAL_QUERY);
      }

      // The retitle is a real modification, so the sitemap date moves with it.
      expect(suburb?.updatedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(suburb!.updatedAt! >= "2026-11-30").toBe(true);

      expect(
        suburbs
          .filter((item) =>
            [item.title, item.metaDescription].some((value) =>
              query.test(value),
            ),
          )
          .map((item) => item.slug),
      ).toEqual([slug]);
    },
  );

  it("consolidates the observed Redland City query into Capalaba without claiming the broad Brisbane query", async () => {
    const capalaba = getSuburbBySlug("capalaba");
    const metadata = await generateLocationMetadata({
      params: Promise.resolve({ slug: "capalaba" }),
    });

    expect(capalaba).toBeDefined();
    expect(capalaba?.title).toMatch(/cash for cars redland city/i);
    expect(capalaba?.h1).toMatch(/cash for cars capalaba/i);

    for (const value of [
      capalaba?.title,
      capalaba?.h1,
      capalaba?.metaDescription,
    ]) {
      expect(value).not.toMatch(BROAD_CASH_QUERY);
    }

    expect(capalaba?.relatedServices).toContain("sell-my-car-brisbane");
    expect(metadata.alternates?.canonical).toBe(
      "https://caraway.au/locations/capalaba",
    );

    expect(
      suburbs
        .filter((suburb) =>
          [suburb.title, suburb.h1, suburb.metaDescription].some((value) =>
            REDLAND_QUERY.test(value),
          ),
        )
        .map((suburb) => suburb.slug),
    ).toEqual(["capalaba"]);
  });
});
