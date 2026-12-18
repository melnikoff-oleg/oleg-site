import { test, expect } from "@playwright/test";
test("Christmas case study fits, calculates and filters", async ({
  page,
}, info) => {
  await page.goto((process.env.CASE_URL || "") + "/christmas");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("$560K");
  await page.evaluate(() => document.fonts.ready);
  await expect(page.getByText("$16", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Try $40 ads" }).click();
  await expect(page.getByText("-$4", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Reset example" }).click();
  await page.getByRole("button", { name: "2. The last cinnamon roll" }).click();
  await page.getByRole("button", { name: "Images", exact: true }).click();
  await expect(page.getByText("20 prompts", { exact: true })).toBeVisible();
  await page.locator("#prompts summary").first().click();
  await expect(
    page.getByRole("button", { name: "Copy prompt", exact: true }).first(),
  ).toBeVisible();
  await page.getByRole("searchbox").fill("Swiss");
  await expect(page.locator("#sources a")).toHaveCount(1);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    ),
  ).toBeLessThanOrEqual(0);
  await page.evaluate(() => {
    document.documentElement.style.scrollBehavior = "auto";
    window.scrollTo({ top: 0, behavior: "instant" });
  });
  await page.waitForTimeout(500);
  if (process.env.CASE_OUT)
    await page.screenshot({
      path: process.env.CASE_OUT + "/" + info.project.name + ".jpg",
      quality: 89,
    });
});
