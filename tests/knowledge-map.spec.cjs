const { test, expect } = require("@playwright/test");
const fs = require("node:fs");
const path = require("node:path");

test("desktop: all knowledge nodes and relation shortcuts work", async ({ page }) => {
  const pageErrors = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  await page.setViewportSize({ width: 1365, height: 900 });
  await page.goto("/knowledge-map.html");
  await expect(page.locator(".node-card")).toHaveCount(9);
  await expect(page.locator(".relation-chip")).toHaveCount(8);

  for (const node of await page.locator(".node-card").all()) {
    await node.click();
    await expect(node).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("#detail-panel .detail-content h2")).not.toBeEmpty();
  }

  const relation = page.getByRole("button", { name: /前往節點 B/ });
  await relation.click();
  await expect(page.locator('.node-card[aria-pressed="true"] .node-code')).toHaveText("NODE B");
  await expect(page.locator("#detail-panel h2")).toHaveText("擬社會互動／關係");
  expect(pageErrors).toEqual([]);
});

test("keyboard: node buttons can be reached and activated", async ({ page }) => {
  await page.goto("/knowledge-map.html");
  const firstNode = page.locator(".node-card").first();
  await firstNode.focus();
  await expect(firstNode).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(firstNode).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#detail-panel h2")).toHaveText("熟悉感與好感");
});

test("all Wiki and source links point to files in the repository", async ({ page }) => {
  await page.goto("/knowledge-map.html");
  const wiki = new Set();
  const sources = new Set();
  for (const node of await page.locator(".node-card").all()) {
    await node.click();
    for (const link of await page.locator("#detail-panel .link-list a").all()) {
      const href = await link.getAttribute("href");
      const decoded = decodeURIComponent(href);
      expect(decoded.endsWith(".html"), decoded).toBeTruthy();
      const markdownSource = decoded.replace(/\.html$/, ".md");
      const target = path.resolve(process.cwd(), markdownSource.replace(/^\//, ""));
      expect(fs.existsSync(target), markdownSource).toBeTruthy();
      if (decoded.startsWith("02_KNOWLEDGE/")) wiki.add(decoded);
      if (decoded.startsWith("01_SOURCES/")) sources.add(decoded);
    }
  }
  expect(wiki.size).toBe(11);
  expect(sources.size).toBe(13);
});

test("mobile: no horizontal overflow and relation chips stay within viewport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/knowledge-map.html");
  await expect(page.locator(".node-card")).toHaveCount(9);
  await page.getByRole("button", { name: /前往節點 B/ }).click();
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
    relationRight: Math.max(...Array.from(document.querySelectorAll(".relation-chip"), el => el.getBoundingClientRect().right))
  }));
  expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
  expect(dimensions.relationRight).toBeLessThanOrEqual(dimensions.viewport + 1);
  await expect(page.locator("#detail-panel h2")).toHaveText("擬社會互動／關係");
});
