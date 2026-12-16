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
  await expect(page.getByRole("heading", {level: 1})).toContainText("Andrej Karpathy");
  await expect(page.getByText(/5 pages/i)).toBeVisible();
  const next = page.getByRole("button", { name: "Next sample page" });
  const sheet = page.locator("#sheet");
  for (const n of [2, 3, 1]) {
    await next.click();
    await expect(sheet).toHaveAttribute("src", "/ai-code-review/karpathy-" + n + ".webp");
    await sheet.evaluate((el: HTMLImageElement) => el.decode());
  }
  await page.getByRole("button", { name: "Previous sample page" }).click();
  await expect(sheet).toHaveAttribute("alt", /cancellation/);
  await page.getByRole("button", { name: "Enlarge preview" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await page.getByLabel("Work email").fill("reader@example.com");
  const submit = page.getByRole("button", {name: /Get the free PDF/});
  await submit.click();
  await expect(page.getByRole("alert")).toContainText("try again");
  const download = page.waitForEvent("download");
  await submit.click();
  const file = await download;
  expect(file.suggestedFilename()).toBe("Quala-Karpathy.pdf");
  expect(await file.failure()).toBeNull();
  await expect(page.getByText("Open in browser")).toBeVisible();
  expect(attempts).toBe(2);
});
