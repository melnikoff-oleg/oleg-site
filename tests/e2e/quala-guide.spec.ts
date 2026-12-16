import { test, expect } from "@playwright/test";

test("Quala five-page guide, retry and download", async ({ page }) => {
  let attempts = 0;
  await page.route("**/api/ai-interview-playbook/lead", async route => {
    expect(route.request().postDataJSON()).toEqual({
      step: "email", email: "reader@example.com", src: "ai-code-review-linkedin",
    });
    attempts++;
    await route.fulfill(attempts === 1 ? { status: 500, json: {error: "Retry"} } : { json: {ok: true} });
  });
  await page.goto("/ai-code-review?src=linkedin");
  await page.evaluate(() => document.fonts.ready);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await expect(page.getByRole("heading", {level: 1})).toHaveText("How well does your team use AI?");
  await expect(page.locator("blockquote")).toContainText("I tapped Send twice");
  expect(await page.locator("figure img").evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
  await expect(page.getByText(/5 pages/i)).toBeVisible();
  const next = page.getByRole("button", { name: "Next habit" });
  await next.click();
  await expect(page.locator("blockquote")).toContainText("new dashboard");
  await next.click();
  await expect(page.locator("blockquote")).toContainText("image quality");
  await next.click();
  await expect(page.locator("blockquote")).toContainText("I tapped Send twice");
  await page.getByRole("button", { name: "Previous habit" }).click();
  await expect(page.locator("blockquote")).toContainText("image quality");
  await page.getByLabel("Work email").fill("reader@example.com");
  const submit = page.getByRole("button", {name: /Get the free PDF/});
  await submit.click();
  await expect(page.getByRole("alert")).toContainText("try again");
  const download = page.waitForEvent("download");
  await submit.click();
  const file = await download;
  expect(file.suggestedFilename()).toBe("Quala-AI-Code-Review.pdf");
  expect(await file.failure()).toBeNull();
  await expect(page.getByText("Open in browser")).toBeVisible();
  expect(attempts).toBe(2);
});
