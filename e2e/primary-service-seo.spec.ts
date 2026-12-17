import { expect, test } from "@playwright/test";

const targets = [
  {
    path: "/sell-my-car-brisbane",
    heading: /Sell My Car Brisbane/,
    imagePath: "/images/cash-for-cars-quote-readiness-v1.jpg",
    reviewedDate: null,
    imageAlt:
      "Vehicle quote-readiness diagram showing front, rear and side photos, the interior and odometer, visible damage, and driveway access",
  },
  {
    path: "/car-removal-brisbane",
    heading: /Car Removal Brisbane/,
    imagePath: "/images/car-removal-brisbane-access-readiness-v1.jpg",
    reviewedDate: { iso: "2026-08-07", label: "7 August 2026" },
    imageAlt:
      "Vehicle pickup-access diagram showing wheel and steering checks, gate width, height clearance, driveway slope and surface, turns, and obstacles",
  },
] as const;

for (const target of targets) {
  test(`${target.path} keeps its visible and machine-readable SEO contract`, async ({
    page,
  }) => {
    const response = await page.goto(target.path);
    const canonical = `https://caraway.au${target.path}`;

    expect(response?.status()).toBe(200);
    // Browser tests run on 127.0.0.1, which must stay noindexed even though
    // the immutable HTML carries canonical index metadata for promotion.
    expect(response?.headers()["x-robots-tag"]).toBe("noindex, nofollow");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /index, follow/,
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      canonical,
    );
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      `https://caraway.au${target.imagePath}`,
    );
    await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute(
      "content",
      `https://caraway.au${target.imagePath}`,
    );
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toHaveText(target.heading);

    const breadcrumbs = page.getByRole("navigation", { name: "Breadcrumb" });
    await expect(breadcrumbs.getByRole("link", { name: "Home" })).toHaveAttribute(
      "href",
      "/",
    );
    await expect(
      breadcrumbs.getByRole("link", { name: "Services" }),
    ).toHaveAttribute("href", "/services");
    if (target.reviewedDate) {
      await expect(
        page.locator(`time[datetime="${target.reviewedDate.iso}"]`),
      ).toHaveText(target.reviewedDate.label);
    }

    const preferredImage = page.getByRole("img", { name: target.imageAlt });
    await expect(preferredImage).toHaveCount(1);
    await expect(preferredImage).toHaveAttribute("width", "1200");
    await expect(preferredImage).toHaveAttribute("height", "630");
    await expect(preferredImage).toHaveAttribute(
      "sizes",
      "(max-width: 1023px) calc(100vw - 2rem), 760px",
    );
    await expect(preferredImage).toHaveAttribute("loading", "lazy");
    await preferredImage.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        preferredImage.evaluate((element) => {
          const image = element as HTMLImageElement;
          return image.complete && image.naturalWidth > 0;
        }),
      )
      .toBe(true);

    const imageResponse = await page.request.get(target.imagePath);
    expect(imageResponse.status()).toBe(200);
    expect(imageResponse.headers()["content-type"]).toContain("image/jpeg");

    const structuredData = (
      await page.locator('script[type="application/ld+json"]').allTextContents()
    ).join("\n");
    expect(structuredData).toContain('"@type":"WebPage"');
    expect(structuredData).toContain(
      `"mainEntity":{"@id":"${canonical}#service"}`,
    );
    expect(structuredData).toContain(
      `"primaryImageOfPage":{"@type":"ImageObject","@id":"${canonical}#primaryimage","url":"https://caraway.au${target.imagePath}"`,
    );
    expect(structuredData).toContain(
      `"image":"https://caraway.au${target.imagePath}"`,
    );
    expect(structuredData).not.toContain('"@type":"FAQPage"');
  });
}

test("the homepage leads with cash for cars Brisbane and sends the other head terms to their owner pages", async ({
  page,
}) => {
  const title = "Cash for Cars Brisbane | Car Removal & Free Towing | Caraway";
  const response = await page.goto("/");

  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle(title);
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
    "content",
    title,
  );
  await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute(
    "content",
    title,
  );
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    /^Cash for cars Brisbane: instant quote, free towing and cash payment before pickup\./,
  );
  // Self-referential only: head-term ownership never uses a canonical that
  // points at another page or another site.
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://caraway.au/",
  );
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("h1")).toHaveText("Cash for Cars Brisbane");

  const structuredData = (
    await page.locator('script[type="application/ld+json"]').allTextContents()
  ).join("\n");
  expect(structuredData).toContain('"name":"Cash for Cars Brisbane | Caraway"');

  // The homepage leads one head term. The other two belong to
  // /sell-my-car-brisbane and /car-removal-brisbane, so they never appear in
  // the homepage's own title, headline or structured data.
  for (const value of [
    await page.title(),
    await page.locator("h1").innerText(),
    structuredData,
  ]) {
    expect(value).not.toMatch(/sell my car brisbane/i);
    expect(value).not.toMatch(/car removal brisbane/i);
  }

  const sellLinks = page
    .locator("main")
    .getByRole("link", { name: "Sell my car Brisbane", exact: true });
  await expect(sellLinks).toHaveCount(1);
  await expect(sellLinks).toHaveAttribute("href", "/sell-my-car-brisbane");
  await expect(
    page
      .getByRole("contentinfo")
      .getByRole("link", { name: "Sell My Car Brisbane", exact: true }),
  ).toHaveAttribute("href", "/sell-my-car-brisbane");

  // Every link that carries "car removal Brisbane" points at its owner page.
  const removalLinks = page.getByRole("link", {
    name: /car removal brisbane/i,
  });
  const removalHrefs = await removalLinks.evaluateAll((links) =>
    links.map((link) => link.getAttribute("href")),
  );
  expect(removalHrefs.length).toBeGreaterThanOrEqual(3);
  for (const href of removalHrefs) {
    expect(href).toBe("/car-removal-brisbane");
  }

  // Since 17 December 2026 the homepage is the lead page for "cash for cars
  // Brisbane", so a link may carry the phrase only when it points here. The
  // footer has such a link on every page.
  const cashLinks = page.getByRole("link", {
    name: /cash[- ]for[- ]cars brisbane/i,
  });
  const cashHrefs = await cashLinks.evaluateAll((links) =>
    links.map((link) => link.getAttribute("href")),
  );
  expect(cashHrefs.length).toBeGreaterThan(0);
  for (const href of cashHrefs) {
    expect(href).toBe("/");
  }

  // The detail page stays one click away from the homepage.
  await expect(
    page
      .locator("main")
      .getByRole("link", { name: "What we buy and how we pay", exact: true }),
  ).toHaveAttribute("href", "/cash-for-cars-brisbane");
});
