import { expect, test } from "@playwright/test";

test("the portrait stack cycles without moving the introduction", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const stack = page.getByRole("button", { name: "Show next photo" });
  const title = page.locator(".introduction h1");
  const initial = await title.boundingBox();
  await stack.focus();
  for (const photo of ["fosdem2025", "chamonix", "founder"]) {
    await page.keyboard.press("Enter");
    await expect(stack.locator('[data-depth="0"] img')).toHaveAttribute("src", `/assets/about/${photo}.webp`);
    await expect(stack).toBeFocused();
    expect(await title.boundingBox()).toEqual(initial);
  }
  await page.getByRole("link", { name: "Explainable AI for the Correction of Scientific Facts in Large Language Models", exact: true }).click();
  await expect(page.locator(".reading-panel h1").first()).toContainText("Correcting Scientific Facts");
});

test("the introduction distinguishes the app and research group on a small phone", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/");
  const intro = page.locator(".introduction");
  await expect(intro).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  await expect(intro).not.toContainText("Grenoble");
  await expect(intro.getByRole("button", { name: "Career and education" })).toBeInViewport({ ratio: 1 });
  await intro.getByRole("link", { name: "Meddies App" }).click();
  await expect(page).toHaveURL(/\/blog\/meddiesai-in-progress$/);
  await page.goBack();
  await intro.getByRole("link", { name: "Meddies Research" }).click();
  await expect(page).toHaveURL(/\/research$/);
  await expect(page.getByRole("heading", { name: "Research", exact: true })).toBeVisible();
});

test("narrow phones keep every launcher link usable and long searches recover", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/blog");
  const links = page.getByRole("navigation", { name: "App launcher" }).getByRole("link");
  await expect(links).toHaveCount(8);
  for (const link of await links.all()) {
    await expect(link).toBeInViewport({ ratio: 1 });
    expect(await link.evaluate((node) => node.clientHeight)).toBeGreaterThanOrEqual(44);
  }
  await page.getByRole("searchbox").fill("https://huggingface.co/datasets/Meddies/meddies-embedding-data/tree/main");
  await expect(page.getByRole("status")).toContainText("No articles match");
  expect(await page.locator(".window-body").evaluate((body) => body.scrollWidth <= body.clientWidth)).toBe(true);
  await page.getByRole("button", { name: "Clear search" }).click();
  await expect(page.locator(".post-list")).toBeVisible();
});

test("research detail starts at the top and back restores focus to its entry", async ({ page }) => {
  await page.goto("/research");
  const last = page.locator(".index-entry").last();
  await last.click();
  await expect(page.locator(".detail-panel")).toBeFocused();
  expect(await page.locator(".window-body").evaluate((body) => body.scrollTop)).toBe(0);
  await page.getByRole("button", { name: "Back to index" }).click();
  await expect(last).toBeFocused();
  await expect(last).toBeInViewport();
});
